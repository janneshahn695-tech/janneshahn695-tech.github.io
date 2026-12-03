// Pure calendar transaction transforms. No native-control normalization here.
import {validateEvent} from './calendar-domain.mjs';
import {recipePlanFromEvent} from './recipe-calendar-plan.mjs';
export const EVENT_KEY='calendar.events',UNDO_KEY='calendar.undo.v1';
const id=v=>typeof v==='string'&&v.length>0&&v.length<=180;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function jsonValue(v,depth=0){
 if(depth>32)return false;
 if(v===null||typeof v==='boolean')return true;
 if(typeof v==='string')return v.length<=200000;
 if(typeof v==='number')return Number.isFinite(v);
 if(!object(v)&&!Array.isArray(v))return false;
 if(Array.isArray(v))return v.length<=20000&&v.every(x=>jsonValue(x,depth+1));
 return Object.entries(v).every(([k,x])=>!['__proto__','prototype','constructor'].includes(k)&&jsonValue(x,depth+1));
}
export const validCalendarEvent=e=>object(e)&&id(e.id)&&!validateEvent(e).length&&jsonValue(e)&&(!Object.hasOwn(e,'recipePlan')||Boolean(recipePlanFromEvent(e)));
export function validCalendarList(rows){return Array.isArray(rows)&&rows.length<=20000&&rows.every(validCalendarEvent)&&new Set(rows.map(e=>e.id)).size===rows.length;}
export function validCalendarUndo(v){
 if(v===null)return true;
 return object(v)&&Object.keys(v).length===6&&['version','operationId','event','index','nextId','previousId'].every(k=>Object.hasOwn(v,k))&&v.version===1&&id(v.operationId)&&validCalendarEvent(v.event)&&Number.isSafeInteger(v.index)&&v.index>=0&&v.index<20000&&(v.nextId===null||id(v.nextId))&&(v.previousId===null||id(v.previousId))&&v.nextId!==v.event.id&&v.previousId!==v.event.id&&(v.nextId===null||v.nextId!==v.previousId);
}
export function validCalendarPair(rows,undo){return validCalendarUndo(undo)&&((rows===undefined||rows===null)?undo===null:validCalendarList(rows)&&(!undo||!rows.some(e=>e.id===undo.event.id)));}
function requirePair(state){if(!validCalendarPair(state[EVENT_KEY],state[UNDO_KEY]))throw new Error('Kalender und Rückgängigmachen passen nicht zusammen. Bitte Kalender erneut öffnen.');}
function equal(a,b){if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));}
export function deleteCalendar(state,displayed,operationId){
 requirePair(state);const rows=state[EVENT_KEY]??[],index=rows.findIndex(e=>e.id===displayed.id);
 if(index<0||!equal(rows[index],displayed))throw new Error('Dieser Termin wurde inzwischen geändert oder gelöscht. Bitte Kalender erneut öffnen.');
 const undo={version:1,operationId,event:structuredClone(rows[index]),index,nextId:rows[index+1]?.id??null,previousId:rows[index-1]?.id??null};
 if(!validCalendarUndo(undo))throw new Error('Dieser Termin kann nicht sicher gelöscht werden.');
 return {[EVENT_KEY]:rows.filter((_,i)=>i!==index),[UNDO_KEY]:undo};
}
export function undoCalendar(state,operationId){
 requirePair(state);const undo=state[UNDO_KEY];
 if(!undo||undo.operationId!==operationId)throw new Error('Das Rückgängigmachen hat sich inzwischen geändert. Bitte Kalender erneut öffnen.');
 const rows=[...(state[EVENT_KEY]??[])];
 let index=undo.nextId===null?-1:rows.findIndex(e=>e.id===undo.nextId);
 if(index<0){const previous=undo.previousId===null?-1:rows.findIndex(e=>e.id===undo.previousId);index=previous>=0?previous+1:Math.min(undo.index,rows.length);}
 rows.splice(index,0,structuredClone(undo.event));return {[EVENT_KEY]:rows,[UNDO_KEY]:null};
}
