// Original engine: legal chess, no remote service and no dependency.
// Rule reference: FIDE Handbook E012023. Casual variant auto-claims 3-fold/50 moves.
const side=p=>!p?0:p===p.toUpperCase()?1:-1;
const rc=i=>[Math.floor(i/8),i%8];
const at=(r,c)=>r>=0&&r<8&&c>=0&&c<8?r*8+c:-1;
const knight=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const diagonals=[[-1,-1],[-1,1],[1,-1],[1,1]],straight=[[-1,0],[1,0],[0,-1],[0,1]];
export function chessStart(){const s={board:[...'rnbqkbnrpppppppp',...Array(32).fill(''),...'PPPPPPPPRNBQKBNR'],turn:1,castle:'KQkq',ep:null,halfmove:0,fullmove:1,winner:null,repetitions:{}};s.repetitions[positionKey(s)]=1;return s;}
export function attacked(s,i,by){const [r,c]=rc(i);
 for(const dc of [-1,1]){const j=at(r+(by===1?1:-1),c+dc);if(j>=0&&s.board[j]===(by===1?'P':'p'))return true;}
 for(const [dr,dc]of knight){const j=at(r+dr,c+dc);if(j>=0&&s.board[j]===(by===1?'N':'n'))return true;}
 for(const [dr,dc]of [...diagonals,...straight]){for(let n=1;n<8;n++){const j=at(r+dr*n,c+dc*n);if(j<0)break;const p=s.board[j];if(!p)continue;if(side(p)===by){const k=p.toUpperCase();if(k==='Q'||(dr&&dc?k==='B':k==='R')||(n===1&&k==='K'))return true;}break;}}
 return false;
}
export function inCheck(s,who=s.turn){const i=s.board.indexOf(who===1?'K':'k');return i<0||attacked(s,i,-who);}
function pseudo(s,guard=()=>{}){const moves=[];const add=(from,to,extras={})=>{if(to<0||side(s.board[to])===s.turn||s.board[to]?.toUpperCase()==='K')return;if(s.board[from].toUpperCase()==='P'&&(to<8||to>=56)){for(const promotion of ['Q','R','B','N'])moves.push({from,to,promotion,...extras});}else moves.push({from,to,...extras});};
 for(let from=0;from<64;from++){guard();const p=s.board[from];if(side(p)!==s.turn)continue;const [r,c]=rc(from),k=p.toUpperCase();
  if(k==='P'){const d=s.turn===1?-1:1,to=at(r+d,c);if(to>=0&&!s.board[to]){add(from,to);if(r===(s.turn===1?6:1)&&!s.board[at(r+2*d,c)])add(from,at(r+2*d,c));}
   for(const dc of [-1,1]){const to=at(r+d,c+dc);if(to>=0&&(side(s.board[to])===-s.turn||(to===s.ep&&s.board[at(r,c+dc)]===(s.turn===1?'p':'P'))))add(from,to,to===s.ep?{enPassant:true}:{});}
  }else if(k==='N'||k==='K'){for(const [dr,dc]of k==='N'?knight:[...diagonals,...straight])add(from,at(r+dr,c+dc));
   if(k==='K'&&from===(s.turn===1?60:4)&&!inCheck(s)){const base=s.turn===1?56:0;
    for(const [right,rook,empties,through,target]of [[s.turn===1?'K':'k',7,[5,6],[5,6],6],[s.turn===1?'Q':'q',0,[1,2,3],[3,2],2]]){
     if(s.castle.includes(right)&&s.board[base+rook]===(s.turn===1?'R':'r')&&empties.every(i=>!s.board[base+i])&&through.every(i=>!attacked(s,base+i,-s.turn)))add(from,base+target,{castling:true});
    }
   }
  }else {const dirs=k==='B'?diagonals:k==='R'?straight:[...diagonals,...straight];for(const [dr,dc]of dirs)for(let n=1;n<8;n++){const to=at(r+n*dr,c+n*dc);if(to<0)break;add(from,to);if(s.board[to])break;}}
 }return moves;
}
function raw(s,m){const board=[...s.board],p=board[m.from],captured=board[m.to];board[m.from]='';board[m.to]=m.promotion?(s.turn===1?m.promotion:m.promotion.toLowerCase()):p;
 if(m.enPassant)board[m.to+(s.turn===1?8:-8)]='';
 if(m.castling){const rookFrom=m.to>m.from?m.from+3:m.from-4,rookTo=m.to>m.from?m.from+1:m.from-1;board[rookTo]=board[rookFrom];board[rookFrom]='';}
 let castle=s.castle;for(const [square,rights]of [[60,'KQ'],[4,'kq'],[56,'Q'],[63,'K'],[0,'q'],[7,'k']])if(m.from===square||m.to===square)for(const r of rights)castle=castle.replace(r,'');
 return {...s,board,turn:-s.turn,castle,ep:p.toUpperCase()==='P'&&Math.abs(m.to-m.from)===16?(m.to+m.from)/2:null,halfmove:p.toUpperCase()==='P'||captured||m.enPassant?0:s.halfmove+1,fullmove:s.fullmove+(s.turn===-1?1:0),winner:null};
}
export function legalChess(s,guard=()=>{}){return pseudo(s,guard).filter(m=>{guard();return !inCheck(raw(s,m),s.turn);});}
// Search-only immutable primitives; ordinary play/history/status remain unchanged.
export const chessSearchPrimitives=Object.freeze({raw,evaluate,insufficient});
export function positionKey(s){const ep=s.ep!==null&&legalChess(s).some(m=>m.enPassant)?s.ep:'-';return `${s.board.map(p=>p||'.').join('')}:${s.turn}:${s.castle}:${ep}`;}
function insufficient(s){const pieces=s.board.map((p,i)=>({p:p.toUpperCase(),i})).filter(x=>x.p&&x.p!=='K');if(!pieces.length)return true;if(pieces.length===1&&['N','B'].includes(pieces[0].p))return true;if(pieces.every(x=>x.p==='B')&&new Set(pieces.map(x=>(Math.floor(x.i/8)+x.i%8)%2)).size===1)return true;return false;}
export function chessStatus(s){if(!legalChess(s).length)return inCheck(s)?'Schachmatt':'Patt';if(insufficient(s))return 'Remis: zu wenig Material';if(s.halfmove>=100)return 'Remis: 50 Züge ohne Bauernzug oder Schlagzug';if((s.repetitions?.[positionKey(s)]||0)>=3)return 'Remis: dreifache Stellung';return inCheck(s)?'Schach':'Am Zug';}
export function chessMove(s,action){if(s.winner!==null&&s.winner!==undefined)throw new Error('Die Schachpartie ist beendet.');const promotion=action.promotion??'Q';const m=legalChess(s).find(m=>m.from===action.from&&m.to===action.to&&(!m.promotion||m.promotion===promotion));if(!m)throw new Error('Dieser Schachzug ist nicht erlaubt.');const t=raw(s,m);t.repetitions={...s.repetitions};const key=positionKey(t);t.repetitions[key]=(t.repetitions[key]||0)+1;const status=chessStatus(t);if(status==='Schachmatt')t.winner=s.turn;else if(status==='Patt'||status.startsWith('Remis'))t.winner='draw';return t;}
const values={P:100,N:320,B:335,R:500,Q:900,K:0};
function evaluate(s){let value=0;for(let i=0;i<64;i++){const p=s.board[i];if(!p)continue;const [r,c]=rc(i),k=p.toUpperCase();value+=side(p)*(values[k]+(k==='K'?0:Math.round(7-Math.abs(3.5-r)-Math.abs(3.5-c))));}return value*s.turn;}
function search(s,depth,alpha,beta,ply=0){const moves=legalChess(s);if(!moves.length)return inCheck(s)?-100000+ply:0;if(insufficient(s)||s.halfmove>=100)return 0;if(depth===0)return evaluate(s);let best=-Infinity;
 moves.sort((a,b)=>(values[s.board[b.to]?.toUpperCase()]||0)-(values[s.board[a.to]?.toUpperCase()]||0));
 for(const m of moves){const score=-search(raw(s,m),depth-1,-beta,-alpha,ply+1);best=Math.max(best,score);alpha=Math.max(alpha,score);if(alpha>=beta)break;}return best;
}
// Exactly two strength settings: one-ply material vs two-ply adversarial lookahead.
export function chooseChess(s,level=1){if(![1,2].includes(level))throw new Error('Use the asynchronous Chess worker for profiles 3–10.');if(s.winner!==null&&s.winner!==undefined)return null;let best=null,score=-Infinity;const depth=level===2?2:1;for(const m of legalChess(s)){const v=-search(raw(s,m),depth-1,-Infinity,Infinity,1);if(v>score){score=v;best=m;}}return best;}
