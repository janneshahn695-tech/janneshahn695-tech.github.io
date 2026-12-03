export const canonical = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
// Interpret only an unchanged, entire minute-total literal from the admitted source.
// Do not add phases, strip qualifiers, reuse an edited recipe's source time or mutate data.
function withinTime(r,maxMinutes) {
 if(maxMinutes===Infinity)return true;
 if(r.quantityMode!=='source-literal')return typeof r.minutes==='number'&&r.minutes<=maxMinutes;
 if(r.sourceId!=='kochwiki-linked-cc3'||r.minutes!==null||Object.hasOwn(r,'timeStatus')||Object.hasOwn(r,'sourceTimeLiteral'))return false;
 const m=typeof r.timeLiteral==='string'&&/^([1-9]\d{0,3}) Minuten?$/.exec(r.timeLiteral);
 return Boolean(m&&m[0]===r.timeLiteral&&Number(m[1])<=maxMinutes);
}
export function filterRecipes(rows,{query='',tags=[],category='',maxMinutes=Infinity,favorites=null}={}) {
 const rawQuery=String(query??''),words=canonical(rawQuery).split(' ').filter(Boolean);
 if(rawQuery.trim()&&!words.length)return [];
 return rows.filter(r=>words.every(w=>canonical([r.title,r.description,r.category,...r.ingredients.map(i=>i.name)].join(' ')).includes(w)) && tags.every(t=>t==='schnell'&&r.quantityMode==='source-literal'?withinTime(r,30):r.tags.includes(t)) && (!category||r.category===category) && withinTime(r,maxMinutes) && (!favorites||favorites.includes(r.id)));
}
export function scaleIngredients(recipe,portions) {
 if(recipe.quantityMode==='source-literal')throw new RangeError('Quellmengen sind nicht automatisch umrechenbar.');
 if(!Number.isInteger(portions)||portions<1||portions>100) throw new RangeError('Portionen: ganze Zahl von 1 bis 100.');
 return recipe.ingredients.map(i=>({...i,amount:i.amount*portions/recipe.portions}));
}
export function formatAmount(n) {return new Intl.NumberFormat('de-DE',{maximumFractionDigits:6}).format(n);}
export function validateCatalog(rows,kind,sources=[]) {
 const errors=[]; const fail=(id,msg)=>errors.push(`${id}: ${msg}`);
 if(!Array.isArray(rows)||!['recipes','decor'].includes(kind)) return ['catalog: invalid structure'];
 const ids=new Set(), titles=new Set(), fingerprints=new Set();
 // A restored registry is data too: reject ambiguity and malformed admission fields.
 if(!Array.isArray(sources)||sources.some(s=>!s||typeof s!=='object'||typeof s.id!=='string'||!s.id.trim()||!Array.isArray(s.allowedKinds)||!Array.isArray(s.allowedLicenses))||new Set(sources.map(s=>s.id)).size!==sources.length)return ['catalog: rights/source registry invalid or duplicate'];
 const registry=new Map(sources.map(s=>[s.id,s]));
 const text=v=>typeof v==='string'&&v.trim().length>0;
 const positive=v=>typeof v==='number'&&Number.isFinite(v)&&v>0;
 for(const r of rows) {
  if(!r||typeof r!=='object'){fail('?', 'record');continue;}
  const id=r.id||'?';
  if(!/^[a-z][a-z0-9-]{2,79}$/.test(r.id||''))fail(id,'id');
  if(ids.has(r.id))fail(id,'duplicate id');ids.add(r.id);
  const title=canonical(r.title);if(titles.has(title))fail(id,'duplicate title');titles.add(title);
  if(!text(r.title)||!text(r.description)||r.description.length<25||!text(r.category))fail(id,'title/description/category');
  const literal=kind==='recipes'&&r.quantityMode==='source-literal';
  if((literal?!(r.minutes===null&&r.portions===null&&((text(r.timeLiteral)&&!Object.hasOwn(r,'sourceTimeLiteral')&&!Object.hasOwn(r,'timeStatus'))||(r.timeLiteral===null&&r.timeStatus==='adapted-unknown'&&text(r.sourceTimeLiteral)))&&text(r.yieldLiteral)):!positive(r.minutes))||!['einfach','mittel'].includes(r.difficulty))fail(id,'time/difficulty');
  const s=registry.get(r.sourceId);
  if(!s||s.status!=='approved'||!text(s.rightsEvidence)||!s.allowedKinds?.includes(kind)||!s.allowedLicenses?.includes(r.rights?.license)||!text(r.rights?.attribution))fail(id,'rights/source not approved');
  const binding=Array.isArray(s?.bindings)?s.bindings.find(b=>b?.id===r.id):null;
  const scoped=literal&&r.sourceId==='kochwiki-linked-cc3'&&s?.admittedIds?.includes(r.id)&&binding&&JSON.stringify(binding.rights)===JSON.stringify(r.rights)&&JSON.stringify(binding.media)===JSON.stringify(r.media)&&r.rights?.license==='CC-BY-SA-3.0-Unported'&&r.media?.license==='CC-BY-SA-3.0-DE'&&r.media?.src===`/media/recipes/${r.id}.jpg`&&/^[a-f0-9]{64}$/.test(r.media?.sha256||'');
  if((literal&&!scoped)||(!scoped&&(r.rights?.license!=='project-original'||r.sourceId!=='mein-alltag-original')))fail(id,'rights: external publication not enabled; individual license evidence and rendering must be implemented first');
  if(r.review?.editorial!=='checked'||r.review?.practical!=='not-tested'||!text(r.review?.scope)||!text(r.review?.reviewedOn))fail(id,'quality: editorial check and untested status required');
  if(r.rating!==null)fail(id,'ratings must be absent until verified-rating pipeline exists');
  if(r.nutrition||r.allergens||r.storage||r.healthClaims)fail(id,'unverified claims unsupported');
  if(!Array.isArray(r.steps)||r.steps.length<(literal?1:3)||r.steps.some(s=>!s||typeof s!=='object'||!text(s.text)||(!literal&&s.text.length<25)||(literal&&!text(s.heading)))){fail(id,'quality: meaningful method steps required');continue;}
  if(kind==='recipes'&&(!Array.isArray(r.ingredients)||r.ingredients.some(i=>!i||typeof i!=='object')||!Array.isArray(r.tags)||r.steps.some(s=>!Array.isArray(s.ingredientIds)))){fail(id,'quality: malformed ingredients/tags/step references');continue;}
  if(kind==='decor'&&(!Array.isArray(r.materials)||r.materials.some(m=>!m||typeof m!=='object'))){fail(id,'quality: malformed materials');continue;}
  const signature=canonical((r.steps||[]).map(s=>s.text).join(' '));
  if(fingerprints.has(signature))fail(id,'duplicate instructions');fingerprints.add(signature);
  if(kind==='recipes') {
   if(!literal&&(!Number.isInteger(r.portions)||r.portions<1||r.portions>12))fail(id,'portions');
   if(!Array.isArray(r.tags)||(!scoped&&!r.tags.length)||r.tags.some(t=>!['vegan','vegetarisch','fleisch','fisch','gemuese','schnell','guenstig','festlich'].includes(t)))fail(id,'tags');
   if(r.tags.includes('vegetarisch')&&(r.tags.includes('fleisch')||r.tags.includes('fisch')))fail(id,'tags: vegetarian cannot include meat or fish');
   if(r.tags?.includes('vegan')&&!r.tags.includes('vegetarisch'))fail(id,'vegan requires vegetarisch');
   if(r.tags?.includes('schnell')&&!withinTime(r,30))fail(id,'quick tag inconsistent');
   if(!Array.isArray(r.ingredients)||r.ingredients.length<3)fail(id,'ingredients');
   const ingredientIds=new Set();
   for(const i of r.ingredients||[]) {
    if(!text(i.id)||ingredientIds.has(i.id)||!text(i.name)||(literal?!(i.kind==='source-literal'&&text(i.literal)&&i.literal===i.name&&!Object.hasOwn(i,'amount')&&!Object.hasOwn(i,'unit')):(!positive(i.amount)||!['g','ml','Stück','TL','EL','Prise'].includes(i.unit))))fail(id,'ingredient numeric quantity/unit/id');
    ingredientIds.add(i.id);
   }
   const used=new Set((r.steps||[]).flatMap(s=>s.ingredientIds||[]));
   for(const i of ingredientIds)if(!used.has(i))fail(id,`unused ingredient ${i}`);
   for(const i of used)if(!ingredientIds.has(i))fail(id,`unknown ingredient ${i}`);
   if(!scoped&&(r.media?.type!=='none'||!text(r.media?.notice)))fail(id,'photo gap must be explicit');
  } else {
   if(!Array.isArray(r.materials)||r.materials.length<2||r.materials.some(m=>!text(m.name)||!positive(m.amount)||!text(m.unit)))fail(id,'materials');
   if(r.media?.type==='original-svg') {
    for(const [index,step] of (r.steps||[]).entries())if(step.image!==`/media/decor/${r.id}-${index+1}.svg`||!text(step.alt))fail(id,'diagram per step path/alt');
    if(r.media.cover!==r.steps?.at(-1)?.image)fail(id,'original diagram cover');
   } else if(r.media?.type==='ai-generated-photo') {
    const frames=r.media.frames;
    const photoPath=value=>typeof value==='string'&&value.startsWith(`/media/decor/${r.id}-`)&&value.endsWith('-1440.jpg');
    if(r.rights?.mediaOrigin!=='ai-generated'||!text(r.rights?.copyrightStatus)||!text(r.media.coverAlt)||!photoPath(r.media.cover)||!Array.isArray(frames)||frames.length<r.steps.length+1)fail(id,'generated photo provenance/cover/frames');
    else {
     const roles=new Set(),images=new Set();let previousStep=0;
     for(const [index,frame] of frames.entries()) {
      const stepNumber=frame?.stepNumber??null, expectedRole=index===0?'materials':`step-${stepNumber}-`;
      if(!frame||!text(frame.role)||roles.has(frame.role)||images.has(frame.image)||!photoPath(frame.image)||!text(frame.alt)||(index===0?(frame.role!=='materials'||stepNumber!==null):(!Number.isInteger(stepNumber)||stepNumber<1||stepNumber>r.steps.length||stepNumber<previousStep||!frame.role.startsWith(expectedRole))))fail(id,'generated photo frame order/path/alt');
      roles.add(frame?.role);images.add(frame?.image);if(stepNumber!==null)previousStep=stepNumber;
     }
     for(const [index,step] of r.steps.entries()) {
      const matches=frames.filter(frame=>frame.stepNumber===index+1);
      if(!matches.length||step.image!==matches.at(-1)?.image||step.alt!==matches.at(-1)?.alt)fail(id,'generated photo step binding');
     }
    }
    if(r.media.cover!==frames?.at(-1)?.image||r.media.coverAlt!==frames?.at(-1)?.alt)fail(id,'generated photo final cover');
   } else fail(id,'supported decor media type');
  }
 }
 return errors;
}
