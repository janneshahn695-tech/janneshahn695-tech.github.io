// Local client readiness only. This module never activates a worker or reloads.
export function createUpdateReadiness({store}={}) {
  if(!store?.watchWrites)throw new TypeError('A write-observable store is required.');
  let initialized=false,pendingWrites=0,failuresKnown=false,failures=[];
  const activities=new Map(),listeners=new Set();
  const blockers=()=>{
    const result=[];
    if(!initialized||!failuresKnown)result.push('initialisierung');
    for(const [name,active] of [...activities].sort(([a],[b])=>a.localeCompare(b,'de')))if(active)result.push(name);
    if(failures.length)result.push('speicherfehler');
    if(pendingWrites)result.push('speichervorgang');
    return result;
  };
  const snapshot=()=>{const current=blockers();return {protocol:1,ready:current.length===0,initialized,pendingWrites,blockers:current};};
  const publish=()=>{const current=snapshot();for(const listener of listeners)listener(current);};
  const stopWrites=store.watchWrites(count=>{pendingWrites=Number.isInteger(count)&&count>=0?count:1;publish();});
  return {
    snapshot,
    initialize(){initialized=true;publish();},
    setActivity(name,active){if(typeof name!=='string'||!name)throw new TypeError('Activity name required.');if(active)activities.set(name,true);else activities.delete(name);publish();},
    setFailures(value){failuresKnown=true;failures=Array.isArray(value)?value:[{unknown:true}];publish();},
    watch(listener){listeners.add(listener);listener(snapshot());return()=>listeners.delete(listener);},
    dispose(){stopWrites();listeners.clear();activities.clear();}
  };
}
