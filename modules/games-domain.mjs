// Own, dependency-free game logic. All actions are immutable and JSON serializable.
import { chessStart, chessMove } from './games-chess.mjs';
import { crosswordPuzzles, pickCrossword } from './crossword-puzzles.mjs';
export const KINDS=['sudoku','chess','checkers','ludo','memory','connect4','tictactoe','crossword','wordsearch','numbers'];
const copy=x=>structuredClone(x);
const fail=(message='Dieser Zug ist nicht möglich.')=>{throw new Error(message);};
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
function shuffle(a,rng){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function chessHumanSide(s){
 if(Object.hasOwn(s,'humanColor')&&!['white','black'].includes(s.humanColor))fail('Ungültige Menschenfarbe.');
 return s.humanColor==='black'?-1:1;
}
export function chessUndoIndex(s){const side=chessHumanSide(s);for(let i=s.history.length-1;i>=0;i--)if(s.history[i].winner===null&&s.history[i].turn===side)return i;return -1;}
export function newGame(kind,level=1,rng=Math.random,options={}){
 if(!KINDS.includes(kind)) fail('Unbekanntes Spiel.');
 const s={version:1,kind,level,turn:1,winner:null,history:[],moves:0};
 if(kind==='chess'){Object.assign(s,chessStart(),{level:integer(level,1,10)?level:1});if(chessHumanSide(options)===-1)s.humanColor='black';}
 if(kind==='tictactoe') s.board=Array(9).fill(0);
 if(kind==='connect4') s.board=Array(42).fill(0);
 if(kind==='checkers'){s.board=Array.from({length:64},(_,i)=>(Math.floor(i/8)+i%8)%2?(i<24?-1:i>=40?1:0):0);s.chain=null;s.quiet=0;}
 if(kind==='sudoku'){
  // A verified, uniquely solvable puzzle; level 2 uses a distinct verified puzzle.
  const puzzles=['530070000600195000098000060800060003400803001700020006060000280000419005000080079','000260701680070090190004500820100040004602900050003028009300074040050036703018000'];
  const solutions=['534678912672195348198342567859761423426853791713924856961537284287419635345286179','435269781682571493197834562826195347374682915951743628519326874248957136763418259'];
  const k=level===2?1:0,digits=[0,...shuffle([1,2,3,4,5,6,7,8,9],rng)];s.level=k+1;s.givens=[...puzzles[k]].map(n=>digits[Number(n)]);s.board=[...s.givens];s.solution=[...solutions[k]].map(n=>digits[Number(n)]);
 }
 if(kind==='memory'){s.level=level===2?2:1;const n=s.level===2?12:6;s.board=shuffle(Array.from({length:n*2},(_,i)=>i%n),rng);s.open=[];s.matches=[];}
 if(kind==='wordsearch'){
  const groups=[
   ['BLUME','SONNE','HAUS','BAUM','KATZE','TEE'],
   ['APFEL','LAMPE','BROT','HEMD','RADIO','UHR'],
   ['TISCH','GARTEN','BUCH','FISCH','TASSE','BUS'],
   ['GABEL','SCHUH','MILCH','BETT','HUND','ZUG']
  ];
  const words=groups[Math.floor(rng()*groups.length)];
  s.board=Array(36).fill('X');
  s.words=words.map((text,row)=>{
   const start=row*6+Math.min([0,1,0,2,0,2][row],6-text.length);
   const cells=Array.from({length:text.length},(_,i)=>start+i);
   cells.forEach((cell,i)=>s.board[cell]=text[i]);return {text,cells};
  });s.found=[];
 }
 if(kind==='crossword'){
  // Preserve the deterministic legacy factory contract; the actual UI opts into variety.
  Object.assign(s,options.crosswordVariety?pickCrossword(rng,options.previousCrossword):crosswordPuzzles()[0]);
  s.board=Array(25).fill('');s.solved=[];
 }
 if(kind==='numbers'){
  s.board=[1,2,3,4,5,6,7,8,0];let last=-1;
  for(let n=0;n<(level===2?70:16);n++){const z=s.board.indexOf(0),choices=neighbors(z,3).filter(i=>i!==last);const i=choices[Math.floor(rng()*choices.length)];[s.board[z],s.board[i]]=[s.board[i],s.board[z]];last=z;}
  if(s.board.every((v,i)=>v===(i+1)%9)) [s.board[7],s.board[8]]=[s.board[8],s.board[7]];
  s.level=level===2?2:1;
 }
 if(kind==='ludo'){s.turn=0;s.pieces=[[-1,-1,-1,-1],[-1,-1,-1,-1]];s.die=null;s.lastRoll=null;}
 return s;
}
export function undo(state){return state.history.length?copy({...state.history.at(-1),history:state.history.slice(0,-1)}):copy(state);}
export function play(state,action,rng=Math.random){
 if(state.winner!==null) fail('Das Spiel ist beendet. Bitte ein neues Spiel beginnen.');
 const s=copy(state);s.history=[];
 if(s.kind==='chess') Object.assign(s,chessMove(s,action));
 else if(['tictactoe','connect4'].includes(s.kind)){
  const width=s.kind==='tictactoe'?3:7,height=s.kind==='tictactoe'?3:6,need=s.kind==='tictactoe'?3:4;let i=action.index;
  if(s.kind==='connect4'){if(!integer(action.column,0,6))fail();i=-1;for(let row=height-1;row>=0;row--)if(!s.board[row*width+action.column]){i=row*width+action.column;break;}}
  if(!integer(i,0,s.board.length-1)||s.board[i])fail('Dieses Feld ist schon besetzt.');
  s.board[i]=s.turn;s.winner=lineWinner(s.board,width,height,need)||(!s.board.includes(0)?'draw':null);s.turn=s.turn===1?2:1;
 }
 else if(s.kind==='sudoku'){
  const {index:i,value:v}=action;if(!integer(i,0,80)||!integer(v,0,9)||s.givens[i])fail('Vorgegebene Zahlen bleiben stehen.');
  if(v&&s.board.some((n,j)=>j!==i&&n===v&&(Math.floor(j/9)===Math.floor(i/9)||j%9===i%9||(Math.floor(j/27)===Math.floor(i/27)&&Math.floor(j%9/3)===Math.floor(i%9/3)))))fail('Diese Zahl steht bereits in der Zeile, Spalte oder im Block.');
  s.board[i]=v;if(s.board.every((n,i)=>n===s.solution[i]))s.winner=1;
 }
 else if(s.kind==='memory'){
  const i=action.index;if(!integer(i,0,s.board.length-1)||s.matches.includes(i))fail('Diese Karte ist schon gefunden.');
  if(s.open.length===2)s.open=[];
  if(s.open.includes(i))fail('Bitte eine andere Karte wählen.');s.open.push(i);
  if(s.open.length===2&&s.board[s.open[0]]===s.board[s.open[1]]){s.matches.push(...s.open);s.open=[];}
  if(s.matches.length===s.board.length)s.winner=1;
 }
 else if(s.kind==='wordsearch'){
  const word=s.words.find(w=>(w.cells[0]===action.from&&w.cells.at(-1)===action.to)||(w.cells[0]===action.to&&w.cells.at(-1)===action.from));
  if(!word||s.found.includes(word.text))fail('Noch kein neues Suchwort. Anfang und Ende eines Wortes wählen.');s.found.push(word.text);if(s.found.length===s.words.length)s.winner=1;
 }
 else if(s.kind==='crossword'){
  const w=s.words[action.word];if(!w||typeof action.value!=='string')fail();
  const value=action.value.trim().toLocaleUpperCase('de-DE');if(value!==w.answer)fail('Das Wort passt noch nicht. Bitte noch einmal versuchen.');
  w.cells.forEach((cell,i)=>s.board[cell]=value[i]);if(!s.solved.includes(action.word))s.solved.push(action.word);if(s.solved.length===s.words.length)s.winner=1;
 }
 else if(s.kind==='numbers'){
  const i=action.index,z=s.board.indexOf(0);if(!neighbors(z,3).includes(i))fail('Nur eine Zahl direkt neben dem freien Feld kann rutschen.');
  [s.board[z],s.board[i]]=[s.board[i],s.board[z]];if(s.board.every((v,i)=>v===(i+1)%9))s.winner=1;
 }
 else if(s.kind==='checkers') Object.assign(s,checkersMove(s,action));
 else if(s.kind==='ludo'){
  if(s.die===null){const die=action.roll??(1+Math.floor(rng()*6));if(!integer(die,1,6))fail();s.die=die;s.lastRoll=die;if(!ludoMoves(s).length){s.die=null;if(die!==6)s.turn=1-s.turn;}}
  else {const p=action.piece;if(!ludoMoves(s).includes(p))fail('Diese Figur kann mit diesem Wurf nicht ziehen.');const die=s.die;const next=s.pieces[s.turn][p]<0?0:s.pieces[s.turn][p]+die;s.pieces[s.turn][p]=next;
   if(next<40){const target=(next+s.turn*20)%40;s.pieces[1-s.turn]=s.pieces[1-s.turn].map(v=>v>=0&&v<40&&(v+(1-s.turn)*20)%40===target?-1:v);}
   if(s.pieces[s.turn].every(v=>v>=40))s.winner=s.turn+1;if(die!==6)s.turn=1-s.turn;s.die=null;
  }
 }
 s.moves=state.moves+1;const {history,...snapshot}=state;s.history=[...history,copy(snapshot)];return s;
}
export function neighbors(i,width){return [i-width,i+width,i%width?i-1:-1,i%width<width-1?i+1:-1].filter(n=>n>=0&&n<width*width);}
export function lineWinner(board,width,height,need){for(let y=0;y<height;y++)for(let x=0;x<width;x++){const v=board[y*width+x];if(!v)continue;for(const [dx,dy]of [[1,0],[0,1],[1,1],[1,-1]]){if(x+dx*(need-1)<0||x+dx*(need-1)>=width||y+dy*(need-1)<0||y+dy*(need-1)>=height)continue;if(Array.from({length:need},(_,k)=>board[(y+dy*k)*width+x+dx*k]).every(n=>n===v))return v;}}return null;}
export function checkersMoves(s){
 let captures=[],steps=[];for(let from=0;from<64;from++){const p=s.board[from];if(Math.sign(p)!==s.turn||(s.chain!==null&&s.chain!==from))continue;
  const row=Math.floor(from/8),col=from%8;for(const dy of Math.abs(p)===2?[-1,1]:[s.turn===1?-1:1])for(const dx of [-1,1]){
   const y=row+dy,x=col+dx;if(y<0||y>7||x<0||x>7)continue;const i=y*8+x;
   if(!s.board[i]&&s.chain===null)steps.push({from,to:i});
   const y2=y+dy,x2=x+dx;if(Math.sign(s.board[i])===-s.turn&&y2>=0&&y2<8&&x2>=0&&x2<8&&!s.board[y2*8+x2])captures.push({from,to:y2*8+x2,capture:i});
  }
 }return captures.length?captures:steps;
}
function checkersMove(s,a){const m=checkersMoves(s).find(m=>m.from===a.from&&m.to===a.to);if(!m)fail('Bitte einen erlaubten Zug wählen. Schlagen ist Pflicht.');
 const p=s.board[m.from];s.board[m.from]=0;s.board[m.to]=p;if(m.capture!==undefined)s.board[m.capture]=0;
 const crowned=Math.abs(p)===1&&(s.turn===1?m.to<8:m.to>=56);if(crowned)s.board[m.to]=s.turn*2;
 s.quiet=m.capture!==undefined||Math.abs(p)===1?0:s.quiet+1;s.chain=m.capture!==undefined&&!crowned?m.to:null;
 if(s.chain!==null&&checkersMoves(s).some(m=>m.capture!==undefined))return s;
 s.chain=null;s.turn=-s.turn;if(!checkersMoves(s).length)s.winner=-s.turn;else if(s.quiet>=80)s.winner='draw';return s;
}
export function ludoMoves(s){if(!integer(s.die,1,6))return [];return s.pieces[s.turn].flatMap((v,i)=>{
 const to=v<0?(s.die===6?0:-2):v+s.die;if(to<0||to>43||s.pieces[s.turn].some((p,j)=>j!==i&&p===to))return [];
 if(to>=40&&s.pieces[s.turn].some((p,j)=>j!==i&&p>=40&&p>v&&p<=to))return [];return [i];});}
