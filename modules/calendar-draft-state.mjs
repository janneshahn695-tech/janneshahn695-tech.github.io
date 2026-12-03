import {validateEvent} from './calendar-domain.mjs';
export const DRAFT_KEY='calendar.draft.v1';
const fields=['title','date','time','description','reminder','kind','recurrence','until'];
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const text=(v,n)=>typeof v==='string'&&v.length<=n;
export function sameDraft(a,b){if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&sameDraft(a[k],b[k]));}
export function validCalendarDraft(record){
 if(record===null)return true;
 try{
  if(!exact(record,['version','token','work'])||record.version!==1||!text(record.token,100)||!record.token)return false;
  const w=record.work;if(!exact(w,['original','initial','failed','values','step','draftId','committedDraft','titleEdited','descriptionEdited','dirty','extraOpen']))return false;
  if(!text(w.draftId,180)||!w.draftId||!Number.isInteger(w.step)||w.step<0||w.step>2)return false;
  if(['failed','titleEdited','descriptionEdited','extraOpen'].some(k=>typeof w[k]!=='boolean'))return false;
  if(!exact(w.values,fields)||!exact(w.dirty,fields)||fields.some(k=>typeof w.dirty[k]!=='boolean'))return false;
  const v=w.values;if(!text(v.title,120)||!text(v.description,2000)||!text(v.date,10)||!text(v.until,10)||!text(v.time,8)||!['','0','60','1440','10080'].includes(v.reminder)||!['appointment','birthday'].includes(v.kind)||!['none','daily','weekly','monthly','yearly'].includes(v.recurrence))return false;
  for(const e of [w.original,w.committedDraft])if(e!==null&&(!e||validateEvent(e).length||e.id!==w.draftId))return false;
  const i=w.initial;if(!i||typeof i!=='object'||Array.isArray(i)||!text(i.title,120)||!text(i.description,2000)||validateEvent({...i,title:'Entwurf'}).length)return false;
  if(JSON.stringify(record).length>64000)return false;
  return true;
 }catch{return false;}
}
export function draftSnapshot(work){const copy={};for(const k of ['original','initial','failed','values','step','draftId','committedDraft','titleEdited','descriptionEdited','dirty','extraOpen'])copy[k]=structuredClone(work[k]);return copy;}
// Each queued operation captures its own immutable revision, but compares against
// the last acknowledged transaction preimage at execution, never a reread merge.
export function createDraftState(store,changed=()=>{}){
 let expected=null,loaded=false,error=null,secured=false,queue=Promise.resolve(),latest=0,loadedWork=null,epoch=0;
 const enqueue=fn=>{queue=queue.then(fn).catch(e=>{error=e;secured=false;changed();});return queue;};
 const api={get expected(){return expected;},get loaded(){return loaded;},get error(){return error;},get secured(){return secured;},get work(){return loadedWork;},
  async load(){if(loaded)return;try{const value=await store.get(DRAFT_KEY,null);if(!validCalendarDraft(value))throw Error('Unreadable calendar draft');expected=structuredClone(value);loadedWork=value?.work??null;loaded=true;error=null;secured=!!value;}catch(e){error=e;secured=false;}changed();},
  save(work){const revision=++latest,ownedEpoch=epoch,record={version:1,token:globalThis.crypto.randomUUID(),work:draftSnapshot(work)};secured=false;changed();return enqueue(async()=>{if(ownedEpoch!==epoch)return;if(!loaded)throw Error('Unknown draft preimage');if(!validCalendarDraft(record))throw Error('Invalid calendar draft');await store.atomic([DRAFT_KEY],state=>{if(ownedEpoch!==epoch)throw Error('Retired draft revision');if(!validCalendarDraft(state[DRAFT_KEY])||!sameDraft(state[DRAFT_KEY],expected))throw Error('Draft changed in another page');return{[DRAFT_KEY]:record};});if(ownedEpoch!==epoch)return;expected=record;loadedWork=record.work;error=null;secured=revision===latest;changed();});},
  clear(){++latest;return enqueue(async()=>{if(!loaded)throw Error('Unknown draft preimage');await store.atomic([DRAFT_KEY],state=>{if(!sameDraft(state[DRAFT_KEY],expected))throw Error('Draft changed in another page');return{[DRAFT_KEY]:null};});expected=null;loadedWork=null;error=null;secured=false;changed();});},
  guard(state){if(!loaded||!validCalendarDraft(state[DRAFT_KEY])||!sameDraft(state[DRAFT_KEY],expected))throw Error('Draft changed or unknown');},
  consumed(){++latest;++epoch;expected=null;loadedWork=null;error=null;secured=false;changed();},
  flush(){return queue;}
  ,unsecured(){secured=false;changed();}
 };return api;
}
