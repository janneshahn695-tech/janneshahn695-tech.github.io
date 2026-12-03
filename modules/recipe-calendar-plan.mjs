import {validDate} from './calendar-domain.mjs';
const bounded=(value,max)=>typeof value==='string'&&value.length>0&&value.length<=max;
const validPortions=value=>value===null||(Number.isInteger(value)&&value>=1&&value<=100);

export function recipePlanFromEvent(event){
  const plan=event?.recipePlan;
  if(!plan||typeof plan!=='object'||Array.isArray(plan))return null;
  if(Object.keys(plan).length!==4||plan.version!==1||!bounded(plan.recipeId,180)||!bounded(plan.recipeTitle,120)||!validPortions(plan.portions))return null;
  return {version:1,recipeId:plan.recipeId,recipeTitle:plan.recipeTitle,portions:plan.portions};
}

export function recipeTargetFromNavigation(value){
  const plan=recipePlanFromEvent({recipePlan:value});
  return plan?{recipeId:plan.recipeId,recipeTitle:plan.recipeTitle,portions:plan.portions}:null;
}

export function recipeCalendarSeed(recipe,portions,date){
  if(!recipe||!bounded(recipe.id,180)||!bounded(recipe.title,120)||!validDate(date))return null;
  const selected=recipe.quantityMode==='source-literal'?null:portions;
  if(!validPortions(selected)||selected===null&&recipe.quantityMode!=='source-literal')return null;
  return {
    title:`${recipe.title} kochen`,date,time:'12:00',
    description:`Geplant aus dem Rezept „${recipe.title}“.`,kind:'appointment',recurrence:'none',until:'',reminder:60,
    recipePlan:{version:1,recipeId:recipe.id,recipeTitle:recipe.title,portions:selected}
  };
}
