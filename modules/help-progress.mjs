import {setSessionFailure} from './session-warnings.mjs';
export const PROGRESS_KEY = 'help.progress.v1';
const missing = Symbol('missing help progress');
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v) && [Object.prototype,null].includes(Object.getPrototypeOf(v));
const exact = (v,keys) => object(v) && Object.keys(v).length === keys.length && keys.every(k=>Object.hasOwn(v,k));
const lessonId = value => typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
const validCompletedLessonIds = value => Array.isArray(value) && value.length > 0 && value.length <= 100 && value.every(lessonId) && new Set(value).size === value.length;
const validDeviceProgress = p => object(p)
  && Object.hasOwn(p,'lessonId') && Object.hasOwn(p,'index')
  && Object.keys(p).every(key=>['lessonId','index','completed','completedLessonIds'].includes(key))
  && lessonId(p.lessonId) && Number.isInteger(p.index) && p.index >= 0 && p.index <= 10000
  && (!Object.hasOwn(p,'completed') || p.completed === true)
  && (!Object.hasOwn(p,'completedLessonIds') || validCompletedLessonIds(p.completedLessonIds));
const completionIds = value => {
  const ids=value?.completedLessonIds ? [...value.completedLessonIds] : [];
  if(value?.completed === true && lessonId(value.lessonId) && !ids.includes(value.lessonId)){
    if(ids.length >= 100)ids.shift();
    ids.push(value.lessonId);
  }
  return ids;
};
const withCompletionIds = (value,ids) => ids.length ? {...value,completedLessonIds:ids} : value;
export function validProgress(value) {
  return exact(value,['version','devices']) && value.version === 1 && object(value.devices) && Object.keys(value.devices).every(d=>['handy','tablet'].includes(d)) && Object.values(value.devices).every(validDeviceProgress);
}
export function completedLessonIdsForDevice(record,device,lookup) {
  if (!validProgress(record) || !['handy','tablet'].includes(device)) return [];
  const ids=completionIds(record.devices[device]),known=[];
  for(const id of ids){try{const lesson=lookup(id,device);if(lesson?.steps?.length&&lesson?.frames?.length)known.push(id);}catch{}}
  return known;
}
export function progressForDevice(record,device,lookup) {
  if (!validProgress(record) || !['handy','tablet'].includes(device)) return null;
  const saved=record.devices[device]; if (!saved) return null;
  let lesson;try {lesson=lookup(saved.lessonId,device);}catch{return null;}
  if (!lesson?.steps?.length || !lesson?.frames?.length) return null;
  return {lessonId:saved.lessonId,index:Math.min(saved.index,lesson.steps.length-1,lesson.frames.length-1),...(saved.completed === true ? {completed:true} : {})};
}
const sessions = new WeakMap();
// Keep failed writes and their original durable preimage across module departure.
// Atomic update merges only the chosen device; a changed same-device preimage
// fails closed instead of replacing another window's newer progress.
export function helpProgress(store) {
  if (sessions.has(store)) return sessions.get(store);
  let status='unknown',record=null,error='',loading=null,saving=null;
  const pending=new Map(),listeners=new Set();
  const emit=()=>{for(const listener of listeners)listener();};
  const api={
    get status(){return status;}, get error(){return error;},get busy(){return Boolean(loading||saving);},
    get record(){return record;},
    snapshot(){return status==='ready' && record?{version:1,devices:{...record.devices,...Object.fromEntries(pending)}}:null;},
    watch(fn){listeners.add(fn);return()=>listeners.delete(fn);},
    load(){
      if(loading)return loading;
      if(status==='ready' && pending.size)return Promise.resolve();
      status='loading';error='';
      loading=(async()=>{try{const value=await store.get(PROGRESS_KEY,missing);if(value!==missing&&!validProgress(value)){status='corrupt';error='Dein Lernfortschritt ist nicht lesbar oder nicht kompatibel. Er wurde nicht verändert. Du kannst die Themen ansehen; neue Schritte werden vorerst nicht gespeichert.';return;}record=value===missing?{version:1,devices:{}}:value;status='ready';}catch(e){status='failed';error='Dein Lernfortschritt konnte nicht geladen werden. Es wurde nichts verändert. Bitte versuche es noch einmal.';}finally{loading=null;emit();}})();emit();return loading;
    },
    remember(device,lessonId,index){
      if(status!=='ready'||!validProgress({version:1,devices:{[device]:{lessonId,index}}}))return Promise.resolve();
      const current=pending.get(device)||record?.devices?.[device];
      pending.set(device,withCompletionIds({lessonId,index},completionIds(current)));return api.save();
    },
    complete(device,lessonId,index){
      const current=pending.get(device)||record?.devices?.[device],ids=completionIds(current);
      if(!ids.includes(lessonId)){if(ids.length >= 100)ids.shift();ids.push(lessonId);}
      const value=withCompletionIds({lessonId,index,completed:true},ids);
      if(status!=='ready'||!validProgress({version:1,devices:{[device]:value}}))return Promise.resolve();
      pending.set(device,value);return api.save();
    },
    save(){
      if(saving)return saving;
      if(status!=='ready')return Promise.resolve();
      saving=(async()=>{try{while(pending.size){const [device,value]=pending.entries().next().value,expected=record.devices[device];
        record=await store.update(PROGRESS_KEY,current=>{if(current===missing)current={version:1,devices:{}};if(!validProgress(current))throw Error('Unlesbarer Lernfortschritt');if(JSON.stringify(current.devices[device])!==JSON.stringify(expected))throw Error('Lernfortschritt inzwischen geändert');return {version:1,devices:{...current.devices,[device]:value}};},missing);
        if(pending.get(device)===value)pending.delete(device);
      }error='';setSessionFailure(store,PROGRESS_KEY,null);
      }catch(e){error='Dein Lernfortschritt ist noch nicht gespeichert. Dein aktueller Schritt bleibt hier erhalten. Bitte noch einmal speichern. Falls es weiter nicht klappt, lass diese App offen.';setSessionFailure(store,PROGRESS_KEY,{route:'hilfe',label:'Zum Lernfortschritt',text:'Dein Lernfortschritt ist noch nicht gespeichert. Bitte die App offen lassen und in der Handyhilfe noch einmal speichern.'});
      }finally{saving=null;emit();}})();emit();return saving;
    },
    retry(){return status==='ready'?api.save():api.load();}
  };
  sessions.set(store,api);return api;
}
