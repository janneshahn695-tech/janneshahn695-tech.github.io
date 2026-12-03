// Profile meanings are pinned by saved numeric level. No Elo or strength guarantee.
import {legalChess,inCheck,positionKey,chessSearchPrimitives} from './games-chess.mjs';
const {raw,evaluate,insufficient}=chessSearchPrimitives;
const values={P:100,N:320,B:335,R:500,Q:900,K:0};
export const CHESS_PROFILE_VERSION='chess-search-20261108-v1';
export const CHESS_PROFILES=Object.freeze([
 [1,'Leicht',1,0,50000,2000],[2,'Mittel',2,0,50000,2000],
 [3,'Etwas kniffliger',3,0,900,180],[4,'Knifflig',3,2,2200,280],
 [5,'Anspruchsvoll',4,0,5000,430],[6,'Noch anspruchsvoller',4,2,11000,650],
 [7,'Schwierig',5,2,23000,950],[8,'Sehr schwierig',5,4,47000,1400],
 [9,'Besonders schwierig',6,4,95000,2100],[10,'Am schwierigsten',7,6,190000,3000]
].map(([level,label,maxDepth,qDepth,maxNodes,maxMs])=>Object.freeze({level,label,maxDepth,qDepth,maxNodes,maxMs})));
export function chessProfile(level){if(!Number.isInteger(level)||level<1||level>10)throw Error('invalid-profile');return CHESS_PROFILES[level-1];}
const same=(a,b)=>a?.from===b?.from&&a?.to===b?.to&&a?.promotion===b?.promotion;
const capture=(s,m)=>m.enPassant||!!s.board[m.to]||!!m.promotion;
const ordered=(s,moves,principal)=>moves.sort((a,b)=>(same(b,principal)?1e6:0)+(values[s.board[b.to]?.toUpperCase()]||0)+(b.promotion?values[b.promotion]:0)-(same(a,principal)?1e6:0)-(values[s.board[a.to]?.toUpperCase()]||0)-(a.promotion?values[a.promotion]:0));
export function searchChess(state,level=state.level??1,options={}){
 const profile=chessProfile(level),now=options.now??(()=>performance.now()),start=now(),deadline=start+profile.maxMs;
 let nodes=0,qNodes=0,completedDepth=0,completedNodes=0,move=null,score=null,reason='depth',fallback=false;
 const iterations=[];
 const stop=kind=>{throw Object.assign(Error(kind),{searchStop:kind});};
 const guard=()=>{if(options.cancelled?.())stop('cancelled');if(now()>=deadline)stop('time');};
 const enter=()=>{guard();if(nodes>=profile.maxNodes)stop('nodes');nodes++;};
 const result=()=>({move,score,nodes,qNodes,completedNodes,completedDepth,reason,fallback,elapsedMs:now()-start,iterations,profileVersion:CHESS_PROFILE_VERSION,level});
 if(state.winner!==null&&state.winner!==undefined){reason='terminal';return result();}
 // One finite root legality pass defines the only permitted first-iteration fallback.
 // A worker supervisor can terminate even during root generation/import startup.
 const roots=legalChess(state);if(!roots.length){reason='no-legal';return result();}
 if(level>=3&&(insufficient(state)||state.halfmove>=100||(state.repetitions?.[positionKey(state)]||0)>=3)){reason='terminal';return result();}
 move=roots[0];
 function legacy(s,depth,alpha,beta,ply){enter();const moves=legalChess(s,guard);if(!moves.length)return inCheck(s)?-100000+ply:0;if(insufficient(s)||s.halfmove>=100)return 0;if(depth===0)return evaluate(s);let best=-Infinity;
 moves.sort((a,b)=>(values[s.board[b.to]?.toUpperCase()]||0)-(values[s.board[a.to]?.toUpperCase()]||0));
 for(const m of moves){const v=-legacy(raw(s,m),depth-1,-beta,-alpha,ply+1);best=Math.max(best,v);alpha=Math.max(alpha,v);if(alpha>=beta)break;}return best;}
 if(level<=2){
 // Same traversal, evaluation, tie order and missing path-repetition behavior as old chooseChess.
 // Incomplete legacy work is an error: never silently substitute a different decision.
 let best=-Infinity;try{guard();for(const m of roots){const v=-legacy(raw(state,m),level-1,-Infinity,Infinity,1);if(v>best){best=v;move=m;}}}catch(e){if(e.searchStop)throw Error(`legacy-search-${e.searchStop}`);throw e;}
 score=best;completedDepth=level;completedNodes=nodes;iterations.push({depth:level,nodes,score,move});return result();
 }
 // Counts include internal positions and quiescence positions, not raw legality probes.
 // Repetition tracks each actual search path, with the same EP-aware key as real play.
 const repetitions=new Map(Object.entries(state.repetitions??{}));
 function visit(s,m,depth,alpha,beta,ply,qLeft){guard();const child=raw(s,m),key=positionKey(child),n=repetitions.get(key)||0;repetitions.set(key,n+1);try{return -negamax(child,depth,-beta,-alpha,ply,qLeft,key);}finally{if(n)repetitions.set(key,n);else repetitions.delete(key);}}
 function negamax(s,depth,alpha,beta,ply,qLeft,key){
 enter();if(depth<=0)qNodes++;
 const moves=legalChess(s,guard),checked=inCheck(s);
 if(!moves.length)return checked?-100000+ply:0;
 if(insufficient(s)||s.halfmove>=100||(repetitions.get(key)||0)>=3)return 0;
 if(depth<=0){
 const stand=evaluate(s);if(qLeft<=0)return stand;
 // Checked nodes search all evasions; never stand-pat while in check.
 if(!checked){if(stand>=beta)return stand;alpha=Math.max(alpha,stand);}
 const tactical=checked?moves:moves.filter(m=>capture(s,m));if(!tactical.length)return stand;
 let best=checked?-Infinity:stand;
 for(const m of ordered(s,tactical)){const v=visit(s,m,0,alpha,beta,ply+1,qLeft-1);best=Math.max(best,v);alpha=Math.max(alpha,v);if(alpha>=beta)break;}return best;
 }
 let best=-Infinity;for(const m of ordered(s,moves)){const v=visit(s,m,depth-1,alpha,beta,ply+1,profile.qDepth);best=Math.max(best,v);alpha=Math.max(alpha,v);if(alpha>=beta)break;}return best;
 }
 try{guard();for(let depth=1;depth<=profile.maxDepth;depth++){
 let best=-Infinity,bestMove=null,alpha=-Infinity;const before=nodes;
 for(const m of ordered(state,[...roots],move)){const v=visit(state,m,depth-1,alpha,Infinity,1,profile.qDepth);if(v>best){best=v;bestMove=m;}alpha=Math.max(alpha,v);}
 // Publish only complete iterations. Partial deeper results never replace a completed choice.
 move=bestMove;score=best;completedDepth=depth;completedNodes=nodes;iterations.push({depth,nodes:nodes-before,cumulativeNodes:nodes,score,move});
 }}catch(e){if(e.searchStop==='cancelled')throw e;if(!e.searchStop)throw e;reason=e.searchStop;}
 fallback=completedDepth===0;return result();
}
