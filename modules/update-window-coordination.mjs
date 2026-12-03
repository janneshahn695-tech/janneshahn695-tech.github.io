// Cross-window preparation only. This module never activates a worker or reloads.
const PROTOCOL=1;

function validSnapshot(value){
  return value&&value.protocol===1&&value.ready===true&&Array.isArray(value.blockers)&&value.blockers.length===0;
}
function blockers(value){return Array.isArray(value?.blockers)?value.blockers.filter(item=>typeof item==='string'):['unbekannt'];}
function messageOf(event){const value=event?.data;return value&&value.protocol===PROTOCOL&&typeof value.type==='string'?value:null;}
function boundedMs(value,name){if(!Number.isFinite(value)||value<=0||value>60_000)throw new RangeError(`${name} must be positive bounded milliseconds.`);return value;}
function validId(value){return typeof value==='string'&&value.length>0&&value.length<=160;}
function validClientSet(value){return value?.ok===true&&validId(value.sourceClientId)&&Array.isArray(value.clientIds)&&value.clientIds.length>0&&value.clientIds.every(validId)&&new Set(value.clientIds).size===value.clientIds.length&&value.clientIds.includes(value.sourceClientId);}
function sameIds(left,right){return left.length===right.length&&left.every((value,index)=>value===right[index]);}

export function createUpdateWindowResponder({readiness,channel,clientId,windowId=clientId,serviceWorkerClientId=clientId,setTimeout=globalThis.setTimeout.bind(globalThis),clearTimeout=globalThis.clearTimeout.bind(globalThis)}={}){
  if(!readiness?.snapshot||!readiness?.watch)throw new TypeError('Readiness snapshot and watch are required.');
  if(!channel?.postMessage||!channel?.addEventListener)throw new TypeError('A message channel is required.');
  if(typeof windowId!=='string'||!windowId||typeof serviceWorkerClientId!=='string'||!serviceWorkerClientId)throw new TypeError('Window and service worker client ids required.');
  clientId=windowId;const identity={clientId,windowId,serviceWorkerClientId};
  const leases=new Map();let disposed=false;
  const send=value=>{if(!disposed)channel.postMessage({protocol:PROTOCOL,...value});};
  function end(requestId){const lease=leases.get(requestId);if(!lease)return;clearTimeout(lease.timer);lease.stop();leases.delete(requestId);}
  function abort(requestId,reason,current=readiness.snapshot()){
    if(!leases.has(requestId))return;
    end(requestId);send({type:'update-client-aborted',requestId,...identity,reason,blockers:blockers(current)});
  }
  function onMessage(event){
    const message=messageOf(event);if(!message||disposed)return;
    if(message.type==='update-discover')send({type:'update-client-present',requestId:message.requestId,...identity});
    if(message.type==='update-abort'&&typeof message.requestId==='string')end(message.requestId);
    if(message.type!=='update-prepare'||typeof message.requestId!=='string'||!Array.isArray(message.clients)||!message.clients.includes(clientId))return;
    end(message.requestId);
    const current=readiness.snapshot();
    if(!validSnapshot(current)){send({type:'update-client-blocked',requestId:message.requestId,...identity,blockers:blockers(current)});return;}
    const leaseMs=boundedMs(message.leaseMs,'leaseMs');
    let first=true;
    const stop=readiness.watch(next=>{if(first){first=false;return;}if(!validSnapshot(next))abort(message.requestId,'readiness-changed',next);});
    const timer=setTimeout(()=>abort(message.requestId,'lease-expired'),leaseMs);
    leases.set(message.requestId,{stop,timer});
    send({type:'update-client-prepared',requestId:message.requestId,...identity});
  }
  channel.addEventListener('message',onMessage);
  send({type:'update-client-present',...identity});
  return {
    activeLeases:()=>leases.size,
    dispose(){if(disposed)return;for(const requestId of [...leases.keys()])end(requestId);disposed=true;channel.removeEventListener?.('message',onMessage);channel.close?.();},
  };
}

