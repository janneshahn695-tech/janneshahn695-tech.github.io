import {mountDictionaryExpansion} from './words-dictionary-expansion.mjs';
const DATA_URL='/data/german-dictionary-sidecar.json';
const ATTRIBUTION_URL='/data/german-dictionary-attribution.txt';
const LICENCE_TEXT_URL='/data/cc-by-sa-4.0-de.txt';
const EXPECTED_SHA256='9eed95261a4e0339fc92269b071ab994f1b57703b05b61e7cbd1162d3982bc03';
const EXPECTED_DATASET='kaikki-dewiktionary-20261101-prefix-20209bc7e9bd';
const MAX_BYTES=1600000;
const DISPLAY_LIMIT=20;
const normalize=text=>String(text??'').normalize('NFKC').trim().toLocaleLowerCase('de');
const text=(value,max=2000)=>typeof value==='string'&&value.length>0&&value.length<=max;
const strings=(value,maxItems=64,maxLength=300)=>Array.isArray(value)&&value.length<=maxItems&&value.every(item=>text(item,maxLength));

function assert(condition,message){if(!condition)throw new Error(`Wörterbuchdaten ungültig: ${message}`);}
function validateSense(sense){assert(sense&&typeof sense==='object'&&!Array.isArray(sense),'Bedeutung');assert(text(sense.sense_index,40),'Sinnnummer');assert(strings(sense.glosses,12,2000)&&sense.glosses.length>0,'Bedeutungstext');for(const key of ['tags','raw_tags','topics'])if(key in sense)assert(strings(sense[key],32,200),key);}
function validateForm(form){assert(form&&typeof form==='object'&&!Array.isArray(form),'Wortform');assert(text(form.form,200),'Wortformtext');assert(strings(form.tags,20,100),'Wortformtags');if('article'in form)assert(text(form.article,30),'Formartikel');if('sense_index'in form)assert(text(form.sense_index,40),'Formsinnnummer');}
function validateEntry(entry){assert(entry&&typeof entry==='object'&&!Array.isArray(entry),'Eintrag');assert(/^dewikt-kaikki-[0-9a-f]{24}$/.test(entry.id),'Eintrags-ID');assert(text(entry.word,200),'Stichwort');assert(entry.language==='de'&&entry.partOfSpeech==='noun','Wortart');assert(text(entry.sourcePartOfSpeech,100),'Quellwortart');assert(Array.isArray(entry.senses)&&entry.senses.length>0&&entry.senses.length<=40,'Bedeutungsmenge');entry.senses.forEach(validateSense);assert(Array.isArray(entry.forms)&&entry.forms.length<=80,'Formenmenge');entry.forms.forEach(validateForm);for(const key of ['articles','plurals','tags','contentFlags'])if(key in entry)assert(strings(entry[key],80,200),key);assert(entry.source&&entry.source.datasetId===EXPECTED_DATASET&&text(entry.source.articleUrl,500)&&entry.source.licence==='CC-BY-SA-4.0','Quelle');assert(entry.quality&&entry.quality.normative===false&&entry.quality.linguistReviewed===false&&text(entry.quality.displayNotice,1000),'Qualität');}

export function validateLicensedDictionary(payload){
  assert(payload&&typeof payload==='object'&&!Array.isArray(payload),'Objekt');
  assert(payload.schemaVersion===1,'Schema');
  assert(payload.kind==='licensed-native-german-noun-sidecar','Art');
  assert(payload.datasetId===EXPECTED_DATASET,'Datensatz');
  assert(payload.licence==='CC-BY-SA-4.0','Lizenz');
  assert(Array.isArray(payload.entries)&&payload.entries.length===373,'373 Einträge');
  const ids=new Set();for(const entry of payload.entries){validateEntry(entry);assert(!ids.has(entry.id),'doppelte ID');ids.add(entry.id);}
  assert(new Set(payload.entries.map(entry=>normalize(entry.word))).size===350,'350 Stichwörter');
  assert(payload.entries.reduce((sum,entry)=>sum+entry.senses.length,0)===1003,'1003 Bedeutungen');
  assert(payload.entries.reduce((sum,entry)=>sum+entry.forms.length,0)===3667,'3667 Formen');
  return payload;
}

