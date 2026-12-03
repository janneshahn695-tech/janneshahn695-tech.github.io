import {DECOR_PROGRESS_KEY,validDecorProgress} from './decor-progress.mjs';
import {setSessionFailure} from './session-warnings.mjs';

export const DECOR_COMPLETIONS_KEY='decor.completed.v1';
const missing=Symbol('missing decor completions');
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));
const exact=(value,keys)=>object(value)&&Object.keys(value).length===keys.length&&keys.every(key=>Object.hasOwn(value,key));
const itemId=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value);

export function validDecorCompletions(value){
 return value===null||(exact(value,['version','itemIds'])&&value.version===1&&Array.isArray(value.itemIds)&&value.itemIds.length>0&&value.itemIds.length<=100&&value.itemIds.every(itemId)&&new Set(value.itemIds).size===value.itemIds.length);
}

const sessions=new WeakMap();
export function decorCompletions(store){
 if(sessions.has(store))return sessions.get(store);
 let status='unknown',record=null,error='',loading=null,saving=null;
 const api={
  get status(){return status;},get error(){return error;},get busy(){return Boolean(loading||saving);},
  snapshot(){return status==='ready'?record:null;},
  visible(rows){if(status!=='ready'||!Array.isArray(rows))return[];const known=new Set(rows.map(row=>row?.id).filter(itemId));return (record?.itemIds||[]).filter(id=>known.has(id));},
  load(){
   if(loading)return loading;status='loading';error='';
   loading=(async()=>{try{const value=await store.get(DECOR_COMPLETIONS_KEY,missing);if(value!==missing&&!validDecorCompletions(value)){status='corrupt';record=null;error='Die Liste deiner erledigten Anleitungen ist nicht lesbar. Sie wurde nicht verändert. Neue Abschlüsse werden vorerst nicht gespeichert.';return;}record=value===missing?null:value;status='ready';setSessionFailure(store,DECOR_COMPLETIONS_KEY,null);}catch{status='failed';record=null;error='Die Liste deiner erledigten Anleitungen konnte nicht geladen werden. Es wurde nichts verändert.';}finally{loading=null;}})();return loading;
  },
  finish(id,expectedProgress){
   if(status!=='ready'||saving||!itemId(id)||!validDecorProgress(expectedProgress)||expectedProgress===null||expectedProgress.itemId!==id)return Promise.resolve(false);
   const expectedCompletions=record;
   saving=(async()=>{try{
    const result=await store.atomic([DECOR_PROGRESS_KEY,DECOR_COMPLETIONS_KEY],current=>{
     if(!validDecorProgress(current[DECOR_PROGRESS_KEY])||JSON.stringify(current[DECOR_PROGRESS_KEY])!==JSON.stringify(expectedProgress))throw Error('Anleitungsfortschritt inzwischen geändert');
     if(!validDecorCompletions(current[DECOR_COMPLETIONS_KEY])||JSON.stringify(current[DECOR_COMPLETIONS_KEY])!==JSON.stringify(expectedCompletions))throw Error('Erledigt-Liste inzwischen geändert');
     const ids=[...(current[DECOR_COMPLETIONS_KEY]?.itemIds||[])];if(!ids.includes(id)){if(ids.length>=100)ids.shift();ids.push(id);}
     return {[DECOR_PROGRESS_KEY]:null,[DECOR_COMPLETIONS_KEY]:{version:1,itemIds:ids}};
    });
    record=result[DECOR_COMPLETIONS_KEY];error='';setSessionFailure(store,DECOR_COMPLETIONS_KEY,null);return true;
   }catch{error='Der Abschluss wurde nicht gespeichert. Dein laufender Schritt bleibt erhalten. Bitte versuche „Anleitung beenden“ noch einmal.';setSessionFailure(store,DECOR_COMPLETIONS_KEY,{route:'deko',label:'Zur Deko-Anleitung',text:error});return false;}finally{saving=null;}})();return saving;
  },
  retry(){return api.load();}
 };
 sessions.set(store,api);return api;
}
