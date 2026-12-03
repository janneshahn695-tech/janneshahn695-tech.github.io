// Ephemeral notices share the same store identity as retained inputs. A pending
// write alone is not a failure; callers clear a failure only after resolution.
const sessions=new WeakMap();
function session(store){let s=sessions.get(store);if(!s){s={failures:new Map(),listeners:new Set()};sessions.set(store,s);}return s;}
export function setSessionFailure(store,key,notice){const s=session(store);if(notice)s.failures.set(key,notice);else s.failures.delete(key);for(const listener of s.listeners)listener([...s.failures.values()]);}
export function watchSessionFailures(store,listener){const s=session(store);s.listeners.add(listener);listener([...s.failures.values()]);return ()=>s.listeners.delete(listener);}