function matchingForm(entry,needle){return entry.forms.find(form=>normalize(form.form)===needle&&form.form!=='-'&&form.form!=='–');}
export function queryLicensedDictionary(payload,query,limit=DISPLAY_LIMIT){
  const needle=normalize(query);
  if(typeof query!=='string'||query.length>100||/[\u0000-\u001f\u007f]/u.test(query)||!needle)return {query:String(query??''),matches:[],totalEntryMatches:0,totalHeadwordMatches:0,truncated:false};
  const exact=payload.entries.filter(entry=>normalize(entry.word)===needle).map(entry=>({entry,matchKind:'headword'}));
  const exactIds=new Set(exact.map(match=>match.entry.id));
  const forms=payload.entries.filter(entry=>!exactIds.has(entry.id)).map(entry=>({entry,form:matchingForm(entry,needle)})).filter(item=>item.form).map(item=>({entry:item.entry,matchKind:'form',matchedForm:item.form}));
  const partial=exact.length||forms.length?[]:payload.entries.filter(entry=>normalize(entry.word).includes(needle)).map(entry=>({entry,matchKind:'substring'}));
  const all=[...exact,...forms,...partial],bounded=all.slice(0,Math.max(1,Math.min(Number(limit)||DISPLAY_LIMIT,50)));
  return {query,matches:bounded,totalEntryMatches:all.length,totalHeadwordMatches:new Set(all.map(match=>normalize(match.entry.word))).size,truncated:bounded.length<all.length};
}

