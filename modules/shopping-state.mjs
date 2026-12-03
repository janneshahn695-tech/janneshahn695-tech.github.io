// Pure shared consumer/backup shapes. No storage or browser dependencies.
export const SHOPPING_KEY='recipes.shopping';
export const UNDO_KEY='recipes.shopping.undo.v1';
const text=(v,max=400)=>typeof v==='string'&&v.length>0&&v.length<=max;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
// Missing source yield is explicit and limited to the individually reviewed work.
const validSourceYield=i=>Object.hasOwn(i,'yieldStatus')&&(i.yieldLiteral===null||i.yieldStatus==='source-not-stated')?i.recipeId==='wikibooks-de-72405'&&i.yieldLiteral===null&&i.yieldStatus==='source-not-stated':text(i.yieldLiteral,200);
export function validShoppingRow(i){return object(i)&&text(i.id)&&text(i.recipeId)&&text(i.recipeTitle,200000)&&text(i.name,200000)&&(i.kind==='source-literal'?(text(i.literal,2000)&&i.literal===i.name&&validSourceYield(i)&&!Object.hasOwn(i,'amount')&&!Object.hasOwn(i,'unit')&&!Object.hasOwn(i,'portions')):(!Object.hasOwn(i,'kind')&&['g','ml','Stück','TL','EL','Prise'].includes(i.unit)&&Number.isFinite(i.amount)&&i.amount>0&&Number.isInteger(i.portions)&&i.portions>=1&&i.portions<=100))&&typeof i.done==='boolean';}
export function validShoppingList(value){return Array.isArray(value)&&value.length<=20000&&value.every(validShoppingRow)&&new Set(value.map(i=>i.id)).size===value.length;}
export function validShoppingUndo(value){
 if(value===null)return true;
 if(!object(value)||Object.keys(value).sort().join(',')!=='entries,id,version'||value.version!==1||!text(value.id,180)||!Array.isArray(value.entries)||!value.entries.length||value.entries.length>20000)return false;
 let last=-1;const ids=new Set();
 return value.entries.every(e=>{if(!object(e)||Object.keys(e).sort().join(',')!=='index,nextId,row'||!Number.isInteger(e.index)||e.index<0||e.index>=20000||e.index<=last||!(e.nextId===null||text(e.nextId))||!validShoppingRow(e.row)||ids.has(e.row.id))return false;last=e.index;ids.add(e.row.id);return true;})&&value.entries.every(e=>e.nextId===null||!ids.has(e.nextId));
}
// A deletion inverse must be disjoint from the current list. Missing lists
// cannot authorize an inverse; null Undo remains compatible with absent lists.
export function validShoppingPair(list,undo){return (list===undefined?undo===null:validShoppingList(list))&&validShoppingUndo(undo)&&(undo===null||!undo.entries.some(e=>list.some(row=>row.id===e.row.id)));}
// Semantic equality, independent of JSON property order; preserves all legacy fields.
export function sameShoppingValue(a,b){if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const ak=Object.keys(a),bk=Object.keys(b);return ak.length===bk.length&&ak.every(k=>Object.hasOwn(b,k)&&sameShoppingValue(a[k],b[k]));}
