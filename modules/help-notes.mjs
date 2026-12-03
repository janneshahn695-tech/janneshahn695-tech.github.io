import {UserFacingError} from '../feedback.js';

export const HELP_NOTES_KEY='help.notes.v1';
const device=value=>['handy','tablet'].includes(value);
const lessonId=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
const note=value=>typeof value==='string'&&value.length<=4000&&value.trim().length>0;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function validHelpNotes(value){
 return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===2&&value.version===1&&Array.isArray(value.items)&&value.items.length<=100&&value.items.every(row=>row&&typeof row==='object'&&!Array.isArray(row)&&Object.keys(row).length===3&&device(row.device)&&lessonId(row.lessonId)&&note(row.text))&&new Set(value.items.map(row=>`${row.device}:${row.lessonId}`)).size===value.items.length);
}

export function helpNotes(store,lessonIds){
 const known=new Set(lessonIds),empty={version:1,items:[]};
 let durable=empty,current=empty,status='loading',error='';
 const setFailure=message=>{error=message;return false;};
 async function load(){
  try{const value=await store.get(HELP_NOTES_KEY,empty);if(!validHelpNotes(value)){status='corrupt';return setFailure('Die gespeicherten Hilfe-Notizen konnten nicht gelesen werden. Sie werden nicht überschrieben.');}durable=structuredClone(value);current=structuredClone(value);status='ready';error='';return true;}
  catch{status='failed';return setFailure('Die gespeicherten Hilfe-Notizen sind gerade nicht erreichbar. Sie werden nicht überschrieben.');}
 }
 async function change(targetDevice,targetLessonId,transform){
  if(status!=='ready'||!device(targetDevice)||!known.has(targetLessonId))return false;
  try{const expected=structuredClone(durable);const next=await store.update(HELP_NOTES_KEY,old=>{if(!validHelpNotes(old)||!same(old,expected))throw new UserFacingError('Die Hilfe-Notizen wurden in einem anderen Fenster geändert. Bitte lade den Hilfebereich oder die Seite neu.');const changed=transform(structuredClone(old));if(!validHelpNotes(changed))throw new UserFacingError('Diese Hilfe-Notiz kann so nicht gespeichert werden.');return changed;},empty);durable=structuredClone(next);current=structuredClone(next);error='';return true;}
  catch(cause){return setFailure(cause instanceof UserFacingError?cause.message:'Die Hilfe-Notiz konnte nicht gespeichert werden. Bitte versuche es erneut.');}
 }
 return {
  get status(){return status;},get error(){return error;},load,
  visible(targetDevice){return current.items.filter(row=>row.device===targetDevice&&known.has(row.lessonId)).map(row=>structuredClone(row));},
  forLesson(targetDevice,targetLessonId){return current.items.find(row=>row.device===targetDevice&&row.lessonId===targetLessonId)?.text??'';},
  async save(targetDevice,targetLessonId,text){if(!note(text))return setFailure('Bitte schreibe zuerst eine Notiz mit höchstens 4.000 Zeichen.');return change(targetDevice,targetLessonId,state=>{const index=state.items.findIndex(row=>row.device===targetDevice&&row.lessonId===targetLessonId),row={device:targetDevice,lessonId:targetLessonId,text};if(index<0){if(state.items.length>=100)throw new UserFacingError('Es können höchstens 100 Hilfe-Notizen gespeichert werden.');state.items.push(row);}else state.items[index]=row;return state;});},
  async remove(targetDevice,targetLessonId){return change(targetDevice,targetLessonId,state=>({...state,items:state.items.filter(row=>row.device!==targetDevice||row.lessonId!==targetLessonId)}));}
 };
}
