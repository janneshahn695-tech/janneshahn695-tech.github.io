import {el,button} from './words-ui.js';

let printStyle;
function hasPrintStyle(link){
  // Chromium can expose a sheet even after a failed request; its rules then
  // throw SecurityError. This same-origin sheet must contain readable rules.
  try{return Boolean(link.sheet?.cssRules.length);}catch{return false;}
}
function getPrintStyle(){
  const id='language-text-print-css';
  let link=document.getElementById(id);
  if(printStyle?.link===link)return printStyle;
  // An existing sheet proves completion. An untracked sheet-less link may
  // already have failed; never wait forever for its missed error or retry it.
  const existing=Boolean(link);
  if(!link){
    link=el('link');link.id=id;link.rel='stylesheet';
    link.href=new URL('./text-print.css',import.meta.url).href;
  }
  const style={link,state:hasPrintStyle(link)?'ready':existing?'error':'loading',views:new Set()};
  printStyle=style;
  if(!existing){
    const loaded=()=>settle(hasPrintStyle(link)?'ready':'error');
    const failed=()=>settle('error');
    function settle(state){
      style.state=state;
      link.removeEventListener('load',loaded);link.removeEventListener('error',failed);
      for(const update of style.views)update();
      style.views.clear();
    }
    link.addEventListener('load',loaded);link.addEventListener('error',failed);
    document.head.append(link);
  }
  return style;
}

// A view-only snapshot: no storage, URL payload, clipboard or external requests.
export function openTextPrintPreview(text,{returnFocus=null}={}) {
  if(typeof text!=='string'||text.length>1_000_000)return null;
  const dialog=el('dialog',null,'text-print-preview');
  if(typeof dialog.showModal!=='function')return null;
  const style=getPrintStyle();
  dialog.tabIndex=-1;
  dialog.setAttribute('aria-label','Druckvorschau');
  const heading=el('h2','Druckvorschau');
  const note=el('p','Hier siehst du nur den aktuellen Text. Im Druckdialog deines Geräts kannst du einen Drucker oder – falls angeboten – „Als PDF speichern“ wählen. In der App wird nichts verändert.','text-print-note');
  const status=el('p','','text-print-note');status.setAttribute('role','status');
  const content=el('div',text,'text-print-content');content.dataset.textPrintContent='';
  const controls=el('div',null,'text-print-controls');
  let disposed=false;
  function finish(restoreFocus){
    if(disposed)return;disposed=true;
    style.views.delete(updateStyle);
    if(dialog.open)dialog.close();
    dialog.remove();document.body.classList.remove('text-print-preview-open');
    if(restoreFocus&&returnFocus?.isConnected&&!returnFocus.disabled)returnFocus.focus({preventScroll:true});
  }
  const print=button('Druckdialog öffnen',()=>{
    if(disposed||style.state!=='ready'||!hasPrintStyle(style.link))return;
    try {
      globalThis.print();
      if(!disposed)status.textContent='Druckdialog beim Browser angefordert. Ob du gedruckt oder als PDF gespeichert hast, kann die App nicht bestätigen.';
    }catch{
      if(!disposed)status.textContent='Der Druckdialog konnte nicht geöffnet werden. Dein Text bleibt unverändert. Du kannst ihn weiterhin kopieren oder als Textdatei mitnehmen.';
    }
  });
  const close=button('Zurück zum Text',()=>finish(true),true);
  function updateStyle(){
    if(disposed)return;
    print.disabled=style.state!=='ready'||!hasPrintStyle(style.link);
    status.textContent=style.state==='loading'
      ?'Die Druckansicht wird geladen. Dein Text bleibt sichtbar; du kannst jederzeit zurück zum Text.'
      :print.disabled?'Die Druckansicht konnte nicht geladen werden. Drucken ist deshalb nicht verfügbar. Dein Text bleibt unverändert; du kannst zurück zum Text.':'';
    // Only transfer the initial dialog focus, never a user's later choice.
    if(!print.disabled&&dialog.open&&document.activeElement===dialog)print.focus();
  }
  updateStyle();
  if(style.state==='loading')style.views.add(updateStyle);
  controls.append(print,close);
  dialog.append(heading,controls,note,status,content);
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish(true);});
  dialog.addEventListener('close',()=>finish(true));
  document.body.append(dialog);
  try {dialog.showModal();document.body.classList.add('text-print-preview-open');(print.disabled?dialog:print).focus();}
  catch {finish(false);return null;}
  return ()=>finish(false);
}
