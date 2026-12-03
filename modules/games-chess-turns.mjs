import {play,chessHumanSide} from './games-domain.mjs';
import {legalChess} from './games-chess.mjs';
import {validSaved} from './games-validation.mjs';
import {createChessWorkerClient} from './games-chess-client.mjs';
const identity=s=>JSON.stringify(s);
const bounded=s=>({...s,history:s.history.slice(-200)});
// Adapter only: no Store, DOM, busy lock, storage key, or UI metadata here.
// publish MUST set the session state + dirty flag synchronously before rendering.
// ensureSaved MUST return true only after existing CAS + durable readback succeeds
// for exactly this state. Already-clean loaded states may return true read-only.
export function createChessTurnController({getState,publish,ensureSaved,isLive=()=>true,engine=createChessWorkerClient()}){
 let generation=0,busy=false;
 function cancel(){generation++;engine.cancel();}
 const valid=s=>{if(!validSaved(s,'chess'))throw Error('invalid-chess-state');};
 async function run(initial,action){
 if(busy)return {status:'busy'};valid(initial);if(getState()!==initial)return {status:'stale'};
 const token=++generation;busy=true;
 const current=s=>token===generation&&isLive()&&getState()===s;
 try{
 let next=initial;
 if(action){if(initial.winner!==null||initial.turn!==chessHumanSide(initial))throw Error('not-human-turn');next=bounded(play(initial,action));valid(next);publish(next);}
 // Preserve the human half-turn even if navigation/cancellation happens while saving.
 if(!await ensureSaved(next))return {status:'save-failed',state:next};
 if(!current(next))return {status:'stale',state:next};
 if(next.winner!==null||next.turn===chessHumanSide(next))return {status:'complete',state:next};
 const stateIdentity=identity(next),result=await engine.request(next,stateIdentity);
 if(!current(next)||identity(getState())!==stateIdentity)return {status:'stale',state:next};
 if(!result.move)return {status:'no-legal-move',state:next,result};
 const legal=legalChess(next).find(m=>m.from===result.move.from&&m.to===result.move.to&&m.promotion===result.move.promotion);
 if(!legal)throw Error('illegal-chess-result');
 const computer=bounded(play(next,legal));valid(computer);publish(computer);
 const saved=await ensureSaved(computer);
 return {status:saved?'complete':'save-failed',state:computer,result};
 }catch(error){return {status:error.name==='AbortError'?'cancelled':'engine-failed',state:getState(),error};}
 finally{busy=false;}
 }
 return {humanMove:(state,action)=>run(state,action),continueComputer:state=>run(state),cancel,dispose(){cancel();engine.dispose();},get busy(){return busy;}};
}
