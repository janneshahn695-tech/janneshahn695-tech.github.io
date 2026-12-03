// A registration is authoritative only for its current route/module lifetime.
export function createBackBroker({fallback,changed=()=>{},failed=()=>{}}){
 let lifetime=null,handler=null,busy=null,registration=null;
 function notify(){changed({busy:busy?.lifetime===lifetime,local:typeof handler==='function'});}
 function begin(isCurrent){
  const owner={isCurrent};lifetime=owner;handler=null;busy=null;notify();
  const live=()=>lifetime===owner&&isCurrent();
  return {setBack(fn){if(!live())return ()=>{};const registered={};registration=registered;handler=typeof fn==='function'?fn:null;notify();return ()=>{if(live()&&registration===registered){handler=null;notify();}};},dispose(){if(lifetime===owner){lifetime=null;handler=null;busy=null;notify();}}};
 }
 async function back(){
  const owner=lifetime;if(!owner?.isCurrent()||busy?.lifetime===owner)return;
  const operation={lifetime:owner};busy=operation;notify();
  try{await (handler||fallback)();}catch(error){if(lifetime===owner&&owner.isCurrent())failed(error);}finally{if(busy===operation){busy=null;notify();}}
 }
 return {begin,back};
}
