// Inactive-by-default identity check only. This module never activates a worker or reloads.
const PROTOCOL=1;
const QUERY='mein-alltag-update-release-query';
const RESPONSE='mein-alltag-update-release-response';
const RELEASE=/^[0-9a-f]{16}$/;

function boundedMs(value){
  if(!Number.isFinite(value)||value<=0||value>10_000)throw new RangeError('timeoutMs must be positive bounded milliseconds.');
  return value;
}

function defaultRequestId(){
  const random=globalThis.crypto?.getRandomValues?.(new Uint32Array(2));
  if(random)return `release-${random[0].toString(16)}${random[1].toString(16)}`;
  return `release-${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}

export function createWaitingWorkerReleaseVerifier({
  enabled=false,
  MessageChannel=globalThis.MessageChannel,
  setTimeout=globalThis.setTimeout?.bind(globalThis),
  clearTimeout=globalThis.clearTimeout?.bind(globalThis),
  createRequestId=defaultRequestId,
}={}){
  return {
    async verify(registration,{timeoutMs=1000}={}){
      if(enabled!==true)return {ok:false,reason:'inactive'};
      const worker=registration?.waiting;
      if(!worker)return {ok:false,reason:'no-waiting-worker'};
      if(worker.state!=='installed')return {ok:false,reason:'worker-not-installed'};
      if(typeof worker.postMessage!=='function'||typeof MessageChannel!=='function'||typeof setTimeout!=='function'||typeof clearTimeout!=='function')return {ok:false,reason:'transport-unavailable'};
      timeoutMs=boundedMs(timeoutMs);
      const requestId=createRequestId();
      if(typeof requestId!=='string'||!requestId||requestId.length>160)return {ok:false,reason:'invalid-request-id'};
      const channel=new MessageChannel();
      let timer;
      try{
        const reply=await new Promise(resolve=>{
          let done=false;
          const finish=value=>{if(done)return;done=true;clearTimeout(timer);resolve(value);};
          const onMessage=event=>finish(event?.data);
          if(typeof channel.port1.addEventListener==='function')channel.port1.addEventListener('message',onMessage);
          else channel.port1.onmessage=onMessage;
          channel.port1.start?.();
          timer=setTimeout(()=>finish(null),timeoutMs);
          try{worker.postMessage({protocol:PROTOCOL,type:QUERY,requestId},[channel.port2]);}
          catch{finish(undefined);}
        });
        if(reply===null)return {ok:false,reason:'identity-timeout'};
        if(registration.waiting!==worker)return {ok:false,reason:'waiting-worker-changed'};
        if(!reply||reply.protocol!==PROTOCOL||reply.type!==RESPONSE||reply.requestId!==requestId||reply.manifestMatches!==true||!RELEASE.test(reply.release))return {ok:false,reason:'invalid-identity'};
        return {ok:true,worker,release:reply.release};
      }finally{
        if(timer!==undefined)clearTimeout(timer);
        channel.port1.close?.();channel.port2.close?.();
      }
    },
  };
}
