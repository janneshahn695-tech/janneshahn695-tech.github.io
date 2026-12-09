import {KINDS,newGame,play,undo,checkersMoves,ludoMoves,chessHumanSide,chessUndoIndex} from './games-domain.mjs';
import {validSaved} from './games-validation.mjs';
import {legalChess,chessStatus} from './games-chess.mjs';
import {CHESS_PROFILES} from './games-chess-search.mjs';
import {createChessTurnController} from './games-chess-turns.mjs';
import {setSessionFailure} from './session-warnings.mjs';
import {abandonSavedGame} from './games-saved-state.mjs';
const gameSessions=new WeakMap();
const sudokuNumberConflict='Diese Zahl steht schon in dieser Zeile, Spalte oder im 3 × 3-Block. Wähle eine andere Zahl.';
export const GAME_INFO={
 sudoku:{name:'Sudoku',symbol:'▦',mode:'Allein · ohne Zeitdruck',rules:['Fülle die freien Felder mit den Zahlen 1 bis 9. Vorgegebene Zahlen bleiben stehen.','Jede Zahl darf in jeder Zeile, jeder Spalte und jedem 3 × 3-Block nur einmal stehen.','Tippe zuerst auf ein freies Feld, dann auf eine Zahl. „Löschen“ leert das gewählte Feld.'],example:['1','2','3','','4','','','',''],caption:'Beispiel: In einer Zeile mit 1, 2 und 3 darf keine dieser Zahlen ein zweites Mal stehen.'},
 chess:{name:'Schach',symbol:'♞',mode:'Gegen den Computer · Weiß beginnt',rules:['Tippe auf deine eigene Figur, dann auf ihr Zielfeld. Erlaubte Ziele werden markiert. Weiß beginnt.','Bauern gehen vorwärts und schlagen schräg; Türme gerade, Läufer schräg, Damen beides. Springer ziehen zwei Felder und eines quer. Der König geht ein Feld.','Schach muss abgewehrt werden. Schachmatt gewinnt, Patt ist unentschieden. Rochade und en passant sind möglich; am Ende wird ein Bauer in die gewählte Figur umgewandelt.','Hier werden dreifache Stellung und 50 Züge ohne Bauern- oder Schlagzug automatisch als Remis gewertet. Keine Uhr. Vor einer neuen Partie wählst du eine von zehn Stufen und deine Farbe.'],example:['','','♚','','♔','','','',''],caption:'Könige dürfen niemals direkt nebeneinander stehen. Ein bedrohtes Königsfeld ist kein erlaubtes Ziel.'},
 checkers:{name:'Dame',symbol:'●',mode:'Zwei Personen am selben Gerät',rules:['Wir spielen die englische 8 × 8-Variante. Weiß beginnt unten und zieht schräg ein Feld vorwärts auf ein freies dunkles Feld.','Schlagen ist Pflicht: Springe über eine gegnerische Figur auf das freie Feld dahinter. Mehrfachsprünge mit derselben Figur sind Pflicht. Einfache Steine schlagen nur vorwärts.','Auf der letzten Reihe wird dein Stein zur Dame (D). Eine Dame zieht und schlägt auch rückwärts, aber nicht beliebig weit. Das Krönen beendet den Zug.','Wer keine Figur mehr bewegen kann, verliert. Nach 80 Halbzügen nur mit Damen ohne Schlag wird hier automatisch Remis gewertet.'],example:['','','○','','●','','●','',''],caption:'Beispiel: Ein Stein springt schräg über einen gegnerischen Stein auf ein freies Feld.'},
 ludo:{name:'Mensch ärgere dich nicht',symbol:'⚄',mode:'Zwei Personen · vereinfachte, offene Hausregeln',rules:['Jede Person hat vier Figuren. Erst mit einer 6 darf eine Figur aus dem Haus auf ihr Startfeld. Bei einer 6 bist du danach noch einmal dran.','Tippe auf „Würfeln“, dann auf eine erlaubte Figur. Blau startet bei Feld 1, Orange bei Feld 21. Beide laufen vorwärts über dieselbe Strecke mit 40 Feldern.','Landest du genau auf einer gegnerischen Figur, muss sie zurück ins Haus. Eigene Figuren dürfen nicht auf demselben Feld stehen. Überspringen ist auf der Strecke erlaubt.','Nach einer Runde geht es in deine vier Zielfelder. Dort darfst du eigene Figuren nicht überspringen. Die gewürfelte Zahl muss genau passen. Alle vier Figuren im Ziel gewinnen.','Hausregel dieser Zweipersonen-Version: nur ein Startwurf, keine Pflicht zum Heraussetzen und keine Pflicht zum Freimachen des Startfeldes. Es gibt keine sicheren Felder.'],example:['1','2','3','6','5','4','7','8','Ziel'],caption:'Beispiel: Eine 3 bewegt eine Figur von Feld 1 nach Feld 4. Die eigene Zielspur folgt nach einer ganzen Runde.'},
 memory:{name:'Memory',symbol:'▣',mode:'Allein · 6 oder 12 Paare',rules:['Tippe zwei verschiedene verdeckte Karten an. Zwei gleiche Bilder bilden ein Paar und bleiben offen.','Verschiedene Karten bleiben sichtbar, bis du die nächste Karte wählst. Es gibt keinen Zeitdruck.','Finde alle Paare. „Zug zurück“ nimmt die letzte Kartenwahl zurück.'],example:['☀','?','☀','?','?','?','','',''],caption:'Beispiel: Zwei Sonnen sind ein Paar. Merke dir die Positionen.'},
 connect4:{name:'Vier gewinnt',symbol:'◉',mode:'Zwei Personen am selben Gerät',rules:['Kreis beginnt, dann spielt Dreieck. Tippt abwechselnd auf „In Spalte …“. Der Stein fällt auf das unterste freie Feld.','Vier eigene Steine nebeneinander, übereinander oder schräg gewinnen. Ein volles Brett ohne Viererreihe ist unentschieden.'],example:['','●','','','●','','','●',''],caption:'Beispiel: Drei Steine übereinander brauchen noch einen vierten Stein in derselben Spalte.'},
 tictactoe:{name:'Tic-Tac-Toe',symbol:'×',mode:'Zwei Personen am selben Gerät',rules:['Kreuz beginnt. Tippt abwechselnd auf ein freies Feld.','Drei eigene Zeichen in einer Zeile, einer Spalte oder schräg gewinnen. Ist alles voll, ohne dass jemand gewinnt, ist es unentschieden.'],example:['×','×','×','○','','○','','',''],caption:'Beispiel: Drei Kreuze in der oberen Zeile gewinnen.'},
 crossword:{name:'Kreuzworträtsel',symbol:'✎',mode:'Allein · 12 kleine Rätsel mit je 3 Wörtern',rules:['Jedes neue Spiel wählt eines von 12 Rätseln. Das gerade gespielte Rätsel kommt nicht sofort wieder. Gespeicherte Rätsel bleiben unverändert.','Lies einen Hinweis und schreibe das passende Wort in das große Eingabefeld. Groß- und Kleinschreibung sind egal.','Tippe „Wort prüfen“. Ein richtiges Wort wird in das Gitter eingetragen. Kreuzende Wörter teilen sich einen Buchstaben.','Alle drei Wörter lösen das Rätsel. Es gibt keine Zeitbegrenzung.'],example:['S','O','N','','','A','','','S'],caption:'Beispiel: Wörter kreuzen sich. Der gemeinsame Buchstabe gilt für beide Wörter.'},
 wordsearch:{name:'Wortsuche',symbol:'⌕',mode:'Allein · sechs Wörter',rules:['Suche die angezeigten Wörter im Buchstabenfeld. Wörter stehen hier waagerecht von links nach rechts. Jedes neue Spiel wählt zufällig eine von vier festen Wortgruppen. Eine Wortgruppe kann sich wiederholen.','Tippe auf den ersten und dann auf den letzten Buchstaben. Du kannst auch das Ende zuerst wählen.','Ein gefundenes Wort wird markiert und in der Liste abgehakt. Finde alle sechs Wörter.'],example:['T','E','E','X','X','X','X','X','X'],caption:'Beispiel: Tippe auf T und auf das letzte E, um TEE zu markieren.'},
 numbers:{name:'Zahlen schieben',symbol:'123',mode:'Allein · 3 × 3-Zahlenrätsel',rules:['Bringe die Zahlen in die Reihenfolge 1 bis 8. Das freie Feld gehört unten rechts hin.','Tippe auf eine Zahl direkt neben dem freien Feld. Die Zahl rutscht in die Lücke. Nicht schräg bewegen.','Jedes neue Rätsel entsteht durch erlaubte Züge und ist lösbar. 16 oder 70 Mischzüge sind auswählbar; das garantiert keine bestimmte Schwierigkeit.'],example:['1','2','3','4','5','6','7','','8'],caption:'Beispiel: Tippe auf 8. Sie rutscht nach links und das Rätsel ist gelöst.'}
};
const pieces={K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const pieceNames={K:'König',Q:'Dame',R:'Turm',B:'Läufer',N:'Springer',P:'Bauer'};
const memory=['Sonne','Blume','Baum','Haus','Herz','Stern','Mond','Apfel','Fisch','Tasse','Buch','Schirm'];
const pictures=['☀','✿','♣','⌂','♥','★','☾','🍎','🐟','☕','📖','☂'];
const size={sudoku:9,chess:8,checkers:8,tictactoe:3,connect4:7,wordsearch:6,crossword:5,numbers:3};
export function savedGameSummary(kind,state){
 if(!state||state.winner!==null)return '';
 const moves=Number.isInteger(state.moves)?state.moves:0,moveText=`${moves} ${moves===1?'Zug':'Züge'}`;
 if(kind==='chess')return `Du spielst ${chessHumanSide(state)===-1?'Schwarz':'Weiß'} · Stufe ${state.level} · ${state.turn===chessHumanSide(state)?'Du bist am Zug':'Der Computer ist am Zug'}.`;
 if(kind==='checkers')return `${moveText} · ${state.turn===1?'Weiß':'Schwarz'} ist am Zug.${state.chain!==null?' Dieselbe Figur muss weiterspringen.':''}`;
 if(kind==='ludo')return `${moveText} · Person ${state.turn+1} (${state.turn===0?'Blau':'Orange'}) ist dran.${state.die===null?' Bitte würfeln.':` Gewürfelt: ${state.die}.`}`;
 if(kind==='memory')return `${state.matches.length/2} von ${state.board.length/2} Paaren gefunden.`;
 if(kind==='connect4')return `${moveText} · ${state.turn===1?'Kreis':'Dreieck'} ist am Zug.`;
 if(kind==='tictactoe')return `${moveText} · ${state.turn===1?'Kreuz':'Kreis'} ist am Zug.`;
 if(kind==='sudoku')return `${state.board.filter(Boolean).length} von 81 Feldern gefüllt.`;
 if(kind==='crossword')return `${state.solved.length} von ${state.words.length} Wörtern gelöst.`;
 if(kind==='wordsearch')return `${state.found.length} von ${state.words.length} Wörtern gefunden.`;
 if(kind==='numbers')return `${moveText} · Bringe 1 bis 8 in die richtige Reihenfolge.`;
 return moveText;
}
export async function mount(root,ctx){
 const doc=root.ownerDocument;
 let session=gameSessions.get(ctx.store);if(!session){session={states:{},loads:{},dirty:new Set(),failures:new Set(),busy:false,refresh:()=>{}};gameSessions.set(ctx.store,session);}
 const {states,loads,dirty}=session;let kind=null,screen='menu',selected=null,notice=session.failures.size?'Dein letzter Spielstand ist nicht gespeichert. Bitte Speichern erneut versuchen.':'',unsaved=dirty.size>0,confirming=null,reloadConfirm=null,abandoning=null,disposed=false,pendingPromotion=null,resultDialog=null,dismissedResult=null;
 const el=(tag,text='',cls='')=>{const e=doc.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;};
 const add=(parent,...children)=>{parent.append(...children);return parent;};
 const hosted=typeof ctx.setBack==='function',live=()=>!disposed&&root.isConnected!==false;
 let chessDraft={level:1,humanColor:'white'};
 let memoryLevel=1;
 const simpleGame=k=>['connect4','tictactoe','numbers'].includes(k);
 const nextGame=k=>['sudoku','checkers','ludo','crossword','wordsearch'].includes(k);
 const reducedGame=k=>simpleGame(k)||nextGame(k);
 let memoryRevealEntry=false,crosswordRevealEntry=false;
 let nextLevel=1,nextFeedback='',checkersRevealTurn=false,puzzleRevealResult=null;
 let simpleLevel=1,simpleFeedback='',connect4RevealTurn=false,simpleRevealResult=null;
 // Unsubmitted crossword text belongs only to this mounted UI, never the saved schema.
 let crosswordDrafts=[];
 let rulesOrigin='intro',backIdentity=null,releaseBack=null;
 const button=(text,fn,cls='secondary',readonly=false)=>{const b=el('button',text,`button ${cls}`);b.type='button';b.setAttribute('data-g-focus',`control-${text}`);if(hosted&&readonly)b.setAttribute('data-games-readonly','');b.addEventListener('click',event=>{if(!live()||(session.busy&&!(hosted&&readonly)))return;return fn(event);});return b;};
 const announce=text=>{notice=text;if(live())ctx.announce?.(text);};
 const key=k=>`games.v1.${k}`;
 if(!doc.head.querySelector('[data-games-css]')){const link=el('link');link.rel='stylesheet';link.href=new URL('./games.css',import.meta.url).href;link.setAttribute('data-games-css','');doc.head.append(link);}
 root.className+=' games';
 const readable=k=>loads[k]?.status==='loaded'||loads[k]?.status==='absent';
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 async function loadStored(k){
  const generation=(loads[k]?.generation||0)+1;loads[k]={...loads[k],generation,status:'loading'};
  try{const saved=await ctx.store.get(key(k),null);if(!live()||loads[k].generation!==generation)return;
   if(saved!==null&&!validSaved(saved,k)){loads[k].status='invalid';announce(`Der gespeicherte Spielstand für ${GAME_INFO[k].name} ist nicht lesbar. Er bleibt unverändert.`);return;}
   states[k]=saved;loads[k]={generation,status:saved===null?'absent':'loaded',value:structuredClone(saved)};
  }catch(error){if(!live()||loads[k].generation!==generation)return;loads[k].status='failed';ctx.reportError?.(error,'games.load');}
 }
 for(const k of KINDS){if(!dirty.has(k))await loadStored(k);if(!live())return ()=>{disposed=true;};}
 function persistenceFeedback(){setSessionFailure(ctx.store,'games',session.failures.size?{route:'spiele',label:'Spiele öffnen · Speichern erneut versuchen',text:'Spiele: Nicht alle Züge sind gespeichert. Sie bleiben während dieser Sitzung erhalten. Bitte erneut speichern oder offene Züge ausdrücklich behandeln, bevor du die App schließt.'}:null);}
 session.refresh=()=>{if(live()){unsaved=dirty.size>0;notice=session.failures.size?'Dein letzter Spielstand ist nicht gespeichert. Bitte Speichern erneut versuchen.':'';render();}};
 async function retryLoad(k=kind,discard=false){
  if(session.busy||disposed)return;if(dirty.has(k)&&!discard){reloadConfirm=k;render();return;}
  session.busy=true;loads[k].status='loading';render();try{await loadStored(k);if(readable(k)){dirty.delete(k);session.failures.delete(k);persistenceFeedback();unsaved=dirty.size>0;reloadConfirm=null;screen='intro';selected=null;confirming=null;announce('Dein Spielstand wurde geladen. Du kannst weiterspielen.');}}finally{session.busy=false;render();}
 }
 const current=()=>states[kind];
 // Semantic intent belongs to this mount, not to a replaceable/disabled DOM node.
 let focusClaim=null,focusContext='',focusSession=0,focusOperation=0,rendering=false,focusSuppressed=false,ignoreActive=false;
 const nodes=()=>root.all?root.all():[...root.querySelectorAll('*')];
 const inside=node=>root.contains?root.contains(node):nodes().includes(node);
 const context=()=>`${kind}/${screen}/${focusSession}/${!!confirming}`;
 const token=node=>node?.getAttribute?.('data-g-focus');
 const claim=target=>{focusClaim={target,context:context(),operation:focusOperation};focusSuppressed=false;};
 const relinquish=()=>{focusClaim=null;focusSuppressed=true;};
 const onFocus=event=>{if(rendering||disposed)return;const target=event.target;if(inside(target)&&token(target))claim(token(target));else relinquish();};
 const onPointer=()=>{if(!rendering)relinquish();};
 const onKey=event=>{if(event.key==='Tab')relinquish();};
 const onVisibility=()=>{if(doc.visibilityState==='hidden')relinquish();};
 const win=doc.defaultView;
 const onWindowBlur=event=>{if(event.target===win)relinquish();};
 const listeners=[[doc,'focusin',onFocus],[doc,'pointerdown',onPointer],[doc,'keydown',onKey],[doc,'visibilitychange',onVisibility],[win,'blur',onWindowBlur],[win,'pagehide',relinquish],[win,'hashchange',relinquish]];
 for(const [target,type,fn]of listeners)target?.addEventListener?.(type,fn,true);
 function captureFocus(){
  if(ignoreActive){ignoreActive=false;return;}
  const next=context();
  if(focusContext!==next){focusContext=next;if(focusClaim?.context!==next)focusClaim=null;}
  const active=doc.activeElement;
  if(!focusSuppressed&&inside(active)&&token(active)&&token(active)!=='status'&&(!focusClaim||focusClaim.context===next))claim(token(active));
 }
 function finishFocus(){
  if(resultDialog||pendingPromotion){if(pendingPromotion&&!resultDialog){const first=nodes().find(n=>n.getAttribute?.('data-promotion-piece')==='Q');if(!first?.disabled)first?.focus();}return;}
  if(!focusClaim||focusClaim.context!==context()||focusClaim.operation!==focusOperation||focusSuppressed)return;
  const all=nodes(),find=t=>all.find(n=>token(n)===t&&!n.disabled);
  const target=session.busy?(focusClaim.target==='result'?find('result'):all.find(n=>n.getAttribute?.('data-games-busy')!==null)):find(focusClaim.target)||find('status')||all.find(n=>n.tagName==='H2');
  if(target&&target.isConnected!==false)target.focus?.({preventScroll:true});
 }
 function beginFocus(){captureFocus();focusOperation++;if(focusClaim)focusClaim.operation=focusOperation;}

 async function save(k=kind){
  const target=states[k];dirty.add(k);
  try{
   if(!readable(k))throw new Error('games-load-unresolved');
   const expected=loads[k].value;
   const replace=before=>{if(!same(before,expected))throw new Error('games-slot-changed');return target;};
   if(typeof ctx.store.update==='function')await ctx.store.update(key(k),replace,null);
   else{replace(await ctx.store.get(key(k),null));await ctx.store.set(key(k),target);}
   loads[k].value=structuredClone(target);loads[k].status='loaded';
   const back=await ctx.store.get(key(k),null);if(!same(back,target))throw new Error('games-slot-changed');
   if(states[k]===target){dirty.delete(k);session.failures.delete(k);}persistenceFeedback();unsaved=dirty.size>0;return true;
  }catch(error){unsaved=true;session.failures.add(k);persistenceFeedback();ctx.reportError?.(error,'games.save');
   if(error.message==='games-slot-changed'){loads[k].status='conflict';announce('Ein anderes Fenster hat diesen Spielstand geändert. Deine hiesigen Züge sind nicht gespeichert.');}
   else announce('Dein letzter Spielstand ist nicht gespeichert. Bitte diese Seite geöffnet lassen und Speichern erneut versuchen.');return false;
  }
 }
 async function retrySaves(){if(session.busy||disposed)return;beginFocus();session.busy=true;render();try{let ok=true;for(const k of [...dirty])if(!await save(k))ok=false;if(ok)announce('Alle Spielstände sind auf diesem Gerät gespeichert.');}finally{session.busy=false;render();}}
 function abandonButton(k,text='Spielstand beenden'){
  const control=button(text,()=>requestAbandon(k),'secondary');control.disabled=dirty.has(k);return control;
 }
 function requestAbandon(k){
  if(session.busy||disposed||dirty.has(k)||!readable(k)||!states[k]||states[k].winner!==null)return;
  abandoning={kind:k,expected:structuredClone(states[k]),returnFocus:screen==='menu'?`control-Spielstand beenden: ${GAME_INFO[k].name}`:'control-Spielstand beenden'};
  claim('control-Ja, Spielstand beenden');ignoreActive=true;render();
 }
 async function confirmAbandon(){
  if(session.busy||disposed||!abandoning)return;
  const target=abandoning;session.busy=true;render();
  try{
   await abandonSavedGame(ctx.store,target.kind,target.expected);
   states[target.kind]=null;loads[target.kind]={...(loads[target.kind]||{}),status:'absent',value:null};dirty.delete(target.kind);session.failures.delete(target.kind);persistenceFeedback();unsaved=dirty.size>0;screen='menu';selected=null;confirming=null;reloadConfirm=null;
   announce(`Der Spielstand von ${GAME_INFO[target.kind].name} wurde beendet.`);
  }catch(error){
   if(error?.message==='games-slot-changed'){
    await loadStored(target.kind);
    announce('Ein anderes Fenster hat diesen Spielstand geändert. Der neuere Stand bleibt erhalten.');
   }else{
    ctx.reportError?.(error,'games.abandon');
    announce('Der Spielstand konnte nicht beendet werden. Er bleibt erhalten. Bitte versuche es erneut.');
   }
  }finally{const returnFocus=target.returnFocus;session.busy=false;abandoning=null;if(screen!=='menu'||states[target.kind])claim(returnFocus);ignoreActive=true;render();}
 }
 let chessPhase='',chessOperation=0,chessRevealBoard=false;
 const chessTurns=createChessTurnController({
  getState:()=>states.chess,
  isLive:()=>live()&&kind==='chess'&&screen==='play',
  publish(next){states.chess=next;dirty.add('chess');unsaved=true;selected=null;chessRevealBoard=true;if(live()&&kind==='chess')render();},
  async ensureSaved(expected){
   if(states.chess!==expected||!readable('chess'))return false;
   chessPhase='saving';if(live()&&kind==='chess')render();
   const ok=dirty.has('chess')?await save('chess'):same(loads.chess.value,expected);
   if(ok&&states.chess===expected&&expected.winner===null&&expected.turn!==chessHumanSide(expected)){chessPhase='thinking';if(live()&&kind==='chess'&&screen==='play')render();}
   return ok;
  }
 });
 async function runChess(expected,action){
  if(action&&dirty.has('chess')){announce('Bitte zuerst Speichern erneut versuchen. Dein offener Zug bleibt unverändert.');render();return;}
  if(session.busy||disposed||kind!=='chess'||screen!=='play'||current()!==expected||!readable('chess'))return;
  beginFocus();const owner=++chessOperation;session.busy=true;chessPhase='saving';render();
  try{const result=await (action?chessTurns.humanMove(expected,action):chessTurns.continueComputer(expected));
   if(!live()||kind!=='chess'||screen!=='play'||owner!==chessOperation)return;
   if(['engine-failed','no-legal-move'].includes(result.status)){ctx.reportError?.(result.error||Error(result.status),'games.computer');announce('Dein Zug bleibt gespeichert. Der Computer konnte nicht ziehen. Mit „Computerzug spielen“ erneut versuchen.');}
   else if(result.status==='complete')notice=''; // The local live turn banner owns routine Chess feedback.
  }finally{if(owner===chessOperation){chessPhase='';session.busy=false;render();}}
 }
 async function resumeChessComputerTurn(expected){
  if(expected.winner!==null||expected.turn===chessHumanSide(expected))return;
  return runChess(expected);
 }
 async function perform(action){if(kind==='chess')return runChess(current(),action);if(session.busy||disposed)return;const targetKind=kind,state=current(),slideFocus=targetKind==='numbers'&&Number.isInteger(action?.index)?`square-${state.board.indexOf(0)}`:null;beginFocus();session.busy=true;try{let next=play(state,action);
   if(next.history.length>200)next.history=next.history.slice(-200);states[targetKind]=next;selected=null;if(slideFocus){claim(next.winner===null?slideFocus:'numbers-replay');ignoreActive=true;}if(['connect4','tictactoe'].includes(targetKind)&&next.winner!==null){claim(targetKind+'-replay');ignoreActive=true;simpleRevealResult=targetKind;}if(['memory','sudoku','crossword','wordsearch'].includes(targetKind)&&next.winner!==null){claim(targetKind+'-replay');ignoreActive=true;puzzleRevealResult=targetKind;}
   if(nextGame(targetKind)){nextFeedback='';notice='';if(targetKind==='checkers')checkersRevealTurn=true;}else if(simpleGame(targetKind)){simpleFeedback='';notice='';if(targetKind==='connect4')connect4RevealTurn=true;}else if(targetKind==='memory')notice=memoryStatus(next);else announce(next.winner!==null?winnerText(next):statusText(next));render();await save(targetKind);
  }catch(err){ctx.reportError?.(err,'games.move');if(nextGame(targetKind)){nextFeedback=targetKind==='sudoku'?sudokuNumberConflict:targetKind==='checkers'?'Dieses Ziel ist nicht erlaubt. Wähle ein markiertes Ziel. Schlagen ist Pflicht.':targetKind==='ludo'?'Diese Figur kann mit diesem Wurf nicht ziehen. Wähle eine markierte Figur.':targetKind==='crossword'?'Das Wort passt noch nicht. Lies den Hinweis und versuche es noch einmal.':'Noch kein neues Suchwort. Wähle Anfang und Ende eines angezeigten Wortes. Du kannst die Auswahl aufheben.';}else if(simpleGame(targetKind)){simpleFeedback=targetKind==='connect4'?'Diese Spalte ist voll. Wähle eine andere Spalte.':targetKind==='tictactoe'?'Dieses Feld ist besetzt. Wähle ein freies Feld.':'Nur eine Zahl direkt neben der Lücke kann rutschen.';}else announce('Dieser Zug geht hier nicht. Bitte wählen Sie ein anderes Feld.');}finally{session.busy=false;render();}}
 function winnerText(s){if(s.winner==='draw')return 'Unentschieden.';if(['sudoku','memory','crossword','wordsearch','numbers'].includes(kind))return 'Geschafft! Du hast das Rätsel gelöst.';if(kind==='chess')return s.winner===chessHumanSide(s)?'Du hast gewonnen. Schachmatt!':'Der Computer hat gewonnen. Schachmatt.';if(kind==='checkers')return `${s.winner===1?'Weiß':'Schwarz'} gewinnt.`;return `Person ${s.winner} gewinnt.`;}
 function statusText(s){if(s.winner!==null)return winnerText(s);if(kind==='chess')return `${chessStatus(s)}. ${s.turn===chessHumanSide(s)?`Du bist mit ${s.turn===1?'Weiß':'Schwarz'} am Zug`:`Computer mit ${s.turn===1?'Weiß':'Schwarz'} ist am Zug`}.`;if(kind==='checkers')return `${s.turn===1?'Weiß':'Schwarz'} ist am Zug.${s.chain!==null?' Weiter mit derselben Figur schlagen.':''}`;if(kind==='ludo')return `Person ${s.turn+1} (${s.turn===0?'Blau':'Orange'}) ist dran.${s.die===null?' Bitte würfeln.':` Gewürfelt: ${s.die}. Wähle eine Figur.`}`;if(['tictactoe','connect4'].includes(kind))return `Person ${s.turn} (${s.turn===1?kind==='tictactoe'?'Kreuz':'Kreis':kind==='tictactoe'?'Kreis':'Dreieck'}) ist am Zug.`;return 'Ganz in Ruhe. Es gibt keine Zeitbegrenzung.';}
 function heading(text){const h=el('h2',text);h.tabIndex=-1;return h;}
 function rules(parent){const info=GAME_INFO[kind];add(parent,el('h3','So geht das Spiel'));const list=el('ol');for(const text of info.rules)add(list,el('li',text));parent.append(list);
  const figure=el('figure'),svg=doc.createElementNS?doc.createElementNS('http://www.w3.org/2000/svg','svg'):el('svg');svg.setAttribute('viewBox','0 0 240 240');svg.setAttribute('role','img');svg.setAttribute('aria-label',info.caption);svg.classList?.add('games-example');
  for(let i=0;i<9;i++){const rect=doc.createElementNS?doc.createElementNS('http://www.w3.org/2000/svg','rect'):el('rect');for(const [k,v]of Object.entries({x:i%3*80+3,y:Math.floor(i/3)*80+3,width:74,height:74,rx:8,class:'games-example-cell'}))rect.setAttribute(k,v);svg.append(rect);const text=doc.createElementNS?doc.createElementNS('http://www.w3.org/2000/svg','text'):el('text');text.setAttribute('x',i%3*80+40);text.setAttribute('y',Math.floor(i/3)*80+51);text.setAttribute('text-anchor','middle');text.setAttribute('class','games-example-text');text.textContent=info.example[i]||'';svg.append(text);}
  add(figure,svg,el('figcaption',info.caption));parent.append(figure);
 }
 function requestStart(level,humanColor){if(!readable(kind)||session.busy||((kind==='chess'||kind==='memory'||reducedGame(kind))&&dirty.has(kind)))return;if(current()&&current().winner===null){confirming={level,humanColor};render();}else return start(level,humanColor);}
 function options(parent){const settings={chess:['Leicht','Mittel'],sudoku:['Rätsel 1','Rätsel 2'],memory:['6 Paare','12 Paare'],numbers:['16 Mischzüge','70 Mischzüge']};if(!settings[kind])return;
  const chess=kind==='chess',details=el('details','','games-options'),summary=el('summary');details.append(summary);
  const label=el('label',chess?'Schwierigkeit des Computers':kind==='sudoku'?'Rätsel auswählen':'Spielumfang auswählen','field'),select=el('select');select.setAttribute('aria-label',label.textContent);select.id='games-level';for(let i=0;i<2;i++){const o=el('option',settings[kind][i]);o.value=String(i+1);select.append(o);}select.value=String(chess?chessDraft.level:current()?.level||1);label.append(select);details.append(label);
  let color;
  if(chess){details.open=screen!=='play';details.append(el('p','Für ein neues Spiel'));const colorLabel=el('label','Deine Farbe im neuen Spiel','field');color=el('select');color.setAttribute('aria-label',colorLabel.textContent);for(const [value,text]of [['white','Weiß'],['black','Schwarz']]){const option=el('option',text);option.value=value;color.append(option);}color.value=chessDraft.humanColor;colorLabel.append(color);details.append(colorLabel);details.append(el('p','Die Brettansicht bleibt unverändert: Schwarze Figuren stehen oben, Weiß unten.'));}
  const updateSummary=()=>{if(chess){chessDraft={level:Number(select.value),humanColor:color.value};}summary.textContent='Spiel einstellen · '+settings[kind][Number(select.value)-1]+(chess?' · Du: '+(color.value==='black'?'Schwarz':'Weiß'):'');};updateSummary();select.addEventListener('change',updateSummary);color?.addEventListener('change',updateSummary);
  const b=button(current()?'Auswahl übernehmen – neues Spiel':'Mit dieser Auswahl starten',()=>requestStart(Number(select.value),chess?color.value:undefined));details.append(b);parent.append(details);
 }
 async function start(level=current()?.level||1,humanColor=kind==='chess'&&current()&&chessHumanSide(current())===-1?'black':'white'){
  if(disposed||session.busy||!readable(kind)||((kind==='memory'||reducedGame(kind))&&dirty.has(kind)))return;const targetKind=kind,requestedLevel=level,requestedColor=humanColor;session.busy=true;
  try{let candidate=newGame(targetKind,requestedLevel,Math.random,{humanColor:requestedColor,...(targetKind==='crossword'?{crosswordVariety:true,previousCrossword:current()}: {})});if(targetKind==='chess'){chessTurns.cancel();dirty.add('chess');chessPhase='saving';chessRevealBoard=true;}
   focusSession++;focusOperation++;claim('status');focusContext=context();states[targetKind]=candidate;if(targetKind==='crossword'){crosswordDrafts=[];crosswordRevealEntry=true;}dismissedResult=null;selected=null;confirming=null;screen='play';claim('status');focusContext=context();ignoreActive=true;if(nextGame(targetKind)){nextFeedback='';notice='';}else if(simpleGame(targetKind)){simpleFeedback='';notice='';if(targetKind==='connect4')connect4RevealTurn=true;}else if(targetKind==='memory'){notice=memoryStatus(candidate);memoryRevealEntry=true;}else if(targetKind==='chess')notice='';else announce('Neues Spiel begonnen. '+statusText(candidate));render();if(targetKind==='chess'){const result=await chessTurns.continueComputer(candidate);if(result.status==='engine-failed'&&live()&&kind==='chess'&&screen==='play')announce('Die Partie ist gespeichert. Der Computer konnte nicht ziehen. Bitte „Computerzug spielen“ erneut versuchen.');}else await save(targetKind);
  }catch(err){ctx.reportError?.(err,'games.start');announce('Das neue Spiel konnte nicht begonnen werden. Der bisherige Stand bleibt unverändert.');}finally{session.busy=false;render();}
 }
 function showRules(){if(kind==='chess')chessTurns.cancel();if(screen!=='rules')rulesOrigin=screen;screen='rules';render();}
 function exitGame(){if(kind==='chess')chessTurns.cancel();if(unsaved)announce('Noch nicht gespeichert. Du kannst es erneut versuchen; der Stand bleibt während dieser Sitzung im Speicher.');screen='menu';selected=null;render();}
 function resumeRunning(k){
  if(!readable(k)||!states[k]||states[k].winner!==null)return;
  kind=k;screen='play';selected=null;confirming=null;reloadConfirm=null;dismissedResult=null;
  if(k==='memory'){memoryLevel=states[k].level||1;memoryRevealEntry=true;}
  if(k==='crossword')crosswordRevealEntry=true;
  if(simpleGame(k)){simpleLevel=states[k].level||1;simpleFeedback='';if(k==='connect4')connect4RevealTurn=true;}
  if(nextGame(k)){nextLevel=states[k].level||1;nextFeedback='';if(k==='checkers')checkersRevealTurn=true;}
  if(k==='chess'){chessDraft={level:states[k].level||1,humanColor:chessHumanSide(states[k])===-1?'black':'white'};chessRevealBoard=true;}
  notice=unsaved?notice:'';claim('status');ignoreActive=true;render();
 }
 function cancelPromotion(){pendingPromotion=null;selected=null;announce('Umwandlung abgebrochen. Dein Spielstand ist unverändert.');render();}
 function syncBack(){
  backIdentity=null;releaseBack?.();releaseBack=null;
  if(!hosted||!live()||screen==='menu')return;
  const identity={};backIdentity=identity;
  releaseBack=ctx.setBack(()=>{
   if(!live()||backIdentity!==identity||resultDialog)return;
   if(reloadConfirm){reloadConfirm=null;render();return;}
   if(confirming){confirming=null;render();return;}
   if(pendingPromotion){cancelPromotion();return;}
   if(screen==='rules'){screen=rulesOrigin;render();return;}
   exitGame();
  });
 }
 function toolbar(parent,resultOnly=false){const row=el('div','','row');const b=button(kind==='memory'?'Zug zurücknehmen':'Zug zurück',async()=>{pendingPromotion=null;let s=current();const targetKind=kind,chess=targetKind==='chess',index=chess?chessUndoIndex(s):s.history.length-1;if(index<0)return;beginFocus();session.busy=true;try{const steps=s.history.length-index;for(let i=0;i<steps;i++)s=undo(s);states[targetKind]=s;selected=null;if(nextGame(targetKind)){nextFeedback='';notice='';}else if(simpleGame(targetKind)){simpleFeedback='';notice='';}else if(targetKind==='memory')notice='Letzte Kartenwahl zurückgenommen. '+memoryStatus(s);else announce('Letzter Zug zurückgenommen. '+statusText(s));render();await save(targetKind);}finally{session.busy=false;render();}});b.disabled=kind==='chess'?chessUndoIndex(current())<0:!current().history.length;
  if(reducedGame(kind)){b.setAttribute('data-g-focus',kind+'-undo');if(resultOnly){add(row,b,button('So geht das Spiel',showRules,'secondary',true));parent.append(row);return;}const fresh=button('Neues Spiel',()=>{simpleLevel=current().level;nextLevel=current().level;simpleFeedback='';nextFeedback='';screen='intro';notice='';render();});fresh.disabled=dirty.has(kind);add(row,b,fresh,abandonButton(kind),button('So geht das Spiel',showRules,'secondary',true),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(row);return;}
  if(kind==='memory'){b.setAttribute('data-g-focus','memory-undo');const fresh=button('Neues Spiel',()=>{memoryLevel=current().level;screen='intro';notice='';render();});fresh.disabled=dirty.has(kind);add(row,b,fresh,abandonButton(kind),button('So geht das Spiel',showRules,'secondary',true),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(row);return;}
  add(row,b,button('Neues Spiel',()=>requestStart(current().level,kind==='chess'&&chessHumanSide(current())===-1?'black':'white')),abandonButton(kind),button('So geht das Spiel',showRules,'secondary',true));if(!hosted||pendingPromotion)row.append(button('Beenden',exitGame,'secondary',true));parent.append(row);}
 function boardFrame(parent,board){const region=el('div','','games-viewport');region.setAttribute('role','region');region.setAttribute('aria-label','Spielbrett, mit den Knöpfen seitlich verschiebbar');region.tabIndex=0;region.append(board);
  const controls=el('div','','row games-scroll-controls');add(controls,button('Brett nach links',()=>region.scrollBy({left:-168,behavior:'instant'})),button('Brett nach rechts',()=>region.scrollBy({left:168,behavior:'instant'})));add(parent,el('p','Wenn das Brett breiter als der Bildschirm ist: Nutze „Brett nach links“ und „Brett nach rechts“.','muted'),controls,region);
 }
 function square(board,i,text,label,handler,cls=''){const b=button(text,handler,`games-square ${cls}`);b.setAttribute('aria-label',label);b.setAttribute('data-g-focus',`square-${i}`);b.setAttribute('aria-pressed',selected===i?'true':'false');board.append(b);return b;}
 function cellAlternative(parent,board,width,finished){
  const panel=el('section','','card stack');panel.append(el('h3','Feld ohne Verschieben auswählen'));
  panel.append(el('p','Wähle Zeile und Spalte. Danach „Dieses Feld wählen“ antippen. Beim Schach ist Zeile 1 oben (Reihe 8), Spalte 1 links (a).'));
  const make=(name,count)=>{const label=el('label',`Feld auswählen: ${name}`,'field'),select=el('select');select.setAttribute('aria-label',label.textContent);for(let n=1;n<=count;n++){const o=el('option',String(n));o.value=String(n);select.append(o);}select.value='1';label.append(select);panel.append(label);return select;};
  const row=make('Zeile',Math.ceil(board.children.length/width)),column=make('Spalte',width);
  const choose=button('Dieses Feld wählen',()=>{const i=(Number(row.value)-1)*width+Number(column.value)-1;return board.children[i]?.click();});choose.disabled=finished;row.disabled=finished;column.disabled=finished;panel.append(choose);parent.append(panel);
 }
 function requestChessMove(s,from,to){
  if(session.busy||pendingPromotion||kind!=='chess'||screen!=='play'||s!==current()||s.winner!==null||s.turn!==chessHumanSide(s))return;
  const moves=legalChess(s).filter(m=>m.from===from&&m.to===to);
  if(!moves.length){announce('Dieses Ziel ist nicht erlaubt. Wähle ein markiertes Feld.');render();return;}
  if(moves.some(m=>m.promotion)){pendingPromotion={state:s,from,to};render();return;}
  return perform({from,to});
 }
 function revealChessStage(){
  const reveal=()=>{if(root.hasAttribute('data-chess-focused'))return;const stage=root.querySelector?.('.games-chess-wrap'),view=doc.defaultView;if(!stage||!view)return;const rect=stage.getBoundingClientRect?.(),height=view.innerHeight||0,nav=(doc.querySelector?.('.site-header > nav')||doc.querySelector?.('nav')||doc.querySelector?.('header'))?.getBoundingClientRect?.(),top=Math.max(0,nav?.bottom||0)+16;if(rect&&height&&(rect.top<top||rect.bottom>height))view.scrollBy?.({top:rect.top-top,behavior:'instant'});};
  const frame=doc.defaultView?.requestAnimationFrame;if(frame)frame(()=>frame(reveal));else reveal();
 }
 function renderChess(parent){
  const s=current();
  if(screen==='rules'){rules(parent);parent.append(button(rulesOrigin==='play'?'Zurück zum Spiel':'Zurück zur Vorbereitung',()=>{screen=rulesOrigin;render();},'',true));return;}
  if(!s||(screen==='intro'&&s.winner===null)){
   const panel=el('section','','games-chess-preparation');if(s)panel.append(el('h3','Deine Partie wartet auf dich'));
   if(s)panel.append(button('Weiterspielen',()=>{screen='play';notice=unsaved?notice:'';chessRevealBoard=true;render();},'',true));
   const field=(name,focus,values,value)=>{const label=el('label',name,'field'),select=el('select');select.setAttribute('aria-label',name);select.setAttribute('data-g-focus',focus);for(const [v,t]of values){const option=el('option',t);option.value=String(v);select.append(option);}select.value=String(value);label.append(select);panel.append(label);return select;};
   const level=field('Schwierigkeit des Computers','chess-level',CHESS_PROFILES.map(p=>[p.level,`${p.level} · ${p.label}`]),chessDraft.level);level.id='games-level';
   const color=field('Deine Farbe im neuen Spiel','chess-color',[['white','Weiß · du beginnst'],['black','Schwarz · der Computer beginnt']],chessDraft.humanColor);
   level.addEventListener('change',()=>{chessDraft.level=Number(level.value);});color.addEventListener('change',()=>{chessDraft.humanColor=color.value;});
    const begin=button(s?'Neues Spiel starten':'Spiel starten',()=>requestStart(Number(level.value),color.value),s?'secondary':'');begin.setAttribute('data-g-focus','chess-start');begin.disabled=dirty.has('chess');add(panel,begin,button('So geht das Spiel',showRules,'secondary',true));
  add(panel,el('p','Wähle deine Farbe und die Herausforderung. Weiß beginnt. Tippe später eine eigene Figur und dann ein markiertes Ziel an.'),el('p','Zehn unterschiedliche Computer-Einstellungen. Die Spielstärke ist nicht als Turnierwertung gemessen.','muted'),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(panel);return;
  }
  const focused=root.hasAttribute('data-chess-focused');
  const boardParent=focused?el('div','','games-chess-board-area'):parent;
  if(focused){const header=el('div','','games-chess-header'),title=root.querySelector('h2');if(title)header.append(title);header.append(button('Zurück zu den Spielen',exitGame,'secondary',true));root.append(header);const layout=el('div','','games-chess-layout'),side=el('div','','games-chess-side');add(layout,boardParent,side);root.append(layout);parent=side;}
  const complete=s.winner!==null;
  if(complete){const result=el('section','','games-chess-result');result.setAttribute('data-game-result','chess');result.setAttribute('aria-label','Schachergebnis');add(result,el('h3',winnerText(s)),el('p',chessStatus(s)));const replay=button('Noch einmal spielen',()=>{if(current()!==s||kind!=='chess'||!['play','intro'].includes(screen))return;return requestStart(s.level,chessHumanSide(s)===-1?'black':'white');},'');replay.setAttribute('data-g-focus','chess-replay');replay.disabled=dirty.has('chess');add(result,replay,button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(result);}
  else{const status=el('p',notice.startsWith('Figur auf ')?notice:statusText(s),'games-state');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('data-g-focus','status');status.tabIndex=-1;parent.append(status);}
  parent.append(el('p',`Du: ${chessHumanSide(s)===-1?'Schwarz':'Weiß'} · Stufe ${s.level}. Weiß unten, Schwarz oben.`,'games-chess-identity'));
  if(!complete&&s.turn!==chessHumanSide(s))parent.append(button('Computerzug spielen',()=>resumeChessComputerTurn(s)));
  renderBoard(boardParent,s);if(chessRevealBoard){chessRevealBoard=false;revealChessStage();}
  const controls=el('div','','row');const undoButton=button('Zug zurück',async()=>{const index=chessUndoIndex(s);if(index<0||current()!==s)return;beginFocus();session.busy=true;try{chessTurns.cancel();let next=s;for(let i=s.history.length;i>index;i--)next=undo(next);states.chess=next;screen='play';selected=null;notice='Letzter Zug zurückgenommen.';chessRevealBoard=true;render();await save('chess');}finally{session.busy=false;render();}});undoButton.setAttribute('data-g-focus','chess-undo');undoButton.disabled=chessUndoIndex(s)<0||dirty.has('chess');controls.append(undoButton);
  const more=focused?el('details','','games-chess-more'):null,extra=focused?el('div','','games-chess-extra'):controls;if(more){more.append(el('summary','Weitere Möglichkeiten'));more.append(extra);}
  if(!complete){const fresh=button('Neues Spiel',()=>{chessDraft={level:s.level,humanColor:chessHumanSide(s)===-1?'black':'white'};screen='intro';notice='';render();});fresh.disabled=dirty.has('chess');extra.append(fresh);}
  if(!complete)extra.append(abandonButton('chess'));
  extra.append(button('So geht das Spiel',showRules,'secondary',true));if(!focused)controls.append(button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(controls);if(more)parent.append(more);
 }
 function memoryStatus(s){const progress=`${s.matches.length/2} von ${s.board.length/2} Paaren gefunden.`;return progress+' '+(s.winner!==null?'Alle Paare gefunden!':s.open.length===2?'Kein Paar. Merke dir die Bilder; tippe die nächste Karte.':s.open.length===1?'Wähle eine zweite Karte.':'Decke zwei Karten auf.');}
 function renderMemory(parent){
  const s=current();
  if(screen==='rules'){
   const panel=el('section','','games-memory-help');panel.append(el('h3','So geht das Spiel'));const list=el('ol');for(const rule of GAME_INFO.memory.rules)list.append(el('li',rule.replace('„Zug zurück“','„Zug zurücknehmen“')));panel.append(list);panel.append(button(rulesOrigin==='play'?'Zurück zu den Karten':'Zurück zur Vorbereitung',()=>{screen=rulesOrigin;render();},'',true));parent.append(panel);return;
  }
  if((screen==='intro'&&s?.winner===null)||!s){
   const panel=el('section','','games-memory-preparation');add(panel,el('h3',s?'Dein Spiel wartet auf dich':'Wie viele Paare möchtest du finden?'),el('p',s?`${s.matches.length/2} von ${s.board.length/2} Paaren gefunden. Dein Spiel bleibt beim Fortsetzen unverändert.`:'Decke jeweils zwei Karten auf und finde die gleichen Bilder. Ohne Uhr, ganz in deinem Tempo.'));
   if(s)panel.append(button('Weiterspielen',()=>{screen='play';notice=unsaved?notice:'';memoryRevealEntry=true;render();},'',true));
   const label=el('label','Spielumfang auswählen','field'),select=el('select');select.id='games-level';select.setAttribute('aria-label','Spielumfang auswählen');select.setAttribute('data-g-focus','memory-level');for(const [value,text]of [['1','6 Paare · 12 Karten'],['2','12 Paare · 24 Karten']]){const option=el('option',text);option.value=value;select.append(option);}select.value=String(memoryLevel);select.addEventListener('change',()=>{memoryLevel=Number(select.value);});label.append(select);
   const begin=button(s?'Neues Spiel starten':'Spiel starten',()=>{memoryLevel=Number(select.value);return requestStart(memoryLevel);},s?'secondary':'');begin.setAttribute('data-g-focus','memory-start');begin.disabled=dirty.has(kind);add(panel,label,begin,button('So geht das Spiel',showRules,'secondary',true),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(panel);return;
  }
  const complete=s.winner!==null;
  const status=el('p',memoryStatus(s),'games-memory-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('data-g-focus','status');status.tabIndex=-1;
  if(complete){const result=el('section','','games-memory-result');result.setAttribute('data-memory-result','');result.setAttribute('data-game-result','memory');add(result,el('h3','Alle Paare gefunden!'),el('p',`${s.board.length/2} Paare · ${s.moves} Karten aufgedeckt. Gut gemerkt!`));const replay=button('Noch einmal spielen',()=>requestStart(s.level),'');replay.setAttribute('data-g-focus','memory-replay');replay.disabled=dirty.has(kind);add(result,replay,button('Zurück zu den Spielen',exitGame,'secondary',true));if(dirty.has(kind))result.append(el('p','Dein Ergebnis ist noch nicht gespeichert. Bitte zuerst Speichern erneut versuchen.'));parent.append(result);}else parent.append(status);
  const board=el('div','',`games-memory-cards${s.board.length===24?' games-memory-large':''}`);board.setAttribute('role','group');board.setAttribute('aria-label',`Memory · ${s.board.length/2} Paare`);
  s.board.forEach((v,i)=>{const found=s.matches.includes(i),visible=found||s.open.includes(i),card=button('',()=>perform({index:i}),`games-memory-card${visible?' is-open':''}${found?' is-found':''}`);card.setAttribute('aria-label',`Karte ${i+1}: ${visible?memory[v]:'verdeckt'}${found?', Paar gefunden':''}`);card.setAttribute('data-g-focus',`square-${i}`);card.setAttribute('data-memory-index',String(i));card.setAttribute('aria-pressed',visible?'true':'false');const picture=el('span',visible?pictures[v]:'◇','games-memory-picture');picture.setAttribute('aria-hidden','true');add(card,picture,el('span',visible?memory[v]:String(i+1),'games-memory-name'));if(found){const mark=el('span','✓','games-memory-check');mark.setAttribute('aria-hidden','true');card.append(mark);}card.disabled=complete||found||(s.open.length===1&&s.open.includes(i));board.append(card);});parent.append(board);
  if(!complete)toolbar(parent);else parent.append(button('So geht das Spiel',showRules,'secondary',true));
 }
 // Presentation only: the same immutable core actions and saved snapshots remain authoritative.
 function simpleStatus(s){
  if(s.winner!==null){if(s.winner==='draw')return 'Unentschieden – das Brett ist voll.';if(kind==='numbers')return 'Geschafft! Alle Zahlen sind geordnet.';const shape=kind==='connect4'?(s.winner===1?'Kreis ●':'Dreieck ▲'):(s.winner===1?'Kreuz ×':'Kreis ○');return `Person ${s.winner} (${shape}) gewinnt!`;}
  return kind==='numbers'?`${s.moves} ${s.moves===1?'Zug':'Züge'} · Tippe eine Zahl neben der Lücke.`:statusText(s);
 }
 function winningCells(s){
  const found=new Set();if(kind==='numbers'||s.winner===null||s.winner==='draw')return found;
  const w=kind==='connect4'?7:3,h=kind==='connect4'?6:3,n=kind==='connect4'?4:3;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(const [dx,dy]of [[1,0],[0,1],[1,1],[1,-1]]){const endX=x+dx*(n-1),endY=y+dy*(n-1);if(endX<0||endX>=w||endY<0||endY>=h)continue;const cells=Array.from({length:n},(_,j)=>(y+dy*j)*w+x+dx*j);if(cells.every(i=>s.board[i]===s.winner))cells.forEach(i=>found.add(i));}return found;
 }
 function renderSimple(parent){
  const s=current();
  if(screen==='rules'){rules(parent);parent.append(button(rulesOrigin==='play'?'Zurück zum Spiel':'Zurück zur Vorbereitung',()=>{screen=rulesOrigin;render();},'',true));return;}
  if(!s||(screen==='intro'&&s.winner===null)){
   const panel=el('section','','games-simple-preparation');add(panel,el('h3',s?'Dein Spiel wartet auf dich':kind==='numbers'?'Zahlen in die richtige Reihenfolge bringen':kind==='connect4'?'Vier in einer Reihe gewinnen':'Drei in einer Reihe gewinnen'),el('p',s?'Beim Weiterspielen bleibt dein gespeicherter Stand unverändert.':kind==='numbers'?'Ordne 1 bis 8. Die Lücke gehört unten rechts hin. Ohne Uhr.':kind==='connect4'?'Zu zweit · Kreis ● beginnt, dann Dreieck ▲. Tippe eine Spalte an.':'Zu zweit · Kreuz × beginnt, dann Kreis ○. Tippe ein freies Feld an.'));
   if(s)panel.append(button('Weiterspielen',()=>{screen='play';simpleFeedback='';notice=unsaved?notice:'';if(kind==='connect4')connect4RevealTurn=true;render();},'',true));
   let select;if(kind==='numbers'){const label=el('label','Wie viel soll gemischt werden?','field');select=el('select');select.id='games-level';select.setAttribute('aria-label','Mischzüge auswählen');select.setAttribute('data-g-focus','numbers-level');for(const [value,text]of [['1','16 Mischzüge'],['2','70 Mischzüge']]){const option=el('option',text);option.value=value;select.append(option);}select.value=String(simpleLevel);select.addEventListener('change',()=>{simpleLevel=Number(select.value);});label.append(select);add(panel,label,el('p','Mehr Mischzüge bedeuten nicht immer ein schwereres Rätsel.','muted'));}
   const begin=button(s?'Neues Spiel starten':'Spiel starten',()=>{simpleLevel=Number(select?.value||s?.level||1);return requestStart(simpleLevel);},s?'secondary':'');begin.setAttribute('data-g-focus',kind+'-start');begin.disabled=dirty.has(kind);add(panel,begin,button('So geht das Spiel',showRules,'secondary',true),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(panel);return;
  }
  const complete=s.winner!==null,turnStage=kind==='connect4'&&!complete?el('div','','games-connect4-turn'):parent;
  if(complete){const result=el('section','','games-simple-result');result.setAttribute('data-game-result',kind);add(result,el('h3',simpleStatus(s)),el('p',kind==='numbers'?`${s.moves} Züge · 1 bis 8 stehen am richtigen Platz.`:s.winner==='draw'?'Niemand hat eine vollständige Reihe. Spielt gern noch eine Runde.':kind==='connect4'?'Die markierten vier Steine bilden die Gewinnreihe.':'Die markierten drei Zeichen bilden die Gewinnreihe.'));const replay=button('Noch einmal spielen',()=>requestStart(s.level),'');replay.setAttribute('data-g-focus',kind+'-replay');replay.disabled=dirty.has(kind);add(result,replay,button('Zurück zu den Spielen',exitGame,'secondary',true));if(dirty.has(kind))result.append(el('p','Dein Ergebnis ist noch nicht gespeichert. Bitte zuerst Speichern erneut versuchen.'));parent.append(result);}
  else{const status=el('p',simpleStatus(s)+(simpleFeedback?' '+simpleFeedback:''),'games-simple-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('data-g-focus','status');status.tabIndex=-1;turnStage.append(status);}
  const winners=winningCells(s),board=el('div','',`games-simple-board games-simple-${kind}`);board.setAttribute('role','group');board.setAttribute('aria-label',GAME_INFO[kind].name+' Spielfeld');
  if(kind==='connect4'){
   for(let c=0;c<7;c++){const column=button('',()=>perform({column:c}),'games-drop-column');column.setAttribute('aria-label',`In Spalte ${c+1}${s.board[c]!==0?' · voll':''}`);column.setAttribute('data-g-focus',`connect4-column-${c}`);column.disabled=complete;column.append(el('span',`↓ ${c+1}`,'games-drop-label'));for(let r=0;r<6;r++){const i=r*7+c,v=s.board[i],cell=el('span',v===1?'●':v===2?'▲':'','games-drop-slot'+(v?' player-'+v:'')+(winners.has(i)?' is-winning':''));cell.setAttribute('role','img');cell.setAttribute('aria-label',`Zeile ${r+1}, Spalte ${c+1}: ${v===1?'Kreis':v===2?'Dreieck':'frei'}${winners.has(i)?', Gewinnreihe':''}`);column.append(cell);}board.append(column);}
  }else{
   const gap=s.board.indexOf(0);s.board.forEach((v,i)=>{const movable=!complete&&kind==='numbers'&&v!==0&&(Math.abs(i-gap)===3||(Math.floor(i/3)===Math.floor(gap/3)&&Math.abs(i-gap)===1));const text=kind==='numbers'?(v?String(v):''):v===1?'×':v===2?'○':'';const label=`Zeile ${Math.floor(i/3)+1}, Spalte ${i%3+1}: ${kind==='numbers'?(v?`${v}${movable?', kann in die Lücke rutschen':''}`:'Lücke'):v===1?'Kreuz':v===2?'Kreis':'frei'}${winners.has(i)?', Gewinnreihe':''}`;const tile=square(board,i,text,label,()=>perform({index:i}),`games-simple-tile${movable?' is-movable':''}${kind==='numbers'&&!v?' is-gap':''}${winners.has(i)?' is-winning':''}${kind!=='numbers'&&v?' player-'+v:''}`);tile.disabled=complete;});
  }
  turnStage.append(board);if(turnStage!==parent)parent.append(turnStage);toolbar(parent,complete);
 }
 function nextStatus(s){
  if(s.winner!==null)return kind==='ludo'?`Person ${s.winner} (${s.winner===1?'Blau B':'Orange O'}) gewinnt!`:winnerText(s);
  if(kind==='sudoku')return `${s.board.filter(Boolean).length} von 81 Feldern gefüllt. ${selected===null?'Tippe ein freies Feld an, dann eine Zahl.':`Zeile ${Math.floor(selected/9)+1}, Spalte ${selected%9+1} gewählt. Wähle unten eine Zahl oder Löschen.`}`;
  if(kind==='checkers'){const moves=checkersMoves(s);return statusText(s)+' '+(s.chain!==null?'Dieselbe Figur muss weiterspringen.':moves.some(m=>m.capture!==undefined)?'Schlagen ist Pflicht. Wähle eine Figur mit Sprungziel.':'Tippe eine eigene Figur an, dann ein markiertes Ziel.');}
  if(kind==='ludo'){const prior=s.history.at(-1),skipped=s.die===null&&s.lastRoll!==null&&prior?.die===null;return statusText(s)+(skipped?` Mit der ${s.lastRoll} konnte Person ${prior.turn+1} keine Figur ziehen.`:s.die===null&&s.lastRoll!==null?` Letzter Wurf: ${s.lastRoll}.`:'');}
  if(kind==='crossword')return `${s.solved.length} von ${s.words.length} Wörtern gelöst. Lies einen Hinweis, schreibe die Antwort und prüfe mit Enter oder Wort prüfen.`;
  return `${s.found.length} von ${s.words.length} Wörtern gefunden. ${selected===null?'Tippe Anfang und Ende eines Wortes an. Alle Wörter stehen waagerecht.':'Anfang gewählt. Tippe jetzt den letzten Buchstaben an.'}`;
 }
 function nextMessage(text){nextFeedback=text;render();}
 function revealSudokuStage(){
  const reveal=()=>{const stage=root.querySelector?.('.games-sudoku-stage');if(!stage)return;const rect=stage.getBoundingClientRect?.(),height=doc.defaultView?.innerHeight||0;if(rect&&height&&(rect.top<0||rect.bottom>height))stage.scrollIntoView?.({block:'center',behavior:'instant'});};
  if(doc.defaultView?.requestAnimationFrame)doc.defaultView.requestAnimationFrame(reveal);else reveal();
 }
 function renderNext(parent){
  const s=current();
  if(screen==='rules'){rules(parent);parent.append(button(rulesOrigin==='play'?'Zurück zum Spiel':'Zurück zur Vorbereitung',()=>{screen=rulesOrigin;render();},'',true));return;}
  if(!s||(screen==='intro'&&s.winner===null)){
   const panel=el('section','','games-simple-preparation');add(panel,el('h3',s?'Dein Spiel wartet auf dich':kind==='sudoku'?'Zahlen ergänzen, ganz ohne Uhr':kind==='checkers'?'Weiß beginnt unten':kind==='ludo'?'Blau B beginnt, dann Orange O':kind==='crossword'?'Drei Wörter ergeben ein Rätsel':'Sechs Wörter im Buchstabenfeld'),el('p',s?'Beim Weiterspielen bleibt dein gespeicherter Stand unverändert.':kind==='sudoku'?'Jede Zahl von 1 bis 9 gehört einmal in jede Zeile, Spalte und jeden 3 × 3-Block.':kind==='checkers'?'Zu zweit · Schräg vorwärts ziehen. Schlagen und weitere Sprünge sind Pflicht. Eine Dame (D) darf auch rückwärts.':kind==='ludo'?'Zu zweit · Vier Figuren pro Person. Eine 6 bringt eine Figur aus dem Haus und gibt einen weiteren Wurf. Nur ein Startwurf. Keine Pflicht zum Heraussetzen.':kind==='crossword'?'Ein neues Spiel wählt eines der vorhandenen zwölf Rätsel. Deine Antworten stehen direkt bei den Hinweisen.':'Suche die sechs angezeigten Wörter. Sie stehen waagerecht von links nach rechts. Wähle jeweils Anfang und Ende.'));
   if(s)panel.append(button('Weiterspielen',()=>{screen='play';if(kind==='crossword')crosswordRevealEntry=true;nextFeedback='';notice=unsaved?notice:'';render();},'',true));
   let select;if(kind==='sudoku'){const label=el('label','Rätsel auswählen','field');select=el('select');select.id='games-level';select.setAttribute('aria-label','Rätsel auswählen');select.setAttribute('data-g-focus','sudoku-level');for(const [v,t]of [['1','Rätsel 1'],['2','Rätsel 2']]){const option=el('option',t);option.value=v;select.append(option);}select.value=String(nextLevel);select.addEventListener('change',()=>{nextLevel=Number(select.value);});label.append(select);panel.append(label);}
   const begin=button(s?'Neues Spiel starten':'Spiel starten',()=>{nextLevel=Number(select?.value||s?.level||1);return requestStart(nextLevel);},s?'secondary':'');begin.setAttribute('data-g-focus',kind+'-start');begin.disabled=dirty.has(kind);add(panel,begin,button('So geht das Spiel',showRules,'secondary',true),button('Zurück zu den Spielen',exitGame,'secondary',true));parent.append(panel);return;
  }
  const complete=s.winner!==null,turnStage=kind==='checkers'&&!complete?el('div','','games-checkers-turn'):parent;
  if(complete){const result=el('section','','games-simple-result');result.setAttribute('data-game-result',kind);add(result,el('h3',nextStatus(s)),el('p',kind==='sudoku'?'Alle 81 Felder sind richtig ausgefüllt.':kind==='checkers'?s.winner==='draw'?'80 Halbzüge nur mit Damen ohne Schlag.':'Die andere Seite hat keinen erlaubten Zug mehr.':kind==='ludo'?'Alle vier Figuren der gewinnenden Person stehen in der eigenen Zielspur.':kind==='crossword'?'Alle drei Antworten passen ins Gitter.':'Alle sechs Suchwörter sind gefunden.'));const replay=button('Noch einmal spielen',()=>requestStart(s.level),'');replay.setAttribute('data-g-focus',kind+'-replay');replay.disabled=dirty.has(kind);add(result,replay,button('Zurück zu den Spielen',exitGame,'secondary',true));if(dirty.has(kind))result.append(el('p','Dein Ergebnis ist noch nicht gespeichert. Bitte zuerst Speichern erneut versuchen.'));parent.append(result);}
  else{const status=el('p',nextStatus(s)+(nextFeedback&&!(kind==='sudoku'&&nextFeedback===sudokuNumberConflict)?' '+nextFeedback:''),'games-simple-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('data-g-focus','status');status.tabIndex=-1;turnStage.append(status);}
  if(kind==='ludo')renderLudo(parent,s);else renderBoard(turnStage,s);if(turnStage!==parent)parent.append(turnStage);toolbar(parent,complete);
 }
 function renderBoard(parent,s){const width=size[kind]||3,board=el('div','',`games-board games-cols-${width} games-${kind}`);board.setAttribute('role','group');board.setAttribute('aria-label',GAME_INFO[kind].name+' Spielfeld');
  if(kind==='connect4'){const cols=el('div','','games-board games-cols-7');for(let c=0;c<7;c++){const b=button(`In Spalte ${c+1}`,()=>perform({column:c}));b.disabled=s.winner!==null||s.board[c]!==0;cols.append(b);}const wrap=el('div');add(wrap,cols,board);s.board.forEach((v,i)=>{const cell=el('div',v===1?'●':v===2?'▲':'·','games-display-cell');cell.setAttribute('role','img');cell.setAttribute('aria-label',`Zeile ${Math.floor(i/7)+1}, Spalte ${i%7+1}: ${v===1?'Kreis':v===2?'Dreieck':'frei'}`);board.append(cell);});boardFrame(parent,wrap);const label=el('label','Stein einwerfen: Spalte','field'),select=el('select');select.setAttribute('aria-label',label.textContent);for(let c=1;c<=7;c++){const option=el('option',String(c));option.value=String(c);select.append(option);}select.value='1';label.append(select);const throwButton=button('In diese Spalte werfen',()=>perform({column:Number(select.value)-1}));throwButton.disabled=s.winner!==null;add(parent,label,throwButton);return;}
  if(kind==='crossword'){
   const layout=el('div','','games-crossword-layout'),frame=el('div','','games-crossword-frame'),clues=el('div','','games-crossword-clues');
   const direction=w=>{const cells=w.cells,step=cells[1]-cells[0],valid=cells.length>1&&cells.every(c=>Number.isInteger(c)&&c>=0&&c<25)&&cells.every((c,j)=>j===0||c-cells[j-1]===step);if(valid&&Math.abs(step)===1&&cells.every(c=>Math.floor(c/5)===Math.floor(cells[0]/5)))return `waagerecht (${step>0?'links nach rechts':'rechts nach links'})`;if(valid&&Math.abs(step)===5&&cells.every(c=>c%5===cells[0]%5))return `senkrecht (${step>0?'oben nach unten':'unten nach oben'})`;return 'gespeicherter Verlauf';};
   const starts=new Map();s.words.forEach((w,i)=>{const cell=w.cells[0];if(!starts.has(cell))starts.set(cell,[]);starts.get(cell).push(i+1);});
   const used=new Set(s.words.flatMap(w=>w.cells));s.board.forEach((v,i)=>{const cell=el('div','','games-display-cell'+(!used.has(i)?' games-block':''));if(used.has(i)){cell.append(el('span',v||'·','games-crossword-letter'));const numbers=starts.get(i);if(numbers)cell.append(el('span',numbers.join(', '),'games-crossword-start'));cell.setAttribute('role','img');cell.setAttribute('aria-label',`Zeile ${Math.floor(i/5)+1}, Spalte ${i%5+1}: ${v||'leer'}${numbers?`, Start für Wort ${numbers.join(' und ')}`:''}`);}board.append(cell);});
   add(frame,el('p','Die Zahlen im Gitter zeigen den Wortanfang.','muted'),board);add(layout,frame,clues);parent.append(layout);
   s.words.forEach((w,i)=>{
    const solved=s.solved.includes(i),form=el('div','','card stack'),label=el('label',`${i+1}. ${direction(w)}: ${w.clue} (${w.answer.length} Buchstaben)`,'field'),input=el('input');
    input.type='text';input.maxLength=w.answer.length;input.autocomplete='off';input.setAttribute('aria-label',label.textContent);input.setAttribute('data-g-focus',`crossword-input-${i}`);input.value=solved?w.answer:crosswordDrafts[i]??'';input.readOnly=solved;
    const active=()=>live()&&!session.busy&&kind==='crossword'&&screen==='play'&&current()===s&&!solved;
    input.addEventListener('input',()=>{if(active())crosswordDrafts[i]=input.value;});
    const submit=target=>{if(!active())return;crosswordDrafts[i]=input.value;claim(token(target));return perform({word:i,value:input.value});};
    const check=button(solved?'Wort gelöst ✓':'Wort prüfen',()=>submit(check));check.setAttribute('data-g-focus',`crossword-check-${i}`);
    input.addEventListener('keydown',event=>{if(event.key!=='Enter'||event.isComposing||event.repeat)return;event.preventDefault();return submit(input);});
    label.append(input);add(form,label,check);clues.append(form);
   });return;
  }
  const legal=kind==='chess'&&selected!==null?legalChess(s).filter(m=>m.from===selected):kind==='checkers'&&selected!==null?checkersMoves(s).filter(m=>m.from===selected):[];
  const foundCells=kind==='wordsearch'?new Set(s.words.filter(w=>s.found.includes(w.text)).flatMap(w=>w.cells)):new Set();
  s.board.forEach((v,i)=>{
   const coordinate=`Zeile ${Math.floor(i/width)+1}, Spalte ${i%width+1}`;let text='',label='',cls='',handler;
   if(kind==='tictactoe'){text=v===1?'×':v===2?'○':'';label=`${coordinate}: ${v===1?'Kreuz':v===2?'Kreis':'frei'}`;handler=()=>perform({index:i});}
   if(kind==='numbers'){text=v?String(v):'frei';label=`${coordinate}: ${v||'freies Feld'}`;handler=()=>perform({index:i});}
   if(kind==='sudoku'){text=v?String(v):'·';label=`${coordinate}: ${v||'leer'}${s.givens[i]?', vorgegeben':''}`;cls=s.givens[i]?'games-given':'';if(i%9===2||i%9===5)cls+=' games-block-right';if(Math.floor(i/9)===2||Math.floor(i/9)===5)cls+=' games-block-bottom';handler=()=>{if(s.givens[i])return nextMessage('Diese Zahl ist vorgegeben. Wähle ein freies Feld.');selected=i;nextMessage('');revealSudokuStage();};}
   if(kind==='chess'||kind==='checkers'){
    const cell=`${'abcdefgh'[i%8]}${8-Math.floor(i/8)}`;cls=(Math.floor(i/8)+i%8)%2?'games-dark':'games-light';if(legal.some(m=>m.to===i))cls+=' games-legal';
    if(kind==='chess'){text=pieces[v.toLowerCase()]||'';label=`${cell}: ${v?`${v===v.toUpperCase()?'Weiß':'Schwarz'} ${pieceNames[v.toUpperCase()]}`:'frei'}`;}
    else{text=v?(Math.abs(v)===2?'D':v>0?'○':'●'):'';label=`${cell}: ${v?`${v>0?'Weiß':'Schwarz'} ${Math.abs(v)===2?'Dame':'Stein'}`:'frei'}`;if(v)cls+=v>0?' games-white-stone':' games-black-stone';}
    handler=()=>{if(kind==='chess'){if(session.busy||pendingPromotion||s!==current()||s.winner!==null||s.turn!==chessHumanSide(s))return;const own=v&&(v===v.toUpperCase()?1:-1)===chessHumanSide(s);if(own){selected=i;notice=`Figur auf ${cell} gewählt. Jetzt ein markiertes Ziel wählen.`;chessRevealBoard=true;render();return;}if(selected!==null)return requestChessMove(s,selected,i);announce('Wähle zuerst eine eigene Figur.');render();return;}if(Math.sign(v)===s.turn){if(!checkersMoves(s).some(m=>m.from===i))return nextMessage(s.chain!==null?'Springe mit derselben Figur weiter.':'Diese Figur kann jetzt nicht ziehen. Schlagen ist Pflicht, wenn ein Sprung möglich ist.');selected=i;nextMessage(`Figur auf ${cell} gewählt. Tippe ein markiertes Ziel an.`);}else if(selected!==null){return perform({from:selected,to:i});}else nextMessage('Wähle zuerst eine eigene bewegliche Figur.');};
   }
   if(kind==='memory'){const visible=s.open.includes(i)||s.matches.includes(i);text=visible?pictures[v]:'?';label=`Karte ${i+1}: ${visible?memory[v]:'verdeckt'}${s.matches.includes(i)?', Paar gefunden':''}`;cls=s.matches.includes(i)?'games-found':'';handler=()=>perform({index:i});}
   if(kind==='wordsearch'){text=v;label=`${coordinate}: ${v}${foundCells.has(i)?', gefunden':''}`;cls=foundCells.has(i)?'games-found':'';handler=()=>{if(selected===null){selected=i;nextMessage('');}else return perform({from:selected,to:i});};}
   const b=square(board,i,text,label,handler,cls);if(s.winner!==null||(kind==='chess'&&pendingPromotion))b.disabled=true;
  });let sudokuStage=null;if(kind==='chess'){const wrap=el('div','','games-chess-wrap');wrap.append(board);parent.append(wrap);}else if(kind==='sudoku'){sudokuStage=el('div','','games-sudoku-stage');sudokuStage.append(board);}else if(nextGame(kind)){parent.append(board);}else{boardFrame(parent,board);cellAlternative(parent,board,width,s.winner!==null);}
  if(kind==='chess'&&pendingPromotion){const pending=pendingPromotion,panel=el('section','','card stack games-promotion');panel.setAttribute('data-games-promotion','');panel.setAttribute('aria-label','Bauernumwandlung');panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();cancelPromotion();return;}if(event.key!=='Tab'||!panel.querySelectorAll)return;const controls=[...panel.querySelectorAll('button:not(:disabled)')];if(event.shiftKey&&doc.activeElement===controls[0]){event.preventDefault();controls.at(-1)?.focus();}else if(!event.shiftKey&&doc.activeElement===controls.at(-1)){event.preventDefault();controls[0]?.focus();}});add(panel,el('h3','Welche Figur möchtest du?'),el('p','Dein Bauer erreicht die letzte Reihe. Wähle eine Figur. Erst dann wird der Zug gespielt.'));const choices=el('div','','games-promotion-choices');for(const [piece,name]of [['Q','Dame'],['R','Turm'],['B','Läufer'],['N','Springer']]){const choice=button(name,()=>{if(pendingPromotion!==pending||current()!==pending.state||kind!=='chess'||screen!=='play')return;pendingPromotion=null;return perform({from:pending.from,to:pending.to,promotion:piece});});choice.setAttribute('data-promotion-piece',piece);choices.append(choice);}add(panel,choices,button('Abbrechen',()=>{if(pendingPromotion!==pending)return;cancelPromotion();},'secondary',true));parent.append(panel);} 
  if(kind==='sudoku'&&s.winner===null){const conflict=nextFeedback===sudokuNumberConflict,prompt=el('p',conflict?nextFeedback:selected===null?'1. Wähle ein freies Feld.':'2. Wähle die Zahl für das markierte Feld.');if(conflict)prompt.setAttribute('role','status');sudokuStage.append(prompt);const numbers=el('div','','games-number-buttons');for(let n=1;n<=9;n++){const b=button(String(n),()=>selected!==null?perform({index:selected,value:n}):undefined);b.disabled=selected===null||s.winner!==null;numbers.append(b);}const clear=button('Löschen',()=>perform({index:selected,value:0}));clear.disabled=selected===null||s.winner!==null;numbers.append(clear);sudokuStage.append(numbers);parent.append(sudokuStage);}
  if(kind==='wordsearch'){const list=el('ul','','games-word-list');for(const w of s.words)list.append(el('li',`${s.found.includes(w.text)?'✓ ':''}${w.text}`));parent.insertBefore(list,board);if(s.winner===null){const cancel=button('Auswahl aufheben',()=>{selected=null;nextMessage('');});cancel.disabled=selected===null;parent.append(cancel);}}
 }
 function renderLudo(parent,s){
  const finished=s.winner!==null,allowed=ludoMoves(s),choose=(t,j)=>{if(t!==s.turn)return nextMessage('Die andere Person ist am Zug.');if(s.die===null)return nextMessage('Bitte zuerst würfeln. Erst danach eine Figur wählen.');if(!allowed.includes(j))return nextMessage(s.pieces[t][j]<0?'Aus dem Haus geht es nur mit einer 6. Wähle eine andere Figur.':'Diese Figur kann nicht ziehen: Ziel belegt oder Wurf passt nicht genau. Wähle eine markierte Figur.');return perform({piece:j});};
  if(!finished){const roll=button('Würfeln',()=>perform({}),'');roll.setAttribute('data-g-focus','ludo-roll');roll.disabled=s.die!==null;parent.append(roll);}
  const guide=el('p','Die Feldnummern zeigen die Laufrichtung: aufsteigend, nach 40 folgt 1. Blau B startet auf 1, Orange O auf 21. Nach einer ganzen Runde geht es in die eigene Zielspur.','games-ludo-guide');
  const track=el('div','','games-ludo-track games-ludo-route');track.setAttribute('role','group');track.setAttribute('aria-label','Gemeinsame Laufstrecke: 40 Felder, aufsteigende Feldnummern');
  for(let i=0;i<40;i++){const ps=[];s.pieces.forEach((a,t)=>a.forEach((p,j)=>{if(p>=0&&p<40&&(p+t*20)%40===i)ps.push({t,j});}));const active=ps.find(p=>p.t===s.turn&&allowed.includes(p.j)),cell=active&&!finished?button('',()=>choose(active.t,active.j),'games-track-cell games-track-movable'):el('div','','games-track-cell');cell.setAttribute('data-ludo-field',String(i+1));if(!active||finished)cell.setAttribute('role','img');cell.setAttribute('aria-label',`Feld ${i+1}${i===0?', Start Blau':i===20?', Start Orange':''}: ${ps.length?ps.map(p=>`${p.t===0?'Blau B':'Orange O'}${p.j+1}`).join(', '):'frei'}${active?', kann ziehen':''}`);cell.append(el('span',String(i+1),'games-track-number'));for(const p of ps)cell.append(el('span',`${p.t===0?'B':'O'}${p.j+1}`,'games-ludo-token games-ludo-'+p.t));if(i===0||i===20)cell.append(el('span',i===0?'B →':'O →','games-track-start'));track.append(cell);}
  const players=el('div','','games-ludo-players');
  for(let t=0;t<2;t++){const card=el('section','',`card games-ludo-player${!finished&&s.turn===t?' is-turn':''}`);card.append(el('h3',`Person ${t+1} · ${t===0?'Blau B':'Orange O'}${!finished&&s.turn===t?' · am Zug':''}`));const figures=el('div','','games-ludo-figures');s.pieces[t].forEach((p,j)=>{const pos=p<0?'im Haus':p>=40?`Ziel ${p-39}`:`Feld ${(p+t*20)%40+1}`,can=!finished&&s.turn===t&&allowed.includes(j),b=button('',()=>choose(t,j),`games-ludo-figure games-ludo-${t}${can?' can-move':''}`);b.setAttribute('aria-label',`${t===0?'Blau B':'Orange O'}${j+1}: ${pos}${can?', kann ziehen':''}`);b.setAttribute('data-g-focus',`ludo-piece-${t}-${j}`);add(b,el('span',`${t===0?'B':'O'}${j+1}`,'games-ludo-figure-name'),el('span',pos));b.disabled=finished||s.turn!==t;figures.append(b);});card.append(figures);card.append(el('p',`Zielspur: ${[40,41,42,43].map(v=>`${v-39}: ${s.pieces[t].some(p=>p===v)?'✓':'frei'}`).join(' · ')}`));players.append(card);}parent.append(players,guide,track);
 }
 function chessResult(s){
  if(kind!=='chess'||s.winner===null)return;
  const opener=el('button','Ergebnis anzeigen','button secondary');opener.type='button';opener.setAttribute('data-games-readonly','');opener.addEventListener('click',()=>{if(disposed||kind!=='chess'||screen!=='play'||current()!==s)return;dismissedResult=null;render();});opener.setAttribute('data-g-focus','result');root.append(opener);
  if(dismissedResult===s)return;
  const dialog=el('dialog','','games-result');resultDialog=dialog;dialog.setAttribute('aria-label','Schachergebnis');dialog.setAttribute('aria-modal','true');
  const live=()=>!disposed&&resultDialog===dialog&&current()===s&&kind==='chess'&&screen==='play';
  const dismiss=()=>{if(!live())return;dismissedResult=s;claim('result');ignoreActive=true;render();};
  dialog.append(el('h2',winnerText(s)));
  const saving=session.busy,blocked=saving||dirty.has('chess');
  const message=el('p',saving?'Der Spielstand wird gespeichert. Bitte kurz warten.':dirty.has('chess')?'Dein letzter Spielstand ist nicht gespeichert. Bitte diese Seite geöffnet lassen und Speichern erneut versuchen.':'Spielstand gespeichert.','games-result-save');message.setAttribute('role','status');dialog.append(message);
  const replay=button('Neues Spiel',()=>{if(!live()||session.busy||dirty.has('chess'))return;return start(s.level);},'');replay.disabled=blocked;dialog.append(replay);
  if(dirty.has('chess')){const retry=button('Speichern erneut versuchen',()=>live()?retrySaves():undefined);retry.disabled=saving;dialog.append(retry);}
  const close=el('button','Brett ansehen · Zug zurück','button secondary');close.type='button';close.setAttribute('data-games-readonly','');close.addEventListener('click',dismiss);dialog.append(close);
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  dialog.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const controls=[...dialog.querySelectorAll('button:not(:disabled)')];const first=controls[0],last=controls.at(-1);if(event.shiftKey&&doc.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&doc.activeElement===last){event.preventDefault();first?.focus();}});
  root.append(dialog);dialog.showModal?.();if(replay.disabled){message.tabIndex=-1;message.focus({preventScroll:true});dialog.scrollTop=0;}else replay.focus();
 }
 function render(){if(!live()){session.refresh();return;}captureFocus();rendering=true;resultDialog?.close?.();resultDialog=null;if(screen!=='play'||confirming||abandoning)pendingPromotion=null;root.setAttribute('data-games-kind',screen==='menu'?'menu':kind);root.toggleAttribute('data-chess-focused',kind==='chess'&&screen==='play'&&!!current()&&readable('chess')&&!confirming&&!abandoning);root.replaceChildren();try{
  if(abandoning){const name=GAME_INFO[abandoning.kind].name,panel=el('section','','card stack'),returnFocus=abandoning.returnFocus;add(root,heading('Spiele'));if(notice)root.append(el('p',notice,'notice'));add(panel,el('h3','Spielstand wirklich beenden?'),el('p',`Der gespeicherte Stand von ${name} wird gelöscht. Andere Spiele bleiben erhalten.`),button('Ja, Spielstand beenden',confirmAbandon,'danger'),button('Abbrechen, weiterspielen',()=>{abandoning=null;claim(returnFocus);ignoreActive=true;render();},'secondary',true));root.append(panel);return;}
  if(screen==='menu'){
  add(root,heading('Spiele'),el('p','Zehn Spiele. Ohne Zeitdruck, ohne Werbung. Wähle ein Spiel und lies bei Bedarf die Regeln.'));if(notice)root.append(el('p',notice,'notice'));
  if(unsaved)root.append(button('Speichern erneut versuchen',retrySaves));
  const running=KINDS.filter(k=>readable(k)&&states[k]&&states[k].winner===null);
  if(running.length){const section=el('section','','games-running');section.setAttribute('role','region');section.setAttribute('aria-label','Laufende Spiele');section.setAttribute('data-games-running','');add(section,el('h3','Laufende Spiele'),el('p','Hier kannst du deine begonnenen Spiele direkt fortsetzen oder einen nicht mehr benötigten Spielstand bewusst beenden.','muted'));const list=el('div','','games-running-list');for(const k of running){const item=el('article','','games-running-item');item.setAttribute('data-running-game',k);add(item,el('span',GAME_INFO[k].symbol,'games-icon'),el('h4',GAME_INFO[k].name),el('p',savedGameSummary(k,states[k])+(dirty.has(k)?' Speicherung noch offen.':'')),button(`${GAME_INFO[k].name} fortsetzen`,()=>resumeRunning(k)),abandonButton(k,`Spielstand beenden: ${GAME_INFO[k].name}`));list.append(item);}section.append(list);root.append(section);}
  const menu=el('div','','grid');for(const k of KINDS){const card=el('section','','card stack');const b=button(GAME_INFO[k].name,()=>{kind=k;screen='intro';selected=null;confirming=null;if(k==='memory')memoryLevel=current()?.level||1;if(simpleGame(k)){simpleLevel=current()?.level||1;simpleFeedback='';}if(nextGame(k)){nextLevel=current()?.level||1;nextFeedback='';}if(k==='chess')chessDraft={level:current()?.level||1,humanColor:current()&&chessHumanSide(current())===-1?'black':'white'};if(['connect4','tictactoe'].includes(k)&&current()?.winner!==null){claim(k+'-replay');ignoreActive=true;simpleRevealResult=k;}if(['memory','sudoku','crossword','wordsearch'].includes(k)&&current()?.winner!==null){claim(k+'-replay');ignoreActive=true;puzzleRevealResult=k;}render();},'',true);b.setAttribute('data-game',k);add(card,el('span',GAME_INFO[k].symbol,'games-icon'),b,el('p',GAME_INFO[k].mode));if(!readable(k))card.append(el('p',loads[k]?.status==='invalid'?'Gespeicherter Spielstand nicht lesbar · bleibt unverändert':'Spielstand gerade nicht erreichbar · bitte erneut laden','notice'));else if(states[k])card.append(el('p',dirty.has(k)||session.busy?'Spielstand im Speicher · Speicherung noch offen':states[k].winner!==null?'Abgeschlossen · neu spielen möglich':'Gespeicherter Spielstand vorhanden','muted'));menu.append(card);}root.append(menu);return;
  }
  add(root,heading(GAME_INFO[kind].name));if(kind!=='chess'&&kind!=='memory'&&!reducedGame(kind))root.append(el('p',GAME_INFO[kind].mode));if(kind==='chess'&&current()&&screen!=='play')root.append(el('p',`Gespeicherte Partie: Du spielst ${chessHumanSide(current())===-1?'Schwarz':'Weiß'} · Stufe ${current().level}.`));if(notice&&!(kind==='chess'&&screen==='play'&&!unsaved&&notice.startsWith('Figur auf '))&&!(kind==='chess'&&current()&&[statusText(current()),'Neues Spiel begonnen. '+statusText(current())].includes(notice))&&((kind!=='memory'&&!reducedGame(kind))||unsaved||!readable(kind)))root.append(el('p',notice,'notice'));if(unsaved)root.append(button('Speichern erneut versuchen',retrySaves));
  if(!readable(kind)){
   const status=loads[kind]?.status;
   const text=status==='loading'?'Dein Spielstand wird geladen. Bitte kurz warten.':status==='invalid'?'Dein gespeicherter Spielstand ist nicht lesbar. Er bleibt unverändert.':status==='conflict'?'Ein anderes Fenster hat diesen Spielstand geändert. Deine hiesigen Züge sind nicht gespeichert.':'Dein Spiel konnte gerade nicht geladen werden. Dein gespeicherter Spielstand bleibt unverändert.';
   const warning=el('p',text,'notice');warning.setAttribute('role','alert');root.append(warning);
   if(reloadConfirm===kind){const panel=el('section','','card stack');add(panel,el('h3','Nicht gespeicherte Züge verwerfen?'),el('p','Erst nach erfolgreichem Laden ersetzt die gespeicherte Partie deine hier offenen Züge.'),button('Ja, gespeicherte Partie laden',()=>retryLoad(kind,true),'danger'),button('Abbrechen',()=>{reloadConfirm=null;render();},'secondary',true));root.append(panel);}
   else{const retry=button('Spielstand erneut laden',()=>retryLoad(kind),'',true);retry.disabled=status==='loading';root.append(retry);}
   if(!hosted)root.append(button('Beenden',exitGame,'secondary',true));return;
  }
  if(confirming){const panel=el('section','','card stack');add(panel,el('h3','Wirklich neu beginnen?'),el('p','Der bisherige Spielstand dieses Spiels wird ersetzt.'+(kind==='chess'?` Neues Spiel: Du spielst ${confirming.humanColor==='black'?'Schwarz':'Weiß'}, Stufe ${confirming.level}.`:'')),button('Ja, neu beginnen',()=>start(confirming.level,confirming.humanColor),'danger'),button('Abbrechen',()=>{confirming=null;render();},'secondary',true));root.append(panel);return;}
  if(kind==='chess'){renderChess(root);return;}
  if(kind==='memory'){renderMemory(root);return;}
  if(simpleGame(kind)){renderSimple(root);return;}
  if(nextGame(kind)){renderNext(root);return;}
  if(screen==='intro'||screen==='rules'){
   add(root,button('So geht das Spiel',showRules,'secondary',true),button(current()?'Weiterspielen':'Spiel starten',()=>current()?(screen='play',notice=hosted&&(session.busy||unsaved)?notice:'',dismissedResult=null,render()):kind==='chess'?start(chessDraft.level,chessDraft.humanColor):start(),'',!!current()));if(screen==='rules')rules(root);options(root);if(!hosted||screen==='rules')root.append(button('Beenden',exitGame,'secondary',true));return;
  }
  const s=current();const stateStatus=el('p',statusText(s),'games-state');stateStatus.tabIndex=-1;stateStatus.setAttribute('data-g-focus','status');root.append(stateStatus);if(kind==='chess'){root.append(el('p',`Du: ${chessHumanSide(s)===-1?'Schwarz · Computer: Weiß':'Weiß · Computer: Schwarz'}. Schwarze Figuren stehen oben; die Brettansicht bleibt unverändert.`));if(s.winner===null&&s.turn!==chessHumanSide(s))root.append(button('Computerzug spielen',()=>resumeChessComputerTurn(s)));}toolbar(root);if(kind==='ludo')renderLudo(root,s);else renderBoard(root,s);options(root);
  chessResult(s);
 }finally{
  // Persistence owns one global mutation lock. Project it even on early-return screens.
  // Only identity-fenced result viewing/dismissal stays available during a save.
  if(session.busy){const controls=root.all?root.all().filter(e=>['BUTTON','SELECT','INPUT'].includes(e.tagName)):root.querySelectorAll('button,select,input');for(const control of controls)if(control.getAttribute('data-games-readonly')===null)control.disabled=true;
   const status=el('p',kind==='chess'&&chessPhase==='thinking'?'Der Computer überlegt. Dein letzter Zug ist gespeichert.':'Speicherung läuft. Bitte kurz warten.','notice');status.setAttribute('role','status');status.setAttribute('data-games-busy','');status.tabIndex=-1;root.append(status);
  }
  const activeGame=Boolean(session.busy||dirty.size||(kind&&current()?.winner===null&&(screen==='play'||(screen==='rules'&&rulesOrigin==='play')))||crosswordDrafts.some(value=>value));
  ctx.setUpdateActivity?.('game',activeGame);
  syncBack();finishFocus();rendering=false;
  if(memoryRevealEntry){
   if(kind!=='memory'||screen!=='play')memoryRevealEntry=false;
   else if(!session.busy){
    memoryRevealEntry=false;
    const view=doc.defaultView,entered=current();
    if(hosted&&view?.matchMedia?.('(max-width: 480px)').matches)view.requestAnimationFrame(()=>{
     if(!live()||kind!=='memory'||screen!=='play'||current()!==entered)return;
     const status=root.querySelector('.games-memory-status'),card=root.querySelector('.games-memory-card');
     const nav=doc.querySelector('.site-header > nav')?.getBoundingClientRect();
     if(!status||!card||!nav)return;
     const top=status.getBoundingClientRect().top,bottom=card.getBoundingClientRect().bottom;
     if(top<nav.bottom||bottom>view.innerHeight)view.scrollBy({top:top-nav.height-8,behavior:'instant'});
    });
   }
  }
  if(crosswordRevealEntry){
   if(kind!=='crossword'||screen!=='play')crosswordRevealEntry=false;
   else if(!session.busy){
    crosswordRevealEntry=false;
    const view=doc.defaultView;
    if(hosted&&view?.matchMedia?.('(max-width: 480px)').matches){
     const clue=root.querySelector('.games-crossword-clues input:not([readonly]):not(:disabled)')?.closest('.card');
     const nav=doc.querySelector('.site-header > nav');
     if(clue&&nav)view.requestAnimationFrame(()=>{
      if(!live()||!clue.isConnected)return;
      const rect=clue.getBoundingClientRect(),header=nav.getBoundingClientRect();
      if(rect.top<header.bottom||rect.bottom>view.innerHeight)view.scrollBy({top:rect.top-header.height-8,behavior:'instant'});
     });
    }
   }
  }
  if(checkersRevealTurn&&!session.busy&&kind==='checkers'&&screen==='play'){
   checkersRevealTurn=false;
   const reveal=()=>{const stage=root.querySelector?.('.games-checkers-turn');if(!stage)return;const rect=stage.getBoundingClientRect?.(),height=doc.defaultView?.innerHeight||0,navBottom=Math.max(0,...[...(doc.querySelectorAll?.('.site-header > nav, nav')||[])].map(node=>node.getBoundingClientRect?.().bottom||0));if(rect&&height&&(rect.top<navBottom||rect.bottom>height))stage.scrollIntoView?.({block:'center',behavior:'instant'});};
   if(doc.defaultView?.requestAnimationFrame)doc.defaultView.requestAnimationFrame(reveal);else reveal();
  }
  if(connect4RevealTurn&&!session.busy&&kind==='connect4'&&screen==='play'){
   connect4RevealTurn=false;
   const reveal=()=>{const stage=root.querySelector?.('.games-connect4-turn');if(!stage)return;const rect=stage.getBoundingClientRect?.(),height=doc.defaultView?.innerHeight||0,navBottom=Math.max(0,...[...(doc.querySelectorAll?.('.site-header > nav, nav')||[])].map(node=>node.getBoundingClientRect?.().bottom||0));if(rect&&height&&(rect.top<navBottom||rect.bottom>height))stage.scrollIntoView?.({block:'center',behavior:'instant'});};
   if(doc.defaultView?.requestAnimationFrame)doc.defaultView.requestAnimationFrame(reveal);else reveal();
  }
  if(simpleRevealResult&&!session.busy&&kind===simpleRevealResult){
   const revealedKind=simpleRevealResult;simpleRevealResult=null;
   const reveal=()=>{const stage=root.querySelector?.(`[data-game-result="${revealedKind}"]`),view=doc.defaultView;if(!stage||!view)return;const rect=stage.getBoundingClientRect?.(),height=view.innerHeight||0,navBottom=Math.max(0,...[...(doc.querySelectorAll?.('.site-header > nav, nav')||[])].map(node=>node.getBoundingClientRect?.().bottom||0));if(rect&&height&&(rect.top<navBottom||rect.bottom>height))stage.scrollIntoView?.({block:'center',behavior:'instant'});};
   if(doc.defaultView?.requestAnimationFrame)doc.defaultView.requestAnimationFrame(reveal);else reveal();
  }
  if(puzzleRevealResult&&!session.busy&&kind===puzzleRevealResult){
   const revealedKind=puzzleRevealResult;puzzleRevealResult=null;
   const reveal=()=>{const stage=root.querySelector?.(`[data-game-result="${revealedKind}"]`),view=doc.defaultView;if(!stage||!view)return;const rect=stage.getBoundingClientRect?.(),height=view.innerHeight||0,navBottom=Math.max(0,...[...(doc.querySelectorAll?.('.site-header > nav, nav')||[])].map(node=>node.getBoundingClientRect?.().bottom||0));if(rect&&height&&(rect.top<navBottom||rect.bottom>height))stage.scrollIntoView?.({block:'center',behavior:'instant'});};
   if(doc.defaultView?.requestAnimationFrame)doc.defaultView.requestAnimationFrame(reveal);else reveal();
  }
 }
 }
 render();return ()=>{ctx.setUpdateActivity?.('game',false);disposed=true;chessTurns.dispose();backIdentity=null;releaseBack?.();releaseBack=null;relinquish();for(const [target,type,fn]of listeners)target?.removeEventListener?.(type,fn,true);pendingPromotion=null;resultDialog?.close?.();resultDialog?.remove?.();resultDialog=null;};
}
