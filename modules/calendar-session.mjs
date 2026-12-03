import {setSessionFailure} from './session-warnings.mjs';
import {createDraftState} from './calendar-draft-state.mjs';
const sessions=new WeakMap();
const failureKey='calendar.unsaved-form';
// RAM ownership survives routes; acknowledged immutable copies survive fresh JS.
export function calendarSession(store){
 if(sessions.has(store))return sessions.get(store);
 let draft=null,busy=false,discarding=false,revision=0,loading=null;
 const listeners=new Set(),emit=()=>{for(const fn of listeners)fn();};
 const persistent=typeof store.atomic==='function'&&typeof store.get==='function';
 const warning=()=>setSessionFailure(store,failureKey,{route:'kalender',label:'Zur Kalendereingabe',text:'Deine Eingaben sind noch nicht gespeichert. Lass die App bitte offen. Neuladen oder Schließen kann nicht gesicherte Änderungen verlieren.'});
 const durable=persistent?createDraftState(store,()=>{if(durable.error&&draft)warning();else if(durable.secured)setSessionFailure(store,failureKey,null);emit();}):null;
 const api={
  get draft(){return draft;},get busy(){return busy||discarding;},get revision(){return revision;},get durable(){return durable;},
  watch(fn){listeners.add(fn);return()=>listeners.delete(fn);},
  async load(){if(!durable)return;if(!loading)loading=durable.load().then(()=>{if(!draft&&durable.work)draft=structuredClone(durable.work);});await loading;},
  capture(work){if(work.discarded||work.consumed)return;draft=work;if(durable){if(busy)durable.unsecured();else durable.save(work);}emit();},
  async retry(){if(!durable||busy||discarding)return;if(!durable.loaded){loading=null;await api.load();}if(draft)await durable.save(draft);emit();},
  flush(){return durable?.flush()??Promise.resolve();},
  begin(work){if(busy||discarding)return false;busy=true;draft=work;work.discarded=false;emit();return true;},
  failed(work){if(draft!==work||work.discarded)return;work.failed=true;if(!durable?.secured)warning();emit();},
  committed(work){revision++;work.consumed=true;durable?.consumed();if(draft===work){draft=null;setSessionFailure(store,failureKey,null);}emit();},
  finish(){busy=false;emit();},
  discard(work=draft){if(!work||draft!==work||discarding)return;work.discarded=true;draft=null;setSessionFailure(store,failureKey,null);if(durable){discarding=true;durable.clear().then(()=>{discarding=false;if(durable.error){draft=work;work.discarded=false;warning();}emit();});}emit();}
 };
 sessions.set(store,api);return api;
}
