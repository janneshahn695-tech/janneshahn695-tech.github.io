// Pure saved-state admission shared by loading and backup. No game/DOM dependencies.
// Domain history snapshots intentionally omit history; validate each snapshot once.
export function validSaved(s,kind){
 try{return !!validState(s,kind);}catch{return false;}
}
function validState(s,kind,history=true){
 if(!s||typeof s!=='object'||Array.isArray(s))return false;
 if(!s||s.version!==1||s.kind!==kind||!Number.isInteger(s.moves)||s.moves<0||![null,'draw',-1,0,1,2].includes(s.winner))return false;
 if(kind==='chess'&&Object.hasOwn(s,'humanColor')&&!['white','black'].includes(s.humanColor))return false;
 if(kind==='chess'&&history&&Array.isArray(s.history)&&s.history.some(x=>(x?.humanColor??'white')!==(s.humanColor??'white')))return false;
 if(history&&(!Array.isArray(s.history)||s.history.length>200||!s.history.every(x=>validState(x,kind,false))))return false;
 // Keep every formerly admitted mixed 1/2 history; new profiles are immutable per party.
 if(kind==='chess'&&history&&(s.level>2||s.history.some(x=>x.level>2))&&s.history.some(x=>x.level!==s.level))return false;
 if(!(kind==='chess'?Number.isInteger(s.level)&&s.level>=1&&s.level<=10:[1,2].includes(s.level))||!Number.isInteger(s.turn))return false;
 if(kind==='ludo')return (s.lastRoll===null||(Number.isInteger(s.lastRoll)&&s.lastRoll>=1&&s.lastRoll<=6))&&[0,1].includes(s.turn)&&Array.isArray(s.pieces)&&s.pieces.length===2&&s.pieces.every(a=>Array.isArray(a)&&a.length===4&&a.every(n=>Number.isInteger(n)&&n>=-1&&n<=43))&&(s.die===null||(Number.isInteger(s.die)&&s.die>=1&&s.die<=6));
 if(!Array.isArray(s.board))return false;
 const n={sudoku:81,chess:64,checkers:64,tictactoe:9,connect4:42,wordsearch:36,crossword:25,numbers:9};
 if(kind==='memory')return [12,24].includes(s.board.length)&&s.board.every(n=>Number.isInteger(n)&&n>=0&&n<s.board.length/2)&&Array.from({length:s.board.length/2},(_,n)=>s.board.filter(v=>v===n).length===2).every(Boolean)&&Array.isArray(s.open)&&s.open.length<=2&&Array.isArray(s.matches)&&s.matches.length%2===0&&new Set([...s.open,...s.matches]).size===s.open.length+s.matches.length&&[...s.open,...s.matches].every(n=>Number.isInteger(n)&&n>=0&&n<s.board.length);
 if(s.board.length!==n[kind])return false;
 if(kind==='chess')return s.board.every(p=>typeof p==='string'&&/^([KQRBNPkqrbnp])?$/.test(p))&&s.board.filter(p=>p==='K').length===1&&s.board.filter(p=>p==='k').length===1&&[1,-1].includes(s.turn)&&typeof s.castle==='string'&&/^K?Q?k?q?$/.test(s.castle)&&(s.ep===null||(Number.isInteger(s.ep)&&s.ep>=0&&s.ep<64))&&s.repetitions&&typeof s.repetitions==='object'&&!Array.isArray(s.repetitions)&&Object.values(s.repetitions).every(n=>Number.isInteger(n)&&n>0)&&Number.isInteger(s.halfmove)&&s.halfmove>=0&&Number.isInteger(s.fullmove)&&s.fullmove>0;
 if(kind==='sudoku')return s.board.every(n=>Number.isInteger(n)&&n>=0&&n<=9)&&Array.isArray(s.givens)&&s.givens.length===81&&s.givens.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=9&&(!n||s.board[i]===n))&&Array.isArray(s.solution)&&s.solution.length===81&&s.solution.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=9&&(!s.givens[i]||s.givens[i]===n));
 if(kind==='numbers')return new Set(s.board).size===9&&s.board.every(n=>Number.isInteger(n)&&n>=0&&n<=8);
 if(kind==='checkers')return [1,-1].includes(s.turn)&&s.board.every((v,i)=>[-2,-1,0,1,2].includes(v)&&(!v||(Math.floor(i/8)+i%8)%2===1))&&(s.chain===null||(Number.isInteger(s.chain)&&s.chain>=0&&s.chain<64&&Math.sign(s.board[s.chain])===s.turn))&&Number.isInteger(s.quiet)&&s.quiet>=0;
 if(kind==='wordsearch')return s.board.every(v=>typeof v==='string'&&v.length===1)&&Array.isArray(s.words)&&s.words.length===6&&s.words.every(w=>w&&typeof w==='object'&&!Array.isArray(w)&&typeof w.text==='string'&&Array.isArray(w.cells)&&w.cells.every(c=>Number.isInteger(c)&&c>=0&&c<36))&&Array.isArray(s.found);
 if(kind==='crossword')return s.board.every(v=>typeof v==='string'&&v.length<=1)&&Array.isArray(s.words)&&s.words.length===3&&s.words.every(w=>w&&typeof w==='object'&&!Array.isArray(w)&&typeof w.answer==='string'&&typeof w.clue==='string'&&Array.isArray(w.cells)&&w.cells.every(c=>Number.isInteger(c)&&c>=0&&c<25))&&Array.isArray(s.solved);
 return s.board.every(v=>Number.isInteger(v)&&(kind==='checkers'?[-2,-1,0,1,2].includes(v):kind==='numbers'?v>=0&&v<=8:[0,1,2].includes(v)));
}
