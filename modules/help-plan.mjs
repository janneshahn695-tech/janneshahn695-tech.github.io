import {UserFacingError} from '../feedback.js';

export const HELP_PLAN_KEY='help.plan.v1';
const device=value=>['handy','tablet'].includes(value);
const lessonId=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const list=value=>Array.isArray(value)&&value.length<=100&&value.every(lessonId)&&new Set(value).size===value.length;

export function validHelpPlan(value){
 return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===2&&value.version===1&&value.devices&&typeof value.devices==='object'&&!Array.isArray(value.devices)&&Object.keys(value.devices).length===2&&list(value.devices.handy)&&list(value.devices.tablet));
}

export function helpPlan(store,lessonIds){
 const known=new Set(lessonIds),empty={version:1,devices:{handy:[],tablet:[]}};
 let durable=empty,current=empty,status='loading',error='';
 const setFailure=message=>{error=message;return false;};
 async function load(){
  try{const value=await store.get(HELP_PLAN_KEY,empty);if(!validHelpPlan(value)){status='corrupt';return setFailure('Die gespeicherte Lernliste konnte nicht gelesen werden. Sie wird nicht überschrieben.');}durable=structuredClone(value);current=structuredClone(value);status='ready';error='';return true;}
  catch{status='failed';return setFailure('Die gespeicherte Lernliste ist gerade nicht erreichbar. Sie wird nicht überschrieben.');}
 }
 async function change(targetDevice,transform){
  if(status!=='ready'||!device(targetDevice))return false;
  try{const expected=structuredClone(durable);const next=await store.update(HELP_PLAN_KEY,old=>{if(!validHelpPlan(old)||!same(old,expected))throw new UserFacingError('Die Lernliste wurde in einem anderen Fenster geändert. Bitte lade den Hilfebereich oder die Seite neu.');const changed=transform(structuredClone(old));if(!validHelpPlan(changed))throw new UserFacingError('Die Lernliste kann so nicht gespeichert werden.');return changed;},empty);durable=structuredClone(next);current=structuredClone(next);error='';return true;}
  catch(cause){return setFailure(cause instanceof UserFacingError?cause.message:'Die Lernliste konnte nicht gespeichert werden. Bitte versuche es erneut.');}
 }
 return {
  get status(){return status;},get error(){return error;},load,
  visible(targetDevice){return current.devices[targetDevice].filter(id=>known.has(id));},
  has(targetDevice,targetLessonId){return current.devices[targetDevice].includes(targetLessonId);},
  async add(targetDevice,targetLessonId){if(!known.has(targetLessonId))return false;return change(targetDevice,state=>{const items=state.devices[targetDevice];if(items.includes(targetLessonId))return state;if(items.length>=100)throw new UserFacingError('Pro Gerät können höchstens 100 Anleitungen vorgemerkt werden.');items.push(targetLessonId);return state;});},
  async remove(targetDevice,targetLessonId){if(!known.has(targetLessonId))return false;return change(targetDevice,state=>{state.devices[targetDevice]=state.devices[targetDevice].filter(id=>id!==targetLessonId);return state;});},
  async move(targetDevice,targetLessonId,delta){if(!known.has(targetLessonId)||![1,-1].includes(delta))return false;return change(targetDevice,state=>{const items=state.devices[targetDevice],visiblePositions=items.map((id,index)=>known.has(id)?index:-1).filter(index=>index>=0),visibleIndex=visiblePositions.indexOf(items.indexOf(targetLessonId)),nextVisible=visibleIndex+delta;if(visibleIndex<0||nextVisible<0||nextVisible>=visiblePositions.length)return state;const currentPosition=visiblePositions[visibleIndex],nextPosition=visiblePositions[nextVisible];[items[currentPosition],items[nextPosition]]=[items[nextPosition],items[currentPosition]];return state;});}
 };
}
