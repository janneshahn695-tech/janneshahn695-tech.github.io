import {saveOwnText} from './texts-saved.mjs';

// One serial writer per own-text identity. The existing strict schema, revision
// checks and aggregate backup admission remain the only persistence boundary.
export function createTextDraft({store,snapshot,revision=0,onChange=()=>{},onCommit=()=>{}}){
  let current={...snapshot},edited=0,committed=0,durableRevision=revision;
  let running=null,failure=null;
  const state=()=>({snapshot:{...current},revision:durableRevision,dirty:edited!==committed,busy:!!running,error:failure});
  const notify=()=>onChange(state());
  async function drain(){
    while(edited!==committed){
      const target=edited,value={...current};
      try{
        const collection=await saveOwnText(store,value,durableRevision);
        durableRevision=collection.items.find(item=>item.id===current.id).revision;
        committed=target;onCommit(collection);
      }catch(error){failure=error;break;}
    }
    return !failure;
  }
  function flush({retry=false}={}){
    if(running)return running;
    if(failure&&!retry)return Promise.resolve(false);
    if(retry)failure=null;
    if(edited===committed){notify();return Promise.resolve(true);}
    // Install the lock before any callback or storage await can re-enter.
    running=Promise.resolve().then(drain).finally(()=>{running=null;notify();});
    notify();return running;
  }
  return {
    state,
    edit(fields){current={...current,...fields};edited++;notify();},
    flush,
    retry:()=>flush({retry:true})
  };
}
