import {UserFacingError} from '../feedback.js';

export const RECIPE_NOTES_KEY='recipes.notes.v1';
const id=value=>typeof value==='string'&&/^[a-z][a-z0-9-]{2,79}$/.test(value);
const note=value=>typeof value==='string'&&value.length<=4000&&value.trim().length>0;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function validRecipeNotes(value){
 return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===2&&value.version===1&&Array.isArray(value.items)&&value.items.length<=100&&value.items.every(row=>row&&typeof row==='object'&&!Array.isArray(row)&&Object.keys(row).length===2&&id(row.recipeId)&&note(row.text))&&new Set(value.items.map(row=>row.recipeId)).size===value.items.length);
}

export function recipeNotes(store,rows){
 const known=new Set(rows.map(row=>row.id));
 let durable={version:1,items:[]},current=durable,status='loading',error='';
 const snapshot=()=>structuredClone(current);
 const setFailure=(message)=>{error=message;return false;};
 async function load(){
  try{
   const value=await store.get(RECIPE_NOTES_KEY,{version:1,items:[]});
   if(!validRecipeNotes(value)){status='corrupt';return setFailure('Die gespeicherten Kochnotizen konnten nicht gelesen werden. Sie werden nicht überschrieben.');}
   durable=structuredClone(value);current=structuredClone(value);status='ready';error='';return true;
  }catch{
   status='failed';return setFailure('Die gespeicherten Kochnotizen sind gerade nicht erreichbar. Sie werden nicht überschrieben.');
  }
 }
 async function change(recipeId,transform){
  if(status!=='ready'||!known.has(recipeId))return false;
  try{
   const expected=structuredClone(durable);
   const next=await store.update(RECIPE_NOTES_KEY,old=>{
    if(!validRecipeNotes(old)||!same(old,expected))throw new UserFacingError('Die Kochnotizen wurden in einem anderen Fenster geändert. Bitte lade den Rezeptbereich oder die Seite neu.');
    const changed=transform(structuredClone(old));
    if(!validRecipeNotes(changed))throw new UserFacingError('Diese Kochnotiz kann so nicht gespeichert werden.');
    return changed;
   },{version:1,items:[]});
   durable=structuredClone(next);current=structuredClone(next);error='';return true;
  }catch(cause){return setFailure(cause instanceof UserFacingError?cause.message:'Die Kochnotiz konnte nicht gespeichert werden. Bitte versuche es erneut.');}
 }
 return {
  get status(){return status;},get error(){return error;},load,snapshot,
  visible(){return current.items.filter(row=>known.has(row.recipeId)).map(row=>structuredClone(row));},
  forRecipe(recipeId){return current.items.find(row=>row.recipeId===recipeId)?.text??'';},
  async save(recipeId,text){if(!note(text))return setFailure('Bitte schreibe zuerst eine Notiz mit höchstens 4.000 Zeichen.');return change(recipeId,state=>{const index=state.items.findIndex(row=>row.recipeId===recipeId);const row={recipeId,text};if(index<0){if(state.items.length>=100)throw new UserFacingError('Es können höchstens 100 Kochnotizen gespeichert werden.');state.items.push(row);}else state.items[index]=row;return state;});},
  async remove(recipeId){return change(recipeId,state=>({...state,items:state.items.filter(row=>row.recipeId!==recipeId)}));}
 };
}
