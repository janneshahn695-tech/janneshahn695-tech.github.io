import {legalChess} from './games-chess.mjs';
import {chessProfile,CHESS_PROFILE_VERSION} from './games-chess-search.mjs';
import {validSaved} from './games-validation.mjs';
const abort=()=>Object.assign(Error('chess-cancelled'),{name:'AbortError'});
const equalMove=(a,b)=>a?.from===b?.from&&a?.to===b?.to&&a?.promotion===b?.promotion;
export function createChessWorkerClient({workerFactory=url=>new Worker(url,{type:'module'}),setTimer=setTimeout,clearTimer=clearTimeout}={}){
 let generation=0,pending=null,disposed=false;
 function cancel(){generation++;if(pending){const p=pending;pending=null;p.worker.terminate();clearTimer(p.timer);p.reject(abort());}}
 function request(state,stateIdentity){
 if(disposed)return Promise.reject(Error('chess-client-disposed'));
 cancel();if(!validSaved(state,'chess')||typeof stateIdentity!=='string')return Promise.reject(Error('invalid-chess-state'));
 const snapshot=structuredClone(state),profile=chessProfile(state.level),token=generation,requestId=`chess-${token}`;
 return new Promise((resolve,reject)=>{
 let worker;try{worker=workerFactory(new URL('./games-chess-worker.mjs',import.meta.url));}catch(e){reject(e);return;}
 const finish=(error,result)=>{if(pending?.token!==token)return;const p=pending;pending=null;worker.terminate();clearTimer(p.timer);error?reject(error):resolve(result);};
 // Includes startup grace; this is enforced termination, not an ornamental timeout.
 const timer=setTimer(()=>finish(Error('chess-worker-deadline')),profile.maxMs+1000);
 pending={token,worker,reject,timer};
 worker.onerror=()=>finish(Error('chess-worker-failed'));
 worker.onmessageerror=()=>finish(Error('chess-worker-message-failed'));
 worker.onmessage=({data})=>{
 if(token!==generation||pending?.token!==token)return;
 if(data?.requestId!==requestId||data?.stateIdentity!==stateIdentity||data?.level!==snapshot.level)return;
 if(data.phase==='searching')return;
 if(data.error)return finish(Error(data.error));
 const r=data.result;
 if(!r||r.level!==snapshot.level||r.profileVersion!==CHESS_PROFILE_VERSION||!Number.isInteger(r.nodes)||r.nodes<0||r.nodes>profile.maxNodes||!Number.isInteger(r.completedDepth)||r.completedDepth<0||r.completedDepth>profile.maxDepth)return finish(Error('invalid-chess-result'));
 if(r.move&&!legalChess(snapshot).some(m=>equalMove(m,r.move)))return finish(Error('illegal-chess-result'));
 if(snapshot.level<=2&&r.move&&r.completedDepth!==snapshot.level)return finish(Error('incomplete-legacy-result'));
 finish(null,{...r,requestId,stateIdentity});
 };
 try{worker.postMessage({requestId,stateIdentity,level:snapshot.level,state:snapshot});}catch(error){finish(error);}
 });
 }
 return {request,cancel,dispose(){cancel();disposed=true;}};
}
