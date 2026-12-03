import {setSessionFailure} from './session-warnings.mjs';

export const WORDS_LESSON_PROGRESS_KEY='words.lesson-progress.v1';
const missing=Symbol('missing words lesson progress');
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));
const exact=(value,keys)=>object(value)&&Object.keys(value).length===keys.length&&keys.every(key=>Object.hasOwn(value,key));

export function validWordsLessonProgress(value){
 return value===null||(exact(value,['version','lessonId','answerShown'])&&value.version===1&&typeof value.lessonId==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value.lessonId)&&typeof value.answerShown==='boolean');
}

export function wordsLessonProgressForRows(value,rows){
 if(!validWordsLessonProgress(value)||value===null||!Array.isArray(rows))return null;
 const lesson=rows.find(row=>row?.id===value.lessonId);
 return lesson?{lesson,answerShown:value.answerShown}:null;
}

const sessions=new WeakMap();
export function wordsLessonProgress(store,rows){
 if(sessions.has(store))return sessions.get(store);
 const allowed=Array.isArray(rows)?new Set(rows.map(row=>row?.id).filter(id=>typeof id==='string')):null;
 let status='unknown',record=null,pending=undefined,error='',loading=null,saving=null,conflicted=false;
 const api={
  get status(){return status;},get error(){return error;},get busy(){return Boolean(loading||saving);},
  snapshot(){return status==='ready'?(pending===undefined?record:pending):null;},
  load(){
   if(loading)return loading;
   const retained=pending;status='loading';
   loading=(async()=>{try{const value=await store.get(WORDS_LESSON_PROGRESS_KEY,missing);if(value!==missing&&!validWordsLessonProgress(value)){status='corrupt';record=null;error='Der gespeicherte Fortschritt der Sprachhilfe ist nicht lesbar. Er wurde nicht verändert. Du kannst die Hilfen ansehen; neue Schritte werden vorerst nicht gespeichert.';return;}record=value===missing?null:value;if(record&&allowed&&!allowed.has(record.lessonId)){status='retired';pending=undefined;error='Die gespeicherte Sprachhilfe ist in dieser App-Version nicht mehr verfügbar. Der alte Fortschritt wurde nicht verändert. Du kannst die übrigen Hilfen ansehen; neue Fortschritte werden vorerst nicht gespeichert.';return;}pending=retained!==undefined&&JSON.stringify(retained)!==JSON.stringify(record)?retained:undefined;status='ready';if(pending===undefined){error='';conflicted=false;setSessionFailure(store,WORDS_LESSON_PROGRESS_KEY,null);}}catch{status='failed';record=null;pending=retained;error='Der Fortschritt der Sprachhilfe konnte nicht geladen werden. Es wurde nichts verändert. Du kannst die Hilfen ansehen; neue Schritte werden vorerst nicht gespeichert.';}finally{loading=null;}})();return loading;
  },
  remember(lessonId,answerShown){if(status!=='ready'||!validWordsLessonProgress({version:1,lessonId,answerShown}))return Promise.resolve();conflicted=false;pending={version:1,lessonId,answerShown};return api.save();},
  clear(lessonId){if(status!=='ready'||typeof lessonId!=='string')return Promise.resolve();const current=pending===undefined?record:pending;if(current&&current.lessonId!==lessonId)return Promise.resolve();conflicted=false;pending=null;return api.save();},
  save(){
   if(saving)return saving;if(status!=='ready'||pending===undefined)return Promise.resolve();
   saving=(async()=>{try{while(pending!==undefined){const next=pending,expected=record;record=await store.update(WORDS_LESSON_PROGRESS_KEY,current=>{if(current===missing)current=null;if(!validWordsLessonProgress(current))throw Error('Unlesbarer Sprachhilfefortschritt');if(JSON.stringify(current)!==JSON.stringify(expected))throw Error('Sprachhilfefortschritt inzwischen geändert');return next;},missing);if(pending===next)pending=undefined;}error='';conflicted=false;setSessionFailure(store,WORDS_LESSON_PROGRESS_KEY,null);}catch(cause){conflicted=String(cause?.message||cause).includes('inzwischen geändert');error='Der aktuelle Sprachhilfefortschritt ist noch nicht gespeichert. Bitte versuche die Aktion noch einmal und lass die App geöffnet.';setSessionFailure(store,WORDS_LESSON_PROGRESS_KEY,{route:'woerter',label:'Zur Sprachhilfe',text:'Der aktuelle Sprachhilfefortschritt ist noch nicht gespeichert. Bitte die App geöffnet lassen und die Aktion in Wörter & Rechtschreibung noch einmal wählen.'});}finally{saving=null;}})();return saving;
  },
  retry(){return status==='ready'?(conflicted?Promise.resolve():api.save()):api.load();}
 };
 sessions.set(store,api);return api;
}
