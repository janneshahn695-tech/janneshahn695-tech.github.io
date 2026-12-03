import {parseBackup, serializeBackup, validKey, validateRecord} from './backup.js';
import {SHOPPING_KEY,UNDO_KEY,validShoppingPair} from './modules/shopping-state.mjs';
import {EVENT_KEY as CALENDAR_KEY,UNDO_KEY as CALENDAR_UNDO_KEY,validCalendarPair} from './modules/calendar-state.mjs';
import {UserFacingError} from './feedback.js';
const DB_NAME = 'mein-alltag';
let opening;
let pendingWrites=0;
const writeListeners=new Set();
function publishWrites(){for(const listener of writeListeners)listener(pendingWrites);}
function trackedWrite(operation){
  pendingWrites++;publishWrites();
  try{return Promise.resolve(operation()).finally(()=>{pendingWrites--;publishWrites();});}
  catch(error){pendingWrites--;publishWrites();throw error;}
}
function database() {
  if (!opening) opening = new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) { reject(new Error('Dieses Gerät kann die Daten hier nicht sicher speichern. Bitte den privaten Browsermodus verlassen.')); return; }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => { const db = request.result; if (!db.objectStoreNames.contains('records')) db.createObjectStore('records', {keyPath:'key'}); if (!db.objectStoreNames.contains('recovery')) db.createObjectStore('recovery', {keyPath:'key'}); };
    request.onerror = () => { opening = undefined; reject(new Error('Die gespeicherten Daten sind gerade nicht erreichbar. Bitte die App erneut öffnen.')); };
    request.onblocked = () => { opening = undefined; reject(new Error('Bitte weitere Mein-Alltag-Fenster schließen und erneut versuchen.')); };
    request.onsuccess = () => { const db=request.result; db.onversionchange=()=>{db.close(); opening=undefined;}; resolve(db); };
  });
  return opening;
}
function storageError() { return new Error('Das Speichern hat nicht geklappt. Bitte Speicherplatz prüfen. Die Änderung wurde nicht bestätigt.'); }
export const store = {
  watchWrites(listener) {if(typeof listener!=='function')throw new TypeError('Write listener required.');writeListeners.add(listener);listener(pendingWrites);return()=>writeListeners.delete(listener);},
  async get(key, fallback = null) {
    if (!validKey(key)) throw new Error('Ungültiger Speicherschlüssel.');
    const db=await database();
    return new Promise((resolve,reject)=>{const tx=db.transaction('records','readonly');let value=fallback; const req=tx.objectStore('records').get(key); req.onsuccess=()=>{if(req.result)value=req.result.value;}; tx.oncomplete=()=>resolve(value);tx.onerror=tx.onabort=()=>reject(storageError());});
  },
  async set(key,value) { return this.update(key,()=>value); },
  async update(key,fn,fallback=null) {
    if(key===CALENDAR_KEY||key===CALENDAR_UNDO_KEY){const pair=await this.atomic([CALENDAR_KEY,CALENDAR_UNDO_KEY],state=>({...state,[key]:fn(state[key]??fallback)}));return pair[key];}
    if(!validKey(key))throw new Error('Ungültiger Speicherschlüssel.');
    return trackedWrite(async()=>{const db=await database();return new Promise((resolve,reject)=>{
      const tx=db.transaction('records','readwrite'); const obj=tx.objectStore('records'); let result, failure;
      const req=obj.get(key); req.onsuccess=()=>{try{result=fn(req.result?req.result.value:fallback);if(result&&typeof result.then==='function')throw new Error('Ungültige Speicheränderung.');validateRecord(key,result);obj.put({key,value:result});}catch(e){failure=e;tx.abort();}};
      tx.oncomplete=()=>{globalThis.dispatchEvent(new CustomEvent('mein-alltag:saved',{detail:{key}}));resolve(result);};tx.onerror=tx.onabort=()=>reject(failure||storageError());
    });});
  },
  // Synchronous multi-record mutation in one real transaction. Read all records
  // in that transaction to admit the exact resulting external-backup byte budget.
  async atomic(keys,fn) {
    if(!Array.isArray(keys)||!keys.length||keys.length>32||keys.some(k=>!validKey(k))||new Set(keys).size!==keys.length||typeof fn!=='function')throw new Error('Ungültige Speicheränderung.');
    return trackedWrite(async()=>{const db=await database();return new Promise((resolve,reject)=>{
      const tx=db.transaction('records','readwrite'),obj=tx.objectStore('records');let result,failure;
      const req=obj.getAll();req.onsuccess=()=>{try{
        const state=Object.fromEntries(keys.map(k=>[k,req.result.find(r=>r.key===k)?.value??null]));
        result=fn(state);
        if(!result||typeof result!=='object'||Array.isArray(result)||typeof result.then==='function'||Object.keys(result).length!==keys.length||keys.some(k=>!Object.hasOwn(result,k)))throw new Error('Ungültige Speicheränderung.');
        for(const k of keys)validateRecord(k,result[k]);
        const proposed=[...req.result.filter(r=>!keys.includes(r.key)),...keys.map(key=>({key,value:result[key]}))];
        serializeBackup({format:'mein-alltag',version:1,createdAt:new Date().toISOString(),records:proposed});
        for(const key of keys)obj.put({key,value:result[key]});
      }catch(e){failure=e;tx.abort();}};
      tx.oncomplete=()=>{for(const key of keys)globalThis.dispatchEvent(new CustomEvent('mein-alltag:saved',{detail:{key}}));resolve(result);};
      tx.onerror=tx.onabort=()=>reject(failure||storageError());
    });});
  },
  async export() {
    const db=await database();
    return new Promise((resolve,reject)=>{const tx=db.transaction('records','readonly');const req=tx.objectStore('records').getAll();tx.oncomplete=()=>{try{resolve(parseBackup(serializeBackup({format:'mein-alltag',version:1,createdAt:new Date().toISOString(),records:req.result})));}catch(e){reject(e);}};tx.onerror=tx.onabort=()=>reject(storageError());});
  },
  async restore(text) {
    const data=parseBackup(text);
    return trackedWrite(async()=>{const db=await database();return new Promise((resolve,reject)=>{
      const tx=db.transaction(['records','recovery'],'readwrite');const records=tx.objectStore('records');const req=records.getAll();let failure;
      req.onsuccess=()=>{try{
        const incoming=[...data.records];
        const hasList=incoming.some(r=>r.key===SHOPPING_KEY),hasUndo=incoming.some(r=>r.key===UNDO_KEY);
        // Legacy list imports replace their logical inverse too, without changing
        // parseBackup's original record values/counts or unrelated stored records.
        if(hasList&&!hasUndo)incoming.push({key:UNDO_KEY,value:null});
        const hasCalendar=incoming.some(r=>r.key===CALENDAR_KEY),hasCalendarUndo=incoming.some(r=>r.key===CALENDAR_UNDO_KEY);
        if(hasCalendar&&!hasCalendarUndo)incoming.push({key:CALENDAR_UNDO_KEY,value:null});
        const merged=new Map(req.result.map(r=>[r.key,r.value]));for(const r of incoming)merged.set(r.key,r.value);
        if((hasList||hasUndo)&&!validShoppingPair(merged.get(SHOPPING_KEY),merged.get(UNDO_KEY)??null))throw new UserFacingError('Einkaufszettel und Rückgängigmachen passen nicht zusammen. Es wurde nichts geändert.');
        if((hasCalendar||hasCalendarUndo)&&!validCalendarPair(merged.get(CALENDAR_KEY),merged.get(CALENDAR_UNDO_KEY)??null))throw new UserFacingError('Kalender und Rückgängigmachen passen nicht zusammen. Es wurde nichts geändert.');
        serializeBackup({format:'mein-alltag',version:1,createdAt:new Date().toISOString(),records:[...merged].map(([key,value])=>({key,value}))});
        tx.objectStore('recovery').put({key:'before-restore',value:{format:'mein-alltag',version:1,createdAt:new Date().toISOString(),records:req.result}});for(const r of incoming)records.put({key:r.key,value:r.value});
      }catch(e){failure=e;tx.abort();}};
      tx.oncomplete=()=>resolve(data.records.length);tx.onerror=tx.onabort=()=>reject(failure||storageError());
    });});
  },
  async restoreRecovery() {
    return trackedWrite(async()=>{const db=await database();return new Promise((resolve,reject)=>{
      const tx=db.transaction(['records','recovery'],'readwrite'),records=tx.objectStore('records'),recovery=tx.objectStore('recovery');let failure;
      const request=recovery.get('before-restore');
      request.onsuccess=()=>{const saved=request.result?.value;if(!saved||!Array.isArray(saved.records)){failure=new Error('Keine Rückfallkopie vorhanden.');tx.abort();return;}
        const current=records.getAll();current.onsuccess=()=>{records.clear();for(const row of saved.records)records.put(row);recovery.put({key:'before-restore',value:{format:'mein-alltag',version:1,createdAt:new Date().toISOString(),records:current.result}});};
      };
      tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>reject(failure||storageError());
    });});
  },
  async recovery() {const db=await database();return new Promise((resolve,reject)=>{const tx=db.transaction('recovery','readonly');const r=tx.objectStore('recovery').get('before-restore');tx.oncomplete=()=>resolve(r.result?.value||null);tx.onerror=()=>reject(storageError());});},
  async ready() {await database(); return true;}
};
