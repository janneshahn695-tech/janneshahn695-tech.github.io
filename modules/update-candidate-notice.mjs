// Persistent, read-only update-candidate notice. Never activates or reloads.
const DEFAULT_LABELS={
  initialisierung:'Die App wird noch vorbereitet',
  'calendar-editor':'Der Kalender wird gerade bearbeitet',
  'text-editor':'Ein eigener Text wird gerade bearbeitet',
  game:'Ein Spiel ist gerade geöffnet',
  'recipe-cooking':'Eine Kochanleitung läuft gerade',
  'decor-steps':'Eine Bastelanleitung läuft gerade',
  speicherfehler:'Mindestens eine Änderung konnte noch nicht gespeichert werden',
  speichervorgang:'Änderungen werden noch gespeichert',
};

function element(document,tag,text,className=''){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(className)node.className=className;
  return node;
}

export function mountUpdateCandidateNotice(root,{
  document=globalThis.document,
  registration,
  readiness,
  waitingWorkerVerifier,
  blockerLabels=DEFAULT_LABELS,
}={}){
  if(!root||typeof root.replaceChildren!=='function')throw new TypeError('Update notice root required.');
  if(!registration||typeof registration.addEventListener!=='function')throw new TypeError('Service worker registration required.');
  if(typeof readiness?.snapshot!=='function')throw new TypeError('Update readiness required.');
  if(typeof waitingWorkerVerifier?.verify!=='function')throw new TypeError('Waiting worker verifier required.');
  let disposed=false,generation=0,observedInstalling=null,observedStateListener=null,observedCandidate=null,observedCandidateListener=null;

  const hide=()=>{generation+=1;root.replaceChildren();root.hidden=true;};
  const show=candidate=>{
    const viewGeneration=++generation;
    root.hidden=false;
    root.className='notice stack update-candidate-notice';
    root.setAttribute('role','status');
    root.setAttribute('aria-label','Neue Version der App');
    const title=element(document,'h2','Eine neue Version ist vorhanden');
    const explanation=element(document,'p','Sie können in Ruhe weiterarbeiten. Die neue Version wird nicht automatisch übernommen, solange diese App geöffnet ist.');
    const result=element(document,'p','Die Sicherheitsprüfung verändert nichts und lädt die App nicht neu.','muted');
    result.setAttribute('aria-live','polite');
    const action=element(document,'button','Sicherheit prüfen','secondary');
    action.type='button';
    action.addEventListener('click',async()=>{
      if(disposed||registration.waiting!==candidate)return;
      action.disabled=true;
      result.textContent='Die Sicherheit wird nur lesend geprüft …';
      let identity;
      try{identity=await waitingWorkerVerifier.verify(registration,{timeoutMs:1000});}
      catch{identity={ok:false,reason:'verification-error'};}
      if(disposed||viewGeneration!==generation)return;
      if(registration.waiting!==candidate){action.disabled=false;sync();return;}
      const local=readiness.snapshot();
      if(identity?.ok!==true||identity.worker!==candidate){
        result.textContent='Die wartende Version konnte nicht eindeutig geprüft werden. Die Übernahme bleibt gesperrt.';
      }else if(local?.protocol!==1||local.ready!==true){
        const blockers=Array.isArray(local?.blockers)?local.blockers:[];
        const labels=blockers.map(value=>blockerLabels[value]||'Eine laufende Arbeit ist noch nicht abgeschlossen');
        result.textContent=`Noch nicht bereit: ${[...new Set(labels)].join('. ')}. Die Version bleibt sicher zurückgestellt.`;
      }else{
        result.textContent='Diese Ansicht ist bereit. Die Übernahme bleibt gesperrt, bis alle geöffneten Fenster sicher bestätigt sind.';
      }
      action.disabled=false;
    });
    root.replaceChildren(title,explanation,action,result);
  };
  const sync=()=>{
    if(disposed)return;
    const candidate=registration.waiting;
    if(candidate!==observedCandidate){
      if(observedCandidate&&observedCandidateListener)observedCandidate.removeEventListener?.('statechange',observedCandidateListener);
      observedCandidate=candidate;
      observedCandidateListener=()=>sync();
      observedCandidate?.addEventListener?.('statechange',observedCandidateListener);
    }
    if(candidate?.state==='installed')show(candidate);else hide();
  };
  const watchInstalling=()=>{
    if(disposed)return;
    if(observedInstalling&&observedStateListener)observedInstalling.removeEventListener?.('statechange',observedStateListener);
    observedInstalling=registration.installing;
    observedStateListener=()=>sync();
    observedInstalling?.addEventListener?.('statechange',observedStateListener);
    sync();
  };
  registration.addEventListener('updatefound',watchInstalling);
  sync();
  return ()=>{
    disposed=true;generation+=1;
    registration.removeEventListener?.('updatefound',watchInstalling);
    if(observedInstalling&&observedStateListener)observedInstalling.removeEventListener?.('statechange',observedStateListener);
    if(observedCandidate&&observedCandidateListener)observedCandidate.removeEventListener?.('statechange',observedCandidateListener);
  };
}
