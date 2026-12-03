import {KINDS} from './games-domain.mjs';
import {validSaved} from './games-validation.mjs';

const same=(left,right)=>JSON.stringify(left)===JSON.stringify(right);

export async function abandonSavedGame(store,kind,expected){
 if(!KINDS.includes(kind))throw new Error('games-kind-invalid');
 if(!validSaved(expected,kind))throw new Error('games-state-invalid');
 if(!store||typeof store.update!=='function')throw new Error('games-store-invalid');
 const key=`games.v1.${kind}`;
 await store.update(key,before=>{
  if(!same(before,expected))throw new Error('games-slot-changed');
  return null;
 },null);
 return true;
}
