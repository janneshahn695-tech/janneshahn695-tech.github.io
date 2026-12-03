// Bounded private own-text record, shared by the UI and external backup admission.
export const OWN_TEXTS_KEY='texts.own.v1';
export const OWN_TEXTS_LIMITS=Object.freeze({count:100,text:20000,name:120,occasion:160,title:200,bytes:1000000});
export class SavedTextError extends Error {}
const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const str=(v,max)=>typeof v==='string'&&v.length<=max;
const id=v=>typeof v==='string'&&/^[a-z0-9-]{1,80}$/.test(v);
export function validOwnTexts(value){
 if(!exact(value,['version','items'])||value.version!==1||!Array.isArray(value.items)||value.items.length>OWN_TEXTS_LIMITS.count)return false;
 const ids=new Set();
 for(const item of value.items){
  if(!exact(item,['id','revision','templateId','title','name','occasion','text'])||!id(item.id)||ids.has(item.id)||!Number.isSafeInteger(item.revision)||item.revision<1||!str(item.templateId,120)||!item.templateId.length||!str(item.title,200)||!item.title.length||!str(item.name,120)||!str(item.occasion,160)||!str(item.text,20000))return false;
  ids.add(item.id);
 }
 return new TextEncoder().encode(JSON.stringify(value)).length<=OWN_TEXTS_LIMITS.bytes;
}
export function readOwnTexts(value){
 if(!validOwnTexts(value))throw new SavedTextError('Eigene Texte sind nicht lesbar. Die gespeicherten Daten bleiben unverändert. Speichern ist in diesem Bereich gesperrt; Vorlagen können weiter kopiert werden.');
 return value;
}

export function filterOwnTexts(items,query=''){
 const term=String(query).normalize('NFKC').trim().toLocaleLowerCase('de');
 if(!term)return [...items];
 return items.filter(item=>`${item.title} ${item.name} ${item.occasion} ${item.text}`.normalize('NFKC').toLocaleLowerCase('de').includes(term));
}
export function changeOwnText(current,snapshot,expectedRevision){
 const state=current===null?{version:1,items:[]}:readOwnTexts(current);
 const previous=state.items.find(x=>x.id===snapshot.id);
 if((previous?.revision??0)!==expectedRevision)throw new SavedTextError('Dieser Text wurde inzwischen anders gespeichert. Öffne den gespeicherten Text erneut, bevor du ihn änderst. Deine Eingabe bleibt hier erhalten.');
 const item={...snapshot,revision:expectedRevision+1};
 const next={version:1,items:previous?state.items.map(x=>x.id===item.id?item:x):[...state.items,item]};
 if(!validOwnTexts(next))throw new SavedTextError('Der Text konnte nicht gespeichert werden: höchstens 100 Texte, je 20.000 Zeichen (Name 120, Anlass 160), zusammen höchstens 1 MB. Bitte kürze deine Eingabe selbst oder bewahre sie außerhalb der App auf. Es wurde nichts abgeschnitten oder gelöscht.');
 return next;
}
export async function saveOwnText(store,snapshot,expectedRevision){
 // Never overwrite a cached list. Revision and aggregate backup budget are checked
 // by Store.atomic against the current value in the same IndexedDB transaction.
 const result=await store.atomic([OWN_TEXTS_KEY],state=>({[OWN_TEXTS_KEY]:changeOwnText(state[OWN_TEXTS_KEY],snapshot,expectedRevision)}));
 return readOwnTexts(result[OWN_TEXTS_KEY]);
}

const sameOwnText=(left,right)=>left&&right&&
 ['id','revision','templateId','title','name','occasion','text'].every(key=>left[key]===right[key]);

export function duplicateOwnText(current,source,newId){
 const state=readOwnTexts(current);
 const durable=state.items.find(item=>item.id===source?.id);
 if(!sameOwnText(durable,source))throw new SavedTextError('Dieser Text wurde inzwischen anders gespeichert. Öffne ihn erneut, bevor du eine Kopie anlegst.');
 if(!id(newId)||state.items.some(item=>item.id===newId))throw new SavedTextError('Die Kopie konnte nicht eindeutig angelegt werden. Bitte versuche es erneut.');
 const title=`Kopie: ${source.title}`;
 if(!str(title,OWN_TEXTS_LIMITS.title))throw new SavedTextError('Der Text wurde nicht kopiert, weil der neue Titel zu lang wäre. Der gespeicherte Text bleibt unverändert.');
 const copy={...source,id:newId,revision:1,title};
 const next={version:1,items:[...state.items,copy]};
 if(!validOwnTexts(next))throw new SavedTextError('Der Text wurde nicht kopiert: höchstens 100 Texte und zusammen höchstens 1 MB. Der gespeicherte Text bleibt unverändert.');
 return next;
}

export async function copyOwnText(store,source,newId){
 const result=await store.atomic([OWN_TEXTS_KEY],state=>({[OWN_TEXTS_KEY]:duplicateOwnText(state[OWN_TEXTS_KEY],source,newId)}));
 return readOwnTexts(result[OWN_TEXTS_KEY]);
}

export function deleteOwnText(current,source){
 const state=readOwnTexts(current);
 const durable=state.items.find(item=>item.id===source?.id);
 if(!sameOwnText(durable,source))throw new SavedTextError('Dieser Text wurde inzwischen anders gespeichert. Öffne ihn erneut, bevor du ihn löschst. Der gespeicherte Stand bleibt unverändert.');
 const next={version:1,items:state.items.filter(item=>item.id!==source.id)};
 if(!validOwnTexts(next))throw new SavedTextError('Der Text konnte nicht sicher gelöscht werden. Die gespeicherten Texte bleiben unverändert.');
 return next;
}

export async function removeOwnText(store,source){
 const result=await store.atomic([OWN_TEXTS_KEY],state=>({[OWN_TEXTS_KEY]:deleteOwnText(state[OWN_TEXTS_KEY],source)}));
 return readOwnTexts(result[OWN_TEXTS_KEY]);
}
