import {setSessionFailure} from './session-warnings.mjs';

export const DECOR_PROGRESS_KEY='decor.progress.v1';
const missing=Symbol('missing decor progress');
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));
const exact=(value,keys)=>object(value)&&Object.keys(value).length===keys.length&&keys.every(key=>Object.hasOwn(value,key));

export function validDecorProgress(value){
 return value===null||(exact(value,['version','itemId','index'])&&value.version===1&&typeof value.itemId==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value.itemId)&&Number.isInteger(value.index)&&value.index>=0&&value.index<=10000);
}

export function decorProgressForRows(value,rows){
 if(!validDecorProgress(value)||value===null||!Array.isArray(rows))return null;
 const item=rows.find(row=>row?.id===value.itemId);
 if(!item||!Array.isArray(item.steps)||!item.steps.length)return null;
 return {item,index:Math.min(value.index,item.steps.length-1)};
}

const sessions=new WeakMap();
export function decorProgress(store){
 if(sessions.has(store))return sessions.get(store);
 let status='unknown',record=null,pending=undefined,error='',loading=null,saving=null,conflicted=false;
 const api={
  get status(){return status;},get error(){return error;},get busy(){return Boolean(loading||saving);},
  snapshot(){return status==='ready'?(pending===undefined?record:pending):null;},
  load(){
   if(loading)return loading;
   const retained=pending,before=record;status='loading';
   loading=(async()=>{try{const value=await store.get(DECOR_PROGRESS_KEY,missing);if(value!==missing&&!validDecorProgress(value)){status='corrupt';record=null;error='Der gespeicherte Anleitungsfortschritt ist nicht lesbar. Er wurde nicht verändert. Du kannst die Anleitung ansehen; neue Schritte werden vorerst nicht gespeichert.';return;}record=value===missing?null:value;pending=retained!==undefined&&retained!==null&&JSON.stringify(retained)!==JSON.stringify(record)?retained:undefined;status='ready';if(pending!==undefined&&JSON.stringify(record)!==JSON.stringify(before)){conflicted=true;error='Der gespeicherte Anleitungsfortschritt wurde inzwischen in einem anderen Fenster geändert. Dein ungespeicherter Stand wird nicht darübergeschrieben. Bitte öffne Deko & Basteln neu.';setSessionFailure(store,DECOR_PROGRESS_KEY,{route:'deko',label:'Deko & Basteln neu öffnen',text:error});}if(pending===undefined){error='';conflicted=false;setSessionFailure(store,DECOR_PROGRESS_KEY,null);}}catch{status='failed';record=null;pending=retained;error='Der Anleitungsfortschritt konnte nicht geladen werden. Es wurde nichts verändert. Du kannst die Anleitung ansehen; neue Schritte werden vorerst nicht gespeichert.';}finally{loading=null;}})();return loading;
  },
  remember(itemId,index){
   if(status!=='ready'||conflicted||!validDecorProgress({version:1,itemId,index}))return Promise.resolve(false);
   const current=pending===undefined?record:pending;
   if(current&&current.itemId!==itemId)return Promise.resolve(false);
   conflicted=false;pending={version:1,itemId,index};return api.save();
  },
  replace(itemId,index){
   if(status!=='ready'||saving||!validDecorProgress({version:1,itemId,index}))return Promise.resolve(false);
   if(pending!==undefined&&JSON.stringify(pending)!==JSON.stringify(record)){
    error='Die laufende Anleitung ist noch nicht sicher gespeichert. Bitte versuche dort den aktuellen Schritt noch einmal, bevor du eine andere Anleitung beginnst.';
    setSessionFailure(store,DECOR_PROGRESS_KEY,{route:'deko',label:'Zur laufenden Deko-Anleitung',text:error});return Promise.resolve(false);
   }
   const current=record;if(current?.itemId===itemId)return api.remember(itemId,index);
   const next={version:1,itemId,index},expected=record;
   saving=(async()=>{try{record=await store.update(DECOR_PROGRESS_KEY,value=>{if(value===missing)value=null;if(!validDecorProgress(value))throw Error('Unlesbarer Anleitungsfortschritt');if(JSON.stringify(value)!==JSON.stringify(expected))throw Error('Anleitungsfortschritt inzwischen geändert');return next;},missing);pending=undefined;error='';conflicted=false;setSessionFailure(store,DECOR_PROGRESS_KEY,null);return true;}catch{error='Die andere Anleitung wurde nicht begonnen. Deine bisherige laufende Anleitung bleibt erhalten. Bitte versuche es noch einmal.';setSessionFailure(store,DECOR_PROGRESS_KEY,{route:'deko',label:'Zur Deko-Anleitung',text:error});return false;}finally{saving=null;}})();return saving;
  },
  clear(itemId){if(status!=='ready'||conflicted||typeof itemId!=='string')return Promise.resolve(false);const current=pending===undefined?record:pending;if(current&&current.itemId!==itemId)return Promise.resolve(false);conflicted=false;pending=null;return api.save();},
  save(){
   if(saving)return saving;if(status!=='ready'||pending===undefined)return Promise.resolve(false);
   saving=(async()=>{try{while(pending!==undefined){const next=pending,expected=record;record=await store.update(DECOR_PROGRESS_KEY,current=>{if(current===missing)current=null;if(!validDecorProgress(current))throw Error('Unlesbarer Anleitungsfortschritt');if(JSON.stringify(current)!==JSON.stringify(expected))throw Error('Anleitungsfortschritt inzwischen geändert');return next;},missing);if(pending===next)pending=undefined;}error='';conflicted=false;setSessionFailure(store,DECOR_PROGRESS_KEY,null);return true;}catch(cause){conflicted=String(cause?.message||cause).includes('inzwischen geändert');error='Der aktuelle Anleitungsfortschritt ist noch nicht gespeichert. Bitte versuche den Schritt noch einmal und lass die App geöffnet.';setSessionFailure(store,DECOR_PROGRESS_KEY,{route:'deko',label:'Zur Deko-Anleitung',text:'Der aktuelle Anleitungsfortschritt ist noch nicht gespeichert. Bitte die App geöffnet lassen und den Schritt in Deko & Basteln noch einmal wählen.'});return false;}finally{saving=null;}})();return saving;
   },
   retry(){return status==='ready'?(conflicted?Promise.resolve():api.save()):api.load();}
 };
 sessions.set(store,api);return api;
}
