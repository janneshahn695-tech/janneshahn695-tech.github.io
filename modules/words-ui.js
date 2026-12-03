import {validateRecord} from '../backup.js';
// Small DOM helpers shared only by the two language modules; no HTML interpolation.
export function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (className) node.className = className;
  return node;
}
export function button(label, action, secondary=false) {
  const node=el('button',label,secondary?'button secondary':'button');
  node.type='button'; node.addEventListener('click',action); return node;
}
export function field(label, input) {
  const wrapper=el('label',null,'field'); wrapper.append(el('span',label),input); return wrapper;
}
export function css(name) {
  const id=`language-${name}-css`;
  if (!document.getElementById(id)) {
    const link=el('link'); link.id=id; link.rel='stylesheet'; link.href=new URL(`./${name}.css`,import.meta.url).href;
    document.head.append(link);
  }
}
export function idList(value, allowed) {
  return Array.isArray(value)? [...new Set(value.filter(id=>typeof id==='string' && allowed.has(id)))]:[];
}
export async function loadList(store,key,allowed,status) {
  try { return idList(await store.get(key,[]),allowed); }
  catch { status('Gespeicherte Liste konnte nicht geladen werden. Bitte später erneut versuchen.'); return []; }
}
// Optional membership expresses the displayed Add/Remove command. Omitting it
// retains the four-argument toggle API for existing callers.
export async function toggleStored(store,key,id,allowed,membership) {
  const committed=await store.update(key,old=> {
    // Validate the canonical preimage inside the existing atomic update. A
    // catalogue projection is for display only: historical IDs are still data.
    validateRecord(key,old);
    const include=membership===undefined?!old.includes(id):membership;
    return include?(old.includes(id)?old:[...old,id]):old.filter(item=>item!==id);
  },[]);
  // Explicit UI commands use update's transaction-confirmed result. Retain
  // the old read contract only for four-argument legacy toggle callers.
  return idList(membership===undefined?await store.get(key,[]):committed,allowed);
}