export function createUpdatePreparationCoordinator({readiness,channel,clientId,serviceWorkerClientId=null,clientDirectory=null,setTimeout=globalThis.setTimeout.bind(globalThis),clearTimeout=globalThis.clearTimeout.bind(globalThis)}={}){
  if(!readiness?.snapshot||!readiness?.watch)throw new TypeError('Readiness snapshot and watch are required.');
  if(!channel?.postMessage||!channel?.addEventListener)throw new TypeError('A message channel is required.');
  if(typeof clientId!=='string'||!clientId)throw new TypeError('Client id required.');
  if((clientDirectory&&!serviceWorkerClientId)||(!clientDirectory&&serviceWorkerClientId))throw new TypeError('Client directory and service worker client id must be provided together.');
  if(clientDirectory&&typeof clientDirectory.read!=='function')throw new TypeError('Client directory read is required.');
  let sequence=0,current=null,starting=false,disposed=false;
  const send=value=>{if(!disposed)channel.postMessage({protocol:PROTOCOL,...value});};
  function clearCurrentTimers(){if(!current)return;for(const timer of current.timers)clearTimeout(timer);current.timers.clear();}
  function stopLocal(){if(current?.stopLocal){current.stopLocal();current.stopLocal=null;}}
  function notifyAbort(detail){if(current?.phase==='leased')current.resolveAborted(detail);}
  function release(expectedRequestId=null){
    if(!current||(expectedRequestId!==null&&current.requestId!==expectedRequestId))return;
    const requestId=current.requestId;clearCurrentTimers();stopLocal();send({type:'update-abort',requestId});current=null;
  }
  function fail(detail){
    if(!current)return;
    const pending=current;clearCurrentTimers();stopLocal();send({type:'update-abort',requestId:pending.requestId});current=null;
    if(pending.phase==='leased')pending.resolveAborted(detail);else pending.resolve({ok:false,...detail});
  }
  function onMessage(event){
    const message=messageOf(event);if(!message||!current)return;
    if(message.type==='update-client-present'&&(message.requestId===undefined||message.requestId===current.requestId)){
      if(typeof message.clientId!=='string'||!message.clientId||message.clientId===clientId)return;
      if(current.phase==='discovering'){
        if(current.authoritative){
          if(!validId(message.serviceWorkerClientId)||!current.authoritative.has(message.serviceWorkerClientId)||message.serviceWorkerClientId===serviceWorkerClientId){fail({reason:'client-binding-invalid',clients:[message.clientId]});return;}
          const priorClient=current.discovered.get(message.serviceWorkerClientId);
          const priorServiceWorker=[...current.discovered].find(([,knownClient])=>knownClient===message.clientId)?.[0];
          if((priorClient&&priorClient!==message.clientId)||(priorServiceWorker&&priorServiceWorker!==message.serviceWorkerClientId)){fail({reason:'client-binding-duplicate',clients:[message.clientId]});return;}
          current.discovered.set(message.serviceWorkerClientId,message.clientId);
        }else current.discovered.add(message.clientId);
      }
      else if(!current.expected.has(message.clientId))fail({reason:'new-client',clients:[message.clientId]});
      return;
    }
    if(message.requestId!==current.requestId)return;
    if(!current.expected?.has(message.clientId))return;
    if(current.bindings&&current.bindings.get(message.serviceWorkerClientId)!==message.clientId){fail({reason:'client-binding-changed',clients:[message.clientId]});return;}
    if(message.type==='update-client-blocked'){fail({reason:'client-blocked',clients:[message.clientId],blockers:blockers(message)});return;}
    if(message.type==='update-client-aborted'){fail({reason:'client-aborted',clients:[message.clientId],blockers:blockers(message)});return;}
    if(message.type==='update-client-prepared')current.prepared.add(message.clientId);
  }
  channel.addEventListener('message',onMessage);
  return {
    async prepare({discoveryMs=100,responseMs=1000,leaseMs=5000}={}){
      if(disposed)throw new Error('Coordinator disposed.');
      if(current||starting)throw new Error('Preparation already active.');
      discoveryMs=boundedMs(discoveryMs,'discoveryMs');responseMs=boundedMs(responseMs,'responseMs');leaseMs=boundedMs(leaseMs,'leaseMs');
      let initialClientSet=null;
      if(clientDirectory){
        starting=true;
        try{initialClientSet=await clientDirectory.read({timeoutMs:responseMs});}catch{initialClientSet=null;}finally{starting=false;}
        if(!validClientSet(initialClientSet)||initialClientSet.sourceClientId!==serviceWorkerClientId)return {ok:false,reason:'client-directory-unavailable',clients:[clientId]};
        initialClientSet={...initialClientSet,clientIds:[...initialClientSet.clientIds].sort()};
      }
      const local=readiness.snapshot();
      if(!validSnapshot(local))return {ok:false,reason:'local-blocked',clients:[clientId],blockers:blockers(local)};
      const requestId=`${clientId}:${++sequence}`;
      return new Promise(resolve=>{
        current={requestId,phase:'discovering',resolve,discovered:initialClientSet?new Map():new Set(),authoritative:initialClientSet?new Set(initialClientSet.clientIds):null,initialClientSet,bindings:null,expected:new Set(),prepared:new Set(),timers:new Set(),stopLocal:null,resolveAborted:null};
        send({type:'update-discover',requestId});
        const discoveryTimer=setTimeout(()=>{
          if(!current||current.requestId!==requestId)return;
          current.timers.delete(discoveryTimer);
          if(current.authoritative){
            const missing=[...current.authoritative].filter(id=>id!==serviceWorkerClientId&&!current.discovered.has(id)).sort();
            if(missing.length){fail({reason:'client-set-mismatch',clients:missing});return;}
            current.bindings=new Map(current.discovered);
            current.expected=new Set([...current.bindings.values(),clientId]);
          }else current.expected=new Set([...current.discovered,clientId]);
          current.phase='waiting';current.prepared.add(clientId);
          let first=true;
          current.stopLocal=readiness.watch(next=>{if(first){first=false;return;}if(!validSnapshot(next))fail({reason:'local-aborted',clients:[clientId],blockers:blockers(next)});});
          send({type:'update-prepare',requestId,clients:[...current.expected].sort(),leaseMs});
          const responseTimer=setTimeout(async()=>{
            if(!current||current.requestId!==requestId)return;
            current.timers.delete(responseTimer);
            const missing=[...current.expected].filter(id=>!current.prepared.has(id)).sort();
            if(missing.length){fail({reason:'client-timeout',clients:missing});return;}
            if(current.initialClientSet){
              current.phase='rechecking';
              let finalClientSet=null;
              try{finalClientSet=await clientDirectory.read({timeoutMs:responseMs});}catch{}
              if(!current||current.requestId!==requestId)return;
              const finalIds=validClientSet(finalClientSet)?[...finalClientSet.clientIds].sort():[];
              if(!validClientSet(finalClientSet)||finalClientSet.sourceClientId!==serviceWorkerClientId||!sameIds(current.initialClientSet.clientIds,finalIds)){
                const changed=[...new Set([...current.initialClientSet.clientIds,...finalIds])].filter(id=>!current.initialClientSet.clientIds.includes(id)||!finalIds.includes(id)).sort();
                fail({reason:'client-set-changed',clients:changed.length?changed:[clientId]});return;
              }
            }
            let resolveAborted;
            const aborted=new Promise(done=>{resolveAborted=done;});
            current.phase='leased';current.resolveAborted=resolveAborted;
            const leaseTimer=setTimeout(()=>{
              if(!current||current.requestId!==requestId||current.phase!=='leased')return;
              current.timers.delete(leaseTimer);
              fail({reason:'local-lease-expired',clients:[clientId]});
            },leaseMs);
            current.timers.add(leaseTimer);
            const isLive=()=>current?.requestId===requestId&&current.phase==='leased';
            const initialIds=current.initialClientSet?[...current.initialClientSet.clientIds]:null;
            const revalidate=async({timeoutMs=responseMs}={})=>{
              timeoutMs=boundedMs(timeoutMs,'timeoutMs');
              if(!isLive())return {ok:false,reason:'lease-aborted',clients:[clientId]};
              if(!initialIds)return {ok:true};
              let latest=null;
              try{latest=await clientDirectory.read({timeoutMs});}catch{}
              if(!isLive())return {ok:false,reason:'lease-aborted',clients:[clientId]};
              const latestIds=validClientSet(latest)?[...latest.clientIds].sort():[];
              if(!validClientSet(latest)||latest.sourceClientId!==serviceWorkerClientId||!sameIds(initialIds,latestIds)){
                const changed=[...new Set([...initialIds,...latestIds])].filter(id=>!initialIds.includes(id)||!latestIds.includes(id)).sort();
                const detail={reason:'client-set-changed',clients:changed.length?changed:[clientId]};
                fail(detail);return {ok:false,...detail};
              }
              return {ok:true};
            };
            resolve({ok:true,clients:[...current.expected].sort(),aborted,isLive,revalidate,release:()=>release(requestId)});
          },responseMs);
          current.timers.add(responseTimer);
        },discoveryMs);
        current.timers.add(discoveryTimer);
      });
    },
    dispose(){if(disposed)return;release();disposed=true;channel.removeEventListener?.('message',onMessage);channel.close?.();},
  };
}
