import {validSaved} from './games-validation.mjs';
import {searchChess} from './games-chess-search.mjs';
// Dedicated per request. Cancellation is worker termination, not a queued message
// that cannot run until this synchronous CPU-bound search returns.
self.onmessage=({data})=>{
 const {requestId,stateIdentity,level,state}=data??{};
 try{
 if(typeof requestId!=='string'||typeof stateIdentity!=='string'||!validSaved(state,'chess')||state.level!==level)throw Error('invalid-worker-request');
 self.postMessage({requestId,stateIdentity,level,phase:'searching'});
 const result=searchChess(state,level);
 self.postMessage({requestId,stateIdentity,level,result});
 }catch(error){self.postMessage({requestId,stateIdentity,level,error:String(error.message??error)});}
};
