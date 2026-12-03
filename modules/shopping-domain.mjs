import {SHOPPING_KEY,UNDO_KEY,validShoppingList,validShoppingUndo,sameShoppingValue} from './shopping-state.mjs';
import {UserFacingError} from '../feedback.js';
export {SHOPPING_KEY,UNDO_KEY};
const conflict=()=>new UserFacingError('Der Einkaufszettel wurde inzwischen geändert. Es wurde nichts gelöscht. Bitte den Zettel neu öffnen und erneut auswählen.');
function checked(list){if(!validShoppingList(list))throw new UserFacingError('Der Einkaufszettel ist nicht lesbar. Es wurde nichts geändert.');return list;}
export function deleteShopping(state,request,id){
 const list=checked(state[SHOPPING_KEY]??[]),oldUndo=state[UNDO_KEY]??null;
 if(!validShoppingUndo(oldUndo)||!request||!['item','checked','all'].includes(request.kind)||!validShoppingList(request.rows)||!request.rows.length)throw conflict();
 const ids=new Set(request.rows.map(r=>r.id));
 const actual=request.kind==='all'?list:request.kind==='checked'?list.filter(r=>r.done):list.filter(r=>ids.has(r.id));
 if(request.kind==='item'&&request.rows.length!==1||!sameShoppingValue(actual,request.rows))throw conflict();
 const remaining=list.filter(r=>!ids.has(r.id));
 let nextId=null;const entries=[];
 for(let index=list.length-1;index>=0;index--){const row=list[index];if(ids.has(row.id))entries.push({index,nextId,row});else nextId=row.id;}
 const undo={version:1,id,entries:entries.reverse()};
 if(!validShoppingUndo(undo))throw conflict();
 return {[SHOPPING_KEY]:remaining,[UNDO_KEY]:undo};
}
export function undoShopping(state,id){
 const list=checked(state[SHOPPING_KEY]??[]),undo=state[UNDO_KEY];
 if(!validShoppingUndo(undo)||!undo||undo.id!==id)throw new UserFacingError('Dieses Löschen wurde bereits rückgängig gemacht oder ersetzt. Bitte den Einkaufszettel neu öffnen.');
 const ids=new Set(list.map(r=>r.id));if(undo.entries.some(e=>ids.has(e.row.id)))throw new UserFacingError('Eine gelöschte Zutat ist inzwischen wieder vorhanden. Es wurde nichts geändert. Bitte den Einkaufszettel neu öffnen.');
 const result=[...list];for(const e of undo.entries){const anchor=e.nextId===null?-1:result.findIndex(r=>r.id===e.nextId);result.splice(anchor<0?Math.min(e.index,result.length):anchor,0,e.row);}
 if(!validShoppingList(result))throw conflict();
 return {[SHOPPING_KEY]:result,[UNDO_KEY]:null};
}
export const shoppingKeys=[SHOPPING_KEY,UNDO_KEY];
