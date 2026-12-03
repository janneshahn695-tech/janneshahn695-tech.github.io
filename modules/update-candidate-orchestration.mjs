// Inactive-by-default composition only. This module never activates a worker or reloads.
function failure(stage,reason,detail={}){
  return {ok:false,stage,reason,...detail};
}

export function createUpdateCandidateOrchestrator({
  enabled=false,
  preparationCoordinator,
  waitingWorkerVerifier,
}={}){
  return {
    async prepare(registration,{
      discoveryMs=100,
      responseMs=1000,
      leaseMs=5000,
      identityTimeoutMs=1000,
    }={}){
      if(enabled!==true)return {ok:false,reason:'inactive'};
      if(typeof preparationCoordinator?.prepare!=='function')return failure('prepare','coordinator-unavailable');
      if(typeof waitingWorkerVerifier?.verify!=='function')return failure('waiting-worker','verifier-unavailable');

      let prepared;
      try{
        prepared=await preparationCoordinator.prepare({discoveryMs,responseMs,leaseMs});
      }catch{
        return failure('prepare','prepare-error');
      }
      if(prepared?.ok!==true){
        const {reason='prepare-failed',clients,blockers}=prepared||{};
        return failure('prepare',reason,{
          ...(Array.isArray(clients)?{clients}:{}),
          ...(Array.isArray(blockers)?{blockers}:{}),
        });
      }
      if(typeof prepared.release!=='function'||typeof prepared.isLive!=='function'||typeof prepared.revalidate!=='function'||typeof prepared.aborted?.then!=='function'){
        prepared?.release?.();
        return failure('prepare','invalid-lease');
      }

      const identityPromise=Promise.resolve()
        .then(()=>waitingWorkerVerifier.verify(registration,{timeoutMs:identityTimeoutMs}))
        .then(value=>({kind:'identity',value}),()=>({kind:'identity-error'}));
      const abortPromise=Promise.resolve(prepared.aborted)
        .then(value=>({kind:'abort',value}),()=>({kind:'abort-error'}));
      const outcome=await Promise.race([identityPromise,abortPromise]);

      if(outcome.kind==='abort'||outcome.kind==='abort-error'){
        prepared.release();
        return failure('prepare','lease-aborted',{
          abort:outcome.kind==='abort'?outcome.value:{reason:'unknown'},
        });
      }
      if(outcome.kind==='identity-error'){
        prepared.release();
        return failure('waiting-worker','verification-error');
      }
      const identity=outcome.value;
      if(identity?.ok!==true){
        prepared.release();
        return failure('waiting-worker',identity?.reason||'identity-failed');
      }
      if(!prepared.isLive()){
        prepared.release();
        return failure('prepare','lease-aborted',{abort:{reason:'lease-not-live'}});
      }
      const originalWorker=identity.worker,originalReleaseId=identity.release;
      const rebind=async()=>{
        if(!prepared.isLive())return failure('prepare','lease-aborted',{abort:{reason:'lease-not-live'}});
        const reboundIdentityPromise=Promise.resolve()
          .then(()=>waitingWorkerVerifier.verify(registration,{timeoutMs:identityTimeoutMs}))
          .then(value=>({kind:'identity',value}),()=>({kind:'identity-error'}));
        const reboundAbortPromise=Promise.resolve(prepared.aborted)
          .then(value=>({kind:'abort',value}),()=>({kind:'abort-error'}));
        const reboundOutcome=await Promise.race([reboundIdentityPromise,reboundAbortPromise]);
        if(reboundOutcome.kind==='abort'||reboundOutcome.kind==='abort-error'){
          prepared.release();
          return failure('prepare','lease-aborted',{
            abort:reboundOutcome.kind==='abort'?reboundOutcome.value:{reason:'unknown'},
          });
        }
        if(reboundOutcome.kind==='identity-error'){
          prepared.release();
          return failure('waiting-worker','verification-error');
        }
        const reboundIdentity=reboundOutcome.value;
        if(reboundIdentity?.ok!==true){
          prepared.release();
          return failure('waiting-worker',reboundIdentity?.reason||'identity-failed');
        }
        if(!prepared.isLive()){
          prepared.release();
          return failure('prepare','lease-aborted',{abort:{reason:'lease-not-live'}});
        }
        if(reboundIdentity.worker!==originalWorker||reboundIdentity.release!==originalReleaseId||registration?.waiting!==originalWorker){
          prepared.release();
          return failure('waiting-worker','candidate-changed');
        }
        let clientSet;
        try{clientSet=await prepared.revalidate({timeoutMs:responseMs});}
        catch{
          prepared.release();
          return failure('prepare','client-set-read-error');
        }
        if(clientSet?.ok!==true){
          prepared.release();
          return failure('prepare',clientSet?.reason||'client-set-invalid',{
            ...(Array.isArray(clientSet?.clients)?{clients:clientSet.clients}:{}),
            ...(Array.isArray(clientSet?.blockers)?{blockers:clientSet.blockers}:{}),
          });
        }
        if(!prepared.isLive()){
          prepared.release();
          return failure('prepare','lease-aborted',{abort:{reason:'lease-not-live'}});
        }
        return {ok:true,lease:prepared,waitingWorker:{worker:originalWorker,releaseId:originalReleaseId}};
      };
      return {
        ok:true,
        lease:prepared,
        waitingWorker:{worker:originalWorker,releaseId:originalReleaseId},
        rebind,
      };
    },
  };
}