async function sha256(bytes){const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(value=>value.toString(16).padStart(2,'0')).join('');}
export async function loadLicensedDictionary(fetchImpl=fetch){
  const response=await fetchImpl(DATA_URL,{cache:'no-store',credentials:'same-origin'});
  if(!response.ok)throw new Error(`HTTP ${response.status}`);
  const declared=Number(response.headers.get('content-length')||0);if(declared>MAX_BYTES)throw new Error('Datei zu groß');
  const bytes=await response.arrayBuffer();if(bytes.byteLength>MAX_BYTES)throw new Error('Datei zu groß');
  if(await sha256(bytes)!==EXPECTED_SHA256)throw new Error('Prüfsumme stimmt nicht');
  return validateLicensedDictionary(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
}

const node=(tag,label,className)=>{const value=document.createElement(tag);if(label!==undefined&&label!==null)value.textContent=label;if(className)value.className=className;return value;};
const action=(label,handler)=>{const value=node('button',label,'button secondary');value.type='button';value.addEventListener('click',handler);return value;};
const labelled=(parent,label,value)=>{if(value===undefined||value===null||(Array.isArray(value)&&!value.length)||value==='')return;const row=node('p');row.append(node('strong',`${label}: `),document.createTextNode(Array.isArray(value)?value.join(', '):value));parent.append(row);};
const TAGS={nominative:'Nominativ',genitive:'Genitiv',dative:'Dativ',accusative:'Akkusativ',singular:'Singular',plural:'Plural',obsolete:'veraltet',abbreviation:'Abkürzung',colloquial:'umgangssprachlich'};
const tagText=tags=>(tags||[]).map(tag=>TAGS[tag]||tag).join(', ');
const FLAG_TEXT={
  'violence-or-weapons':'Hinweis: Dieser Artikel enthält Bedeutungen aus dem Bereich Gewalt oder Waffen.',
  'legal-or-administrative':'Hinweis: Dieser Artikel enthält rechtliche oder behördliche Bedeutungen. Er ist keine Beratung.',
  'body-or-health':'Hinweis: Dieser Artikel enthält Bedeutungen zu Körper oder Gesundheit. Er ist keine medizinische Beratung.',
  substances:'Hinweis: Dieser Artikel enthält Bedeutungen zu Alkohol oder anderen Substanzen.'
};

function renderEntry(container,entry,matchedForm){
  container.replaceChildren();container.setAttribute('aria-label',`Wiktionary-Erklärung zu ${entry.word}`);container.tabIndex=-1;
  container.append(node('h4',entry.word));labelled(container,'Quellwortart',entry.sourcePartOfSpeech);labelled(container,'Artikel',entry.articles);labelled(container,'Plural',entry.plurals);
  if(entry.hyphenations?.length)labelled(container,'Worttrennung',entry.hyphenations.map(item=>item.parts.join('·')));
  if(matchedForm)container.append(node('p',`Gesuchte Form: „${matchedForm.form}“${matchedForm.article?` mit Artikel „${matchedForm.article}“`:''}; ${tagText(matchedForm.tags)}.`,'licensed-form-match'));
  for(const flag of entry.contentFlags||[])if(FLAG_TEXT[flag])container.append(node('p',FLAG_TEXT[flag],'notice licensed-content-warning'));
  const senses=node('div',null,'stack licensed-senses');
  for(const sense of entry.senses){const item=node('section',null,'card');item.append(node('h5',`Bedeutung ${sense.sense_index}`));for(const gloss of sense.glosses)item.append(node('p',gloss));const qualifiers=[...(sense.raw_tags||[]),...(sense.tags||[]).map(tag=>TAGS[tag]||tag),...(sense.topics||[])];if(qualifiers.length)labelled(item,'Quellenhinweise',qualifiers);senses.append(item);}container.append(senses);
  const grammar=node('details',null,'word-grammar');grammar.append(node('summary','Deklarierte Wortformen'));const list=node('ul');for(const form of entry.forms){const item=node('li');item.textContent=`${form.article?`${form.article} `:''}${form.form} – ${tagText(form.tags)}${form.sense_index?` (Bedeutung ${form.sense_index})`:''}`;list.append(item);}grammar.append(list);container.append(grammar);
  const source=node('details',null,'card licensed-source');source.append(node('summary','Quelle, Änderungen und Lizenz'),node('p','Deutsches Wiktionary – maschinell durch Kaikki / Wiktextract aufbereitet. Bedeutungen und Formen wurden ausgewählt und technisch neu geordnet; Beispiele, Übersetzungen, Synonyme, Herkunft und Medien wurden nicht übernommen.'),node('p',entry.quality.displayNotice),node('p','Fehlende Artikel oder Pluralformen sind unbekannt beziehungsweise nicht geliefert. Die Daten wurden nicht unabhängig linguistisch geprüft.'));
  const article=node('a','Quellartikel im deutschen Wiktionary');article.href=entry.source.articleUrl;article.target='_blank';article.rel='noopener noreferrer';
  const attribution=node('a','Vollständige Namensnennung und Änderungen');attribution.href=ATTRIBUTION_URL;
  const licence=node('a','Vollständiger Lizenztext (offline)');licence.href=LICENCE_TEXT_URL;
  source.append(article,node('br'),attribution,node('br'),licence,node('p','Lizenz: CC BY-SA 4.0. Keine Verbindung zu oder Billigung durch Wikimedia, Wiktionary, Creative Commons oder Kaikki wird behauptet.'));container.append(source);
  container.focus({preventScroll:true});container.scrollIntoView({block:'start'});
}

function mountHistoricalDictionary(root,{onDetailChange=()=>{}}={}){
  let active=true,generation=0,dataset=null,loading=null,lastQuery='',detailEntryId=null;
  root.setAttribute('role','region');root.setAttribute('aria-label','Deutsches Wiktionary – maschinell aufbereitet');root.classList.add('licensed-dictionary','stack');
  const title=node('h3','Deutsches Wiktionary – maschinell aufbereitet');const intro=node('p','373 getrennte Wörterbuchartikel zu 350 zusätzlichen Stichwörtern. Diese lizenzierte Quelle bleibt vom eigenen Kernlexikon und von ähnlichen Wörtern getrennt.');const status=node('p','Suchbegriff eingeben und „Wort suchen“ wählen.','notice');status.setAttribute('role','status');const results=node('div',null,'stack');const detail=node('section',null,'stack licensed-detail');detail.setAttribute('role','region');root.append(title,intro,status,results,detail);
  const closeDetail=({restoreFocus=false,notify=true}={})=>{const returnId=detailEntryId;detailEntryId=null;detail.replaceChildren();detail.removeAttribute('aria-label');if(restoreFocus&&returnId){const target=[...results.querySelectorAll('button[data-licensed-entry-id]')].find(control=>control.dataset.licensedEntryId===returnId);target?.focus({preventScroll:true});target?.scrollIntoView({block:'center'});}if(notify&&returnId)onDetailChange(false,null);};
  const renderResults=query=>{if(!active)return;closeDetail({notify:true});const found=queryLicensedDictionary(dataset,query);results.replaceChildren(node('h4',`${found.totalEntryMatches} Wörterbuchartikel zu „${query.trim()}“ – ${found.totalHeadwordMatches} ${found.totalHeadwordMatches===1?'Stichwort':'Stichwörter'}`));if(!found.totalEntryMatches){results.append(node('p','In dieser begrenzten Wiktionary-Auswahl wurde kein passender Artikel gefunden.'));return;}for(const match of found.matches){const item=node('div',null,'card stack');const firstGloss=match.entry.senses[0].glosses[0];const open=action(`${match.entry.word} – Wiktionary-Bedeutungen öffnen`,()=>{detailEntryId=match.entry.id;renderEntry(detail,match.entry,match.matchedForm);onDetailChange(true,detailEntryId);});open.setAttribute('aria-label',`${match.entry.word} – Wiktionary-Bedeutungen öffnen – erste Bedeutung: ${firstGloss}`);open.dataset.licensedEntryId=match.entry.id;item.append(open,node('p',`Erste Bedeutung: ${firstGloss}`,'licensed-result-preview'));if(match.matchKind==='form')item.append(node('p',`Gefundene Form „${match.matchedForm.form}“ (${tagText(match.matchedForm.tags)}) → Grundwort „${match.entry.word}“.`));item.append(node('p',`${match.entry.senses.length} ${match.entry.senses.length===1?'Bedeutung':'Bedeutungen'} aus der Quelle.`,'muted'));results.append(item);}if(found.truncated)results.append(node('p',`${found.matches.length} von ${found.totalEntryMatches} Artikeln werden angezeigt. Bitte genauer suchen.`));};
  const search=async query=>{lastQuery=typeof query==='string'?query:'';const token=++generation;closeDetail({notify:true});results.replaceChildren();if(!normalize(lastQuery)){status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';return;}status.textContent='Das lokale Wörterbuch wird geladen …';try{if(!dataset){loading??=loadLicensedDictionary().finally(()=>{loading=null;});dataset=await loading;}if(!active||token!==generation)return;status.textContent='Lizenzierte Wörterbuchquelle geladen.';renderResults(lastQuery);}catch(error){if(!active||token!==generation)return;status.textContent='Das lizenzierte Wörterbuch konnte nicht geladen oder geprüft werden. Das eigene Kernlexikon bleibt verfügbar.';const retry=action('Wörterbuch erneut laden',()=>{dataset=null;void search(lastQuery);});results.replaceChildren(retry);}};
  return {search,closeDetail,clear(){generation++;closeDetail({notify:true});results.replaceChildren();status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';},dispose(){active=false;generation++;closeDetail({notify:false});root.replaceChildren();}};
}

export const licensedDictionaryContract=Object.freeze({dataUrl:DATA_URL,attributionUrl:ATTRIBUTION_URL,licenceTextUrl:LICENCE_TEXT_URL,datasetId:EXPECTED_DATASET,sha256:EXPECTED_SHA256});

export function mountLicensedDictionary(root,options={}){
  const historical=document.createElement('section'),extension=document.createElement('section');
  root.append(historical,extension);
  const consumers={};let owner=null,active=true;
  const announce=options.onDetailChange||(()=>{});
  const changed=source=>(open,id)=>{
    if(!active)return;
    if(open){
      const other=source==='historical'?'expansion':'historical';
      consumers[other]?.closeDetail({notify:false});
      owner=source;announce(true,id);
    }else if(owner===source){owner=null;announce(false,null);}
  };
  consumers.historical=mountHistoricalDictionary(historical,{...options,onDetailChange:changed('historical')});
  consumers.expansion=mountDictionaryExpansion(extension,{...options,onDetailChange:changed('expansion')});
  return {
    search(q){return Promise.all([consumers.historical.search(q),consumers.expansion.search(q)]);},
    clear(){consumers.historical.clear();consumers.expansion.clear();owner=null;},
    closeDetail(o={}){
      if(!owner)return;
      const current=consumers[owner];owner=null;
      current.closeDetail({...o,notify:false});
      if(o.notify!==false)announce(false,null);
    },
    dispose(){active=false;owner=null;consumers.historical.dispose();consumers.expansion.dispose();root.replaceChildren();}
  };
}
