export const PERSONAL_WORDS_KEY='words.personal.v1';
const exactKeys=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(key=>Object.hasOwn(value,key));
const validText=(value,max)=>typeof value==='string'&&value.length>0&&value.length<=max&&value.trim().length>0;
export function validPersonalWords(value){
  return exactKeys(value,['version','items'])&&value.version===1&&Array.isArray(value.items)&&value.items.length<=100&&new Set(value.items.map(item=>item?.id)).size===value.items.length&&value.items.every(item=>exactKeys(item,['id','word','meaning'])&&typeof item.id==='string'&&/^personal-[0-9a-f-]{36}$/u.test(item.id)&&validText(item.word,120)&&validText(item.meaning,4000));
}
