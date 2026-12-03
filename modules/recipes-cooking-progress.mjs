import {setSessionFailure} from './session-warnings.mjs';

export const RECIPE_COOKING_PROGRESS_KEY='recipes.cooking-progress.v1';
const missing=Symbol('missing recipe cooking progress');
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));
const exact=(value,keys)=>object(value)&&Object.keys(value).length===keys.length&&keys.every(key=>Object.hasOwn(value,key));

export function recipeStepKey(step){
 return JSON.stringify([typeof step?.heading==='string'?step.heading:'',typeof step?.text==='string'?step.text:'',Array.isArray(step?.ingredientIds)?step.ingredientIds:[]]);
}

export function validRecipeCookingProgress(value){
 return value===null||(exact(value,['version','recipeId','portions','index','stepKey'])&&value.version===1&&typeof value.recipeId==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value.recipeId)&&(value.portions===null||(Number.isInteger(value.portions)&&value.portions>=1&&value.portions<=100))&&Number.isInteger(value.index)&&value.index>=0&&value.index<=10000&&typeof value.stepKey==='string'&&value.stepKey.length>0&&value.stepKey.length<=4000);
}

export function recipeCookingProgressForRows(value,rows){
 if(!validRecipeCookingProgress(value)||value===null||!Array.isArray(rows))return null;
 const recipe=rows.find(row=>row?.id===value.recipeId);
 if(!recipe||!Array.isArray(recipe.steps)||!recipe.steps.length)return null;
 if(recipe.quantityMode==='source-literal'){if(recipe.portions!==null||value.portions!==null)return null;}
 else if(!Number.isInteger(value.portions)||value.portions<1||value.portions>100)return null;
 const index=recipe.steps.findIndex(step=>recipeStepKey(step)===value.stepKey);
 return index<0?null:{recipe,portions:value.portions,index};
}

const sessions=new WeakMap();
export function recipeCookingProgress(store,rows){
 if(sessions.has(store))return sessions.get(store);
 const allowed=Array.isArray(rows)?new Set(rows.filter(row=>Array.isArray(row?.steps)&&row.steps.length).map(row=>row.id)):null;
 let status='unknown',record=null,pending=undefined,error='',loading=null,saving=null,conflicted=false;
 const api={
  get status(){return status;},get error(){return error;},get busy(){return Boolean(loading||saving);},
  snapshot(){return status==='ready'?(pending===undefined?record:pending):null;},
  load(){
   if(loading)return loading;
   const retained=conflicted?undefined:pending;status='loading';
   loading=(async()=>{try{const value=await store.get(RECIPE_COOKING_PROGRESS_KEY,missing);if(value!==missing&&!validRecipeCookingProgress(value)){status='corrupt';record=null;error='Der gespeicherte Kochfortschritt ist nicht lesbar. Er wurde nicht verändert. Du kannst Rezepte ansehen; neue Kochschritte werden vorerst nicht gespeichert.';return;}record=value===missing?null:value;if(record&&allowed&&(!allowed.has(record.recipeId)||!recipeCookingProgressForRows(record,rows))){status='retired';pending=undefined;error='Das gespeicherte Rezept oder der genaue Kochschritt ist in dieser App-Version nicht mehr verfügbar. Der alte Kochfortschritt wurde nicht verändert. Du kannst die übrigen Rezepte ansehen; neue Kochfortschritte werden vorerst nicht gespeichert.';return;}pending=retained!==undefined&&JSON.stringify(retained)!==JSON.stringify(record)?retained:undefined;status='ready';if(pending===undefined){error='';conflicted=false;setSessionFailure(store,RECIPE_COOKING_PROGRESS_KEY,null);}}catch{status='failed';record=null;pending=retained;error='Der Kochfortschritt konnte nicht geladen werden. Es wurde nichts verändert. Du kannst Rezepte ansehen; neue Kochschritte werden vorerst nicht gespeichert.';}finally{loading=null;}})();return loading;
  },
  remember(recipeId,portions,index,stepKey){const next={version:1,recipeId,portions,index,stepKey};if(status!=='ready'||conflicted||!recipeCookingProgressForRows(next,rows))return Promise.resolve();pending=next;return api.save();},
  async clear(recipeId){if(status!=='ready'||typeof recipeId!=='string')return false;const current=pending===undefined?record:pending;if(current&&current.recipeId!==recipeId)return false;conflicted=false;pending=null;await api.save();return status==='ready'&&!conflicted&&pending===undefined&&record===null;},
  save(){
   if(saving)return saving;if(status!=='ready'||pending===undefined)return Promise.resolve();
   saving=(async()=>{try{while(pending!==undefined){const next=pending,expected=record;record=await store.update(RECIPE_COOKING_PROGRESS_KEY,current=>{if(current===missing)current=null;if(!validRecipeCookingProgress(current))throw Error('Unlesbarer Kochfortschritt');if(JSON.stringify(current)!==JSON.stringify(expected))throw Error('Kochfortschritt inzwischen geändert');return next;},missing);if(pending===next)pending=undefined;}error='';conflicted=false;setSessionFailure(store,RECIPE_COOKING_PROGRESS_KEY,null);}catch(cause){conflicted=String(cause?.message||cause).includes('inzwischen geändert');error=conflicted?'Der Kochfortschritt wurde inzwischen an anderer Stelle geändert. Bitte öffne den Bereich Rezepte neu; der neuere Stand wird nicht überschrieben.':'Der aktuelle Kochfortschritt ist noch nicht gespeichert. Bitte öffne den Bereich Rezepte neu und lass die App geöffnet.';setSessionFailure(store,RECIPE_COOKING_PROGRESS_KEY,{route:'rezepte',label:'Zum Kochfortschritt',text:error});}finally{saving=null;}})();return saving;
  },
  retry(){if(status==='ready'&&conflicted){pending=undefined;return api.load();}return status==='ready'?api.save():api.load();}
 };
 sessions.set(store,api);return api;
}
