// Read-only view of the active service worker's authoritative window clients.
const PROTOCOL=1;
function boundedMs(value){if(!Number.isFinite(value)||value<=0||value>10_000)throw new RangeError('timeoutMs must be positive bounded milliseconds.');return value;}
function validId(value){return typeof value==='string'&&value.length>0&&value.length<=160;}
export function createServiceWorkerClientDirectory({serviceWorker=globalThis.navigator?.serviceWorker,MessageChannel=globalThis.MessageChannel,createRequestId=()=>globalThis.crypto?.randomUUID?.()}={}){
  return {async read({timeoutMs=1000}={}){
    timeoutMs=boundedMs(timeoutMs);
    const controller=serviceWorker?.controller;if(!controller?.postMessage)return {ok:false,reason:'no-controller'};
    const requestId=createRequestId();if(!validId(requestId))return {ok:false,reason:'invalid-request-id'};
    if(typeof MessageChannel!=='function')return {ok:false,reason:'message-channel-unavailable'};
    const channel=new MessageChannel();
    return new Promise(resolve=>{
      let settled=false;
      const finish=value=>{if(settled)return;settled=true;clearTimeout(timer);channel.port1.close?.();resolve(value);};
      const timer=setTimeout(()=>finish({ok:false,reason:'client-set-timeout'}),timeoutMs);
      channel.port1.onmessage=event=>{
        const value=event?.data;
        if(!value||value.protocol!==PROTOCOL||value.type!=='mein-alltag-update-client-set-response'||value.requestId!==requestId||!validId(value.sourceClientId)||!Array.isArray(value.clientIds))return finish({ok:false,reason:'invalid-client-set'});
        if(value.clientIds.some(id=>!validId(id)))return finish({ok:false,reason:'invalid-client-set'});
        const clientIds=[...new Set(value.clientIds)].sort();
        if(clientIds.length!==value.clientIds.length||!clientIds.includes(value.sourceClientId))return finish({ok:false,reason:'invalid-client-set'});
        finish({ok:true,sourceClientId:value.sourceClientId,clientIds});
      };
      try{controller.postMessage({protocol:PROTOCOL,type:'mein-alltag-update-client-set-query',requestId},[channel.port2]);}catch{finish({ok:false,reason:'client-set-send-failed'});}
    });
  }};
}
