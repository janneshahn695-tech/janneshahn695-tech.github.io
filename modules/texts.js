import {templates, occasions, textsInfo} from '../data/texts-data.js';
import {el,button,field,css,idList,toggleStored} from './words-ui.js';
import {OWN_TEXTS_KEY,readOwnTexts,copyOwnText,removeOwnText,SavedTextError} from './texts-saved.mjs';
import {createTextDraft} from './texts-domain.mjs';
import {setSessionFailure} from './session-warnings.mjs';
import {requestTextDownload} from './text-export.mjs';
import {openTextPrintPreview} from './text-print.mjs';
import {findTextCorrections,applyTextCorrection} from './texts-corrections.mjs';
export {templates,occasions,textsInfo};
export function filterTemplates({occasion='',tone='',short=false,query='',favouritesOnly=false,favourites=[]}={}) {
  const term=String(query).normalize('NFKC').trim().toLocaleLowerCase('de');
  return templates.filter(t=>(!occasion||t.occasion===occasion)&&(!tone||t.tone===tone)&&(!short||t.short)&&(!favouritesOnly||favourites.includes(t.id))&&(!term||`${t.title} ${t.text}`.normalize('NFKC').toLocaleLowerCase('de').includes(term)));
}
export function personalize(text,name='',occasion='') {
  return text.replace(/\{(name|anlass)\}/g,(_,token)=>token==='name'?(name.trim()||'[Name ergänzen]'):(occasion.trim()||'[Anlass ergänzen]'));
}
export async function copyText(text,clipboard=globalThis.navigator?.clipboard) {
  try { if(!clipboard?.writeText)return false; await clipboard.writeText(text); return true; }catch{return false;}
}
// Keep unconfirmed input while navigating within this app session. No second
// storage format or private browser/user storage is introduced.
const draftSessions=new WeakMap();
function guardUnconfirmedDrafts(session){
  const states=[...session.drafts.values()].map(d=>d.state()),dirty=states.some(s=>s.dirty);
  // Retry may clear a controller error before its write confirms. Keep the shared
  // failure through that pending interval, including when no text route is mounted.
  if(states.some(s=>s.error))setSessionFailure(session.store,'texts',{route:'texte',label:'Texte öffnen · Entwürfe erneut speichern',text:'Texte: Nicht alle Änderungen sind gespeichert. Deine Eingaben bleiben während dieser Sitzung erhalten. Bitte erneut speichern oder vor dem Schließen außerhalb der App sichern.'});
  else if(!dirty)setSessionFailure(session.store,'texts',null);
  if(dirty&&!session.unload){session.unload=event=>{event.preventDefault();event.returnValue='';};globalThis.addEventListener('beforeunload',session.unload);}
  else if(!dirty&&session.unload){globalThis.removeEventListener('beforeunload',session.unload);session.unload=null;}
}
export function mount(root,ctx) {
  css('texts');root.classList.add('texts-module');
  let pendingInitial=ctx.initialText?.occasion==='geburtstag'&&typeof ctx.initialText.name==='string'&&typeof ctx.initialText.event==='string'?ctx.initialText:null;
  let active=true,favourites=[],occasion=pendingInitial?.occasion??'',selected=null,editorToken=0,page=0;
  let own={version:1,items:[]},ownReady=false,ownBlocked=false,currentSave=null;
  let session=draftSessions.get(ctx.store);
  if(!session){session={store:ctx.store,drafts:new Map(),changed:()=>{},committed:()=>{}};draftSessions.set(ctx.store,session);}
  const drafts=session.drafts;let currentDraft=null,refreshEditor=()=>{};
  session.changed=()=>draftFeedback();session.committed=collection=>{own=collection;};
  let favouritesReady=false,currentFavourite=null;
  const alive=()=>active&&root.isConnected!==false;
  let releaseBack=()=>{},editorOpener=null,editorOpenerKey=null,editorFromSaved=false,closePrintPreview=()=>{};
  function clearBack(){const release=releaseBack;releaseBack=()=>{};release();}
  function focusSelection(fromSaved=editorFromSaved){
    const target=results.querySelector('h3');
    if(target){target.tabIndex=-1;target.focus();}
  }
  function closeEditor(){
    if(!alive()||editor.hidden)return;
    closePrintPreview();
    clearBack();editorToken++;selected=null;currentSave=null;currentFavourite=null;currentDraft=null;refreshEditor=()=>{};
    editor.hidden=true;editor.replaceChildren();
    const opener=editorOpener,key=editorOpenerKey;editorOpener=null;editorOpenerKey=null;
    const replacement=!opener?.isConnected&&key?[...results.querySelectorAll('[data-template-id]')].find(node=>node.dataset.templateId===key.id):null;
    const target=opener?.isConnected?opener:replacement;
    if(target&&!target.disabled&&!target.closest('[hidden]'))target.focus();
    else focusSelection();
    say('Bearbeitung geschlossen.');publishUpdateActivity();
  }
  const allowed=new Set(templates.map(t=>t.id));
  const status=el('p','','notice');status.setAttribute('role','status');
  function say(message){if(alive()){status.textContent=message;ctx.announce?.(message);}}
  root.append(el('h2','Sprüche, Karten & Briefe'),el('p',`${templates.length} Vorlagen für ${occasions.length} Anlässe.`),status);
  const categories=el('section',null,'stack');
  const categorySelect=el('select');
  for(const entry of [{id:'',label:'Alle Anlässe'},...occasions]){const option=el('option',entry.label);option.value=entry.id;categorySelect.append(option);}
  categorySelect.addEventListener('change',()=>{occasion=categorySelect.value;updateFilters();});
  categories.append(field('Anlass auswählen',categorySelect));
  const editor=el('section',null,'card stack');editor.hidden=true;editor.setAttribute('aria-label','Ausgewählten Text bearbeiten');
  function publishUpdateActivity(){const states=[...drafts.values()].map(d=>d.state());ctx.setUpdateActivity?.('text-editor',Boolean(!editor.hidden||states.some(state=>state.dirty||state.busy||state.error)));}
  const createOwn=button('Neuen eigenen Text schreiben',event=>openTemplate({id:'own-blank',title:'Mein eigener Text',text:'',occasion:''},null,event.currentTarget));
  createOwn.dataset.templateId='own-blank';
  const persistenceNotice=el('p','Eigene Texte werden geladen. Vorlagen kannst du bereits bearbeiten und kopieren.','notice');
  const draftNotice=el('p','','notice');draftNotice.setAttribute('role','status');
  const retryDrafts=button('Entwürfe erneut speichern',async()=>{
    if(!ownReady)await loadOwn();
    if(ownReady&&!ownBlocked)await Promise.all([...drafts.values()].map(d=>d.retry()));
  },true);retryDrafts.hidden=true;
  function draftFeedback(){
    if(!alive())return;
    const states=[...drafts.values()].map(d=>d.state());
    const failed=states.filter(s=>s.error),dirty=states.some(s=>s.dirty);
    draftNotice.textContent=failed.length?'Automatisches Speichern hat nicht geklappt. Nicht alle Änderungen sind gespeichert. Deine Eingaben bleiben während dieser Sitzung erhalten. Bitte erneut speichern oder vor dem Schließen außerhalb der App sichern.':dirty?'Entwürfe werden automatisch gespeichert …':states.length?'Alle bearbeiteten Entwürfe sind auf diesem Gerät gespeichert.':'';
    retryDrafts.hidden=!failed.length&&!ownBlocked;publishUpdateActivity();
    refreshEditor();saveAvailability();
  }

  function favouriteAvailability(){
    if(!alive()||!currentFavourite)return;
    const {control,id,busy}=currentFavourite;
    const available=allowed.has(id);
    control.textContent=available?(favourites.includes(id)?'★ Text aus Favoriten entfernen':'☆ Text merken'):'Favorit nicht verfügbar';
    control.disabled=!available||!favouritesReady||busy;
  }
  function saveAvailability(){if(alive()&&currentSave)currentSave.disabled=!ownReady||ownBlocked||!!currentDraft?.state().busy;}
  const results=el('section',null,'stack');results.setAttribute('aria-label','Passende Vorlagen');
  function updateFilters(){
    page=0;
    categorySelect.value=occasion;
    renderResults();
  }
  function renderResults(){
    if(!active)return;
    const focused=results.contains(document.activeElement),focusedId=document.activeElement?.dataset.templateId;
    const items=filterTemplates({occasion});
    page=Math.min(page,Math.max(0,Math.ceil(items.length/6)-1));
    results.replaceChildren(el('h3',`${items.length} passende Vorlagen`));
    if(!items.length){const emptyFeedback=el('p','Zu dieser Auswahl gibt es keine Vorlage. Wähle einen anderen Anlass.');emptyFeedback.dataset.textsEmptyFeedback='';results.append(emptyFeedback);}
    const list=el('div',null,'grid');
    const toneLabel={herzlich:'herzlich',foermlich:'förmlich',persoenlich:'persönlich'};
    for(const item of items.slice(page*6,page*6+6)){
      const card=el('article',null,'card stack texts-result');
      const open=button(`${item.title} – Text öffnen`,event=>openTemplate(item,null,event.currentTarget));open.dataset.templateId=item.id;
      const excerpt=Array.from(personalize(item.text));
      card.append(el('p',excerpt.slice(0,220).join('')+(excerpt.length>220?'…':''),'texts-preview'),el('p',`${occasions.find(o=>o.id===item.occasion).label} · ${toneLabel[item.tone]} · ${item.format}${item.short?' · kurz':''}`,'muted'),open);
      list.append(card);
    }
    results.append(list);
    if(items.length>6){
      const pages=el('nav',null,'row');pages.setAttribute('aria-label','Weitere Textvorlagen');
      const move=direction=>{
        page+=direction;renderResults();
        const label=direction>0?'Weitere Vorlagen →':'← Vorherige Vorlagen';
        const fallback=direction>0?'← Vorherige Vorlagen':'Weitere Vorlagen →';
        const controls=[...results.querySelectorAll('button')];
        const replacement=controls.find(control=>control.textContent===label&&!control.disabled)??controls.find(control=>control.textContent===fallback&&!control.disabled);
        if(replacement){replacement.focus();replacement.scrollIntoView({block:'center'});}
      };
      const previous=button('← Vorherige Vorlagen',()=>move(-1),true);previous.disabled=page===0;
      const next=button('Weitere Vorlagen →',()=>move(1),true);next.disabled=(page+1)*6>=items.length;
      pages.append(previous,el('p',`Vorlagen ${page*6+1} bis ${Math.min((page+1)*6,items.length)} von ${items.length}`),next);results.append(pages);
    }
    if(focused){const replacement=focusedId&&[...results.querySelectorAll('[data-template-id]')].find(b=>b.dataset.templateId===focusedId);if(replacement)replacement.focus();else focusSelection(false);}
  }
  function openTemplate(item,saved=null,opener=null){
    closePrintPreview();
    if(!alive())return;clearBack();selected=item;const token=++editorToken;
    editorOpener=opener;editorOpenerKey=opener?.dataset.savedText?{kind:'saved',id:opener.dataset.savedText}:opener?.dataset.templateId?{kind:'template',id:opener.dataset.templateId}:null;editorFromSaved=!!saved;
    releaseBack=ctx.setBack?.(()=>{if(alive()&&token===editorToken)closeEditor();})||(()=>{});
    const blankOwn=item.id==='own-blank';
    const editorHeading=el('h3',saved?.title||item.title);
    editor.hidden=false;editor.replaceChildren(editorHeading);
    const offered=pendingInitial;pendingInitial=null;const initial=!saved&&offered?.occasion===item.occasion?offered:null;
    const title=el('input');title.type='text';title.maxLength=200;title.autocomplete='off';title.value=saved?.title||item.title;
    const name=el('textarea');name.rows=2;name.maxLength=120;name.autocomplete='off';
    const event=el('textarea');event.rows=2;event.maxLength=160;event.autocomplete='off';
    const occasionLabel=occasions.find(o=>o.id===item.occasion)?.label||'';
    const occasionDefaults={einladung:'unserem Treffen',glueckwuensche:'deinem Erfolg'};
    name.value=initial?.name??'';
    event.value=initial?.event??occasionDefaults[item.occasion]??(item.text.includes('{anlass}')?'':occasionLabel);
    const draft=el('textarea');draft.rows=12;draft.value=personalize(item.text,name.value,event.value);draft.spellcheck=true;draft.lang='de';
    if(saved){name.value=saved.name;event.value=saved.occasion;draft.value=saved.text;}
    // Native textareas display CR/CRLF as LF. Keep the admitted raw literals
    // separately; only an explicit edit replaces that field's model value.
    const literals={title:saved?saved.title:item.title,name:saved?saved.name:name.value,occasion:saved?saved.occasion:event.value,text:saved?saved.text:draft.value};
    const lineEndNotice=el('p','','notice');
    function lineEndHint(){lineEndNotice.textContent=literals.name!==name.value||literals.occasion!==event.value||literals.text!==draft.value?'Die Anzeige vereinheitlicht Zeilenumbrüche. Unveränderte Felder werden mit ihren ursprünglichen Zeilenumbrüchen gespeichert und kopiert. Bearbeitest du ein Feld, wird dessen angezeigter Inhalt übernommen.':'';}
    lineEndHint();
    const identity=saved?.id||globalThis.crypto.randomUUID();
    let controller=drafts.get(identity);
    if(!controller||(!controller.state().dirty&&saved&&controller.state().revision!==saved.revision)){
      controller=createTextDraft({store:ctx.store,snapshot:{id:identity,templateId:item.id,...literals},revision:saved?.revision||0,
        onChange:()=>{guardUnconfirmedDrafts(session);session.changed();},onCommit:committed=>session.committed(committed)});
      drafts.set(identity,controller);
    }else{
      const latest=controller.state().snapshot;
      for(const key of ['title','name','occasion','text'])literals[key]=latest[key];
      title.value=literals.title;editorHeading.textContent=literals.title;name.value=literals.name;event.value=literals.occasion;draft.value=literals.text;lineEndHint();
    }
    currentDraft=controller;publishUpdateActivity();
    const saveStatus=el('p','','notice');saveStatus.setAttribute('role','status');
    let duplicate=null,remove=null;
    refreshEditor=()=>{
      if(!alive()||token!==editorToken)return;
      const state=controller.state();
      const failure=state.error instanceof SavedTextError?(state.error.message.includes('inzwischen')?'Dieser Text wurde inzwischen anders gespeichert. Dein Entwurf bleibt während dieser Sitzung erhalten und überschreibt den anderen Stand nicht. Kopiere deine Eingabe außerhalb der App, bevor du die App neu lädst, um den gespeicherten Stand zu öffnen.':state.error.message):'Automatisches Speichern hat nicht geklappt. Dieser Stand ist nicht gespeichert. Bitte erneut speichern.';
      saveStatus.textContent=state.error?failure:state.dirty?'Dieser Stand wird automatisch gespeichert …':state.revision?'Dieser Stand ist auf diesem Gerät gespeichert.':'Änderungen werden automatisch als eigener Entwurf gespeichert.';
      if(duplicate)duplicate.disabled=!ownReady||ownBlocked||state.busy||state.dirty||!!state.error||state.revision<1;
      if(remove)remove.disabled=!ownReady||ownBlocked||state.busy||state.dirty||!!state.error||state.revision<1;
    };
    const dirty=()=>{controller.edit(literals);if(ownReady&&!ownBlocked)void controller.flush();};
    if(blankOwn)title.addEventListener('input',()=>{literals.title=title.value||'Mein eigener Text';editorHeading.textContent=literals.title;dirty();});
    for(const [key,input] of [['name',name],['occasion',event],['text',draft]])input.addEventListener('input',()=>{literals[key]=input.value;lineEndHint();dirty();});
    const corrections=el('section',null,'stack text-corrections-panel');corrections.dataset.textCorrections='';corrections.hidden=true;corrections.style.width='100%';
    const correctionsStatus=el('p','','notice');correctionsStatus.setAttribute('role','status');correctionsStatus.dataset.textCorrectionsStatus='';
    let correctionSnapshot='',lastCorrection=null;
    function showCorrections(message=''){
      const found=findTextCorrections(correctionSnapshot);
      corrections.hidden=false;corrections.replaceChildren(el('h4',`${found.length} ${found.length===1?'Hinweis':'Hinweise'} zur Schreibweise`),el('p','Geprüft werden nur eindeutige Abstände und überzählige Leerzeilen. Wörter, Namen und Formulierungen werden nicht automatisch bewertet oder geändert.'));
      if(!found.length)corrections.append(el('p','Keine eindeutigen Abstands- oder Leerzeilenfehler gefunden.'));
      for(const suggestion of found){
        const item=el('article',null,'stack text-correction');item.dataset.textCorrection=suggestion.id;item.style.width='100%';item.style.alignItems='stretch';
        item.append(el('p',`Zeile ${suggestion.line}, Zeichen ${suggestion.column}: ${suggestion.message}`),el('p',`Vorher: „${suggestion.original.replaceAll('\n','↵')}“ · Nachher: „${suggestion.replacement.replaceAll('\n','↵')||'kein Zeichen'}“`,'muted'));
        const accept=button('Diesen Vorschlag übernehmen',()=>{
          if(draft.value!==correctionSnapshot){correctionsStatus.textContent='Der Text wurde inzwischen geändert. Bitte prüfe ihn erneut; es wurde nichts übernommen.';correctionsStatus.scrollIntoView({block:'center'});return;}
          const next=applyTextCorrection(correctionSnapshot,suggestion);if(next===null)return;
          lastCorrection={before:correctionSnapshot,after:next};draft.value=next;literals.text=next;lineEndHint();dirty();correctionSnapshot=next;showCorrections('Vorschlag übernommen. Du kannst diese Änderung direkt rückgängig machen.');
          const continuation=corrections.querySelector('[data-text-correction] button')||[...corrections.querySelectorAll('button')].find(control=>control.textContent==='Letzte Korrektur rückgängig machen');
          if(continuation){continuation.focus({preventScroll:true});continuation.scrollIntoView({block:'center'});}
        },true);accept.style.width='100%';item.append(accept);corrections.append(item);
      }
      if(lastCorrection)corrections.append(button('Letzte Korrektur rückgängig machen',()=>{
        if(draft.value!==lastCorrection.after){correctionsStatus.textContent='Der Text wurde inzwischen geändert. Die frühere Korrektur wird deshalb nicht automatisch rückgängig gemacht.';return;}
        const previous=lastCorrection.before;lastCorrection=null;draft.value=previous;literals.text=previous;lineEndHint();dirty();correctionSnapshot=previous;showCorrections('Letzte Korrektur rückgängig gemacht.');
        const restored=corrections.querySelector('[data-text-correction] button');
        if(restored){
          restored.focus({preventScroll:true});
          const box=restored.getBoundingClientRect(),navBottom=document.querySelector('.site-header>nav')?.getBoundingClientRect().bottom??0;
          if(box.top<Math.max(0,navBottom)||box.bottom>window.innerHeight)restored.scrollIntoView({block:'center'});
        }
      },true));
      correctionsStatus.textContent=message;corrections.append(correctionsStatus);
    }
    const review=button('Text prüfen',()=>{lastCorrection=null;correctionSnapshot=draft.value;showCorrections();corrections.scrollIntoView({block:'start'});},true);
    const save=button('Eigenen Text speichern',async()=>{
      if(!alive()||token!==editorToken||!ownReady||ownBlocked)return;
      const hadFocus=document.activeElement===save;let focusDeparted=false;
      const relinquish=event=>{if(event.type!=='blur'||event.target===globalThis)focusDeparted=true;};
      document.addEventListener('pointerdown',relinquish,true);document.addEventListener('keydown',relinquish,true);document.addEventListener('focusin',relinquish,true);globalThis.addEventListener('blur',relinquish);
      try{if(!controller.state().dirty)controller.edit(literals);await controller.retry();}
      finally{
        document.removeEventListener('pointerdown',relinquish,true);document.removeEventListener('keydown',relinquish,true);document.removeEventListener('focusin',relinquish,true);globalThis.removeEventListener('blur',relinquish);
        if(alive()&&token===editorToken&&hadFocus&&!focusDeparted&&document.activeElement===document.body)save.focus();
      }
    });
    currentSave=save;saveAvailability();refreshEditor();
    if(saved){
      duplicate=button('Kopie als neuen eigenen Text speichern',async()=>{
        if(!alive()||token!==editorToken||duplicate.disabled)return;
        const state=controller.state();
        const source={...state.snapshot,revision:state.revision};
        duplicate.disabled=true;
        try{
          const newId=globalThis.crypto.randomUUID();
          const collection=await copyOwnText(ctx.store,source,newId);
          if(!alive()||token!==editorToken)return;
          const copied=collection.items.find(item=>item.id===newId);
          own=collection;
          say('Kopie als eigener Text gespeichert.');
          openTemplate({...item,title:copied.title},copied,null);
        }catch(error){
          if(alive()&&token===editorToken)say(error instanceof SavedTextError?error.message:'Die Kopie konnte nicht gespeichert werden. Der vorhandene Text bleibt unverändert. Bitte versuche es erneut.');
        }finally{if(alive()&&token===editorToken)refreshEditor();}
      },true);
      refreshEditor();
    }
    let deleteArea=null;
    if(saved){
      deleteArea=el('section',null,'stack');deleteArea.hidden=true;deleteArea.setAttribute('aria-label','Löschen bestätigen');
      const deleteQuestion=el('p',`„${saved.title}“ wirklich löschen? Nur dieser eigene Text wird entfernt. Andere eigene Texte bleiben erhalten.`);
      const confirmDelete=button('Ja, diesen eigenen Text löschen',async()=>{
        if(!alive()||token!==editorToken||confirmDelete.disabled)return;
        const state=controller.state();
        const source={...state.snapshot,revision:state.revision};
        confirmDelete.disabled=true;cancelDelete.disabled=true;
        try{
          const collection=await removeOwnText(ctx.store,source);
          if(!alive()||token!==editorToken)return;
          drafts.delete(source.id);own=collection;closeEditor();
          say('Eigener Text gelöscht. Andere eigene Texte bleiben erhalten.');
        }catch(error){
          if(!alive()||token!==editorToken)return;
          say(error instanceof SavedTextError?error.message:'Der eigene Text konnte nicht gelöscht werden. Die gespeicherten Texte bleiben unverändert. Bitte versuche es erneut.');
          deleteArea.hidden=true;refreshEditor();
          if(!remove.disabled)remove.focus();
        }finally{
          if(alive()&&token===editorToken){confirmDelete.disabled=false;cancelDelete.disabled=false;}
        }
      });
      const cancelDelete=button('Abbrechen, Text behalten',()=>{
        deleteArea.hidden=true;refreshEditor();remove.focus();
      },true);
      remove=button('Eigenen Text löschen',()=>{
        if(remove.disabled)return;
        deleteArea.hidden=false;remove.disabled=true;confirmDelete.focus();confirmDelete.scrollIntoView({block:'center'});
      },true);
      deleteArea.append(deleteQuestion,confirmDelete,cancelDelete);refreshEditor();
    }
    const applyFeedback=el('p','','notice');applyFeedback.setAttribute('role','status');applyFeedback.dataset.textApplyFeedback='';
    function reportApply(){const message='Name und Anlass übernommen. Du kannst den Text jetzt weiter bearbeiten.';say(message);applyFeedback.textContent=message;applyFeedback.scrollIntoView({block:'center'});}
    const apply=button('Name und Anlass übernehmen',()=>{literals.text=personalize(item.text,literals.name,literals.occasion);draft.value=literals.text;lineEndHint();dirty();reportApply();},true);
    apply.setAttribute('aria-label','Name und Anlass übernehmen');
    const copyFeedback=el('p','','notice');copyFeedback.setAttribute('role','status');copyFeedback.dataset.textCopyFeedback='';
    function reportCopy(message){copyFeedback.textContent=message;ctx.announce?.(message);copyFeedback.scrollIntoView({block:'nearest'});}
    const copy=button('⧉ Text kopieren',async()=>{
      // Start clipboard access within the user's click, not after a storage request.
      const ok=await copyText(literals.text);
      if(!active||token!==editorToken)return;
      if(ok)reportCopy('Text wurde in die Zwischenablage kopiert.');
      else {draft.focus();draft.select();draft.setSelectionRange(0,draft.value.length);reportCopy('Automatisches Kopieren ist hier nicht erlaubt. Der Text ist markiert. Nutze die Kopierfunktion deines Geräts. Dabei werden die angezeigten Zeilenumbrüche kopiert.');}
    });
    const exportArea=el('details',null,'stack');
    const downloadFeedback=el('p','','notice');downloadFeedback.setAttribute('role','status');downloadFeedback.dataset.textDownloadFeedback='';
    function reportDownload(message,localMessage=message){say(message);downloadFeedback.textContent=localMessage;downloadFeedback.scrollIntoView({block:'center'});}
    const download=button('Text als .txt herunterladen',()=>{
      if(!alive()||token!==editorToken)return;
      // The current raw literal, not the stored revision or normalized textarea.
      // No await: the handoff starts inside this explicit user click.
      const result=requestTextDownload(literals.text);
      if(result.ok)reportDownload('Download beim Browser angefordert. Prüfe in den Downloads deines Browsers, ob die Datei gespeichert wurde. Der Speicherstand in der App bleibt unverändert.','Download beim Browser angefordert. Prüfe die Downloads deines Browsers. In der App wurde nichts verändert.');
      else if(result.reason==='invalid-unicode')reportDownload('Der Text enthält ein Zeichen, das nicht unverändert als UTF-8 gespeichert werden kann. Es wurde kein Download angefordert. Dein Text bleibt unverändert; du kannst ihn weiter bearbeiten oder kopieren.','Kein Download: Der Text enthält ein nicht unverändert speicherbares Zeichen. Du kannst ihn weiter bearbeiten oder kopieren.');
      else reportDownload('Der Download konnte hier nicht angefordert werden. Dein Text bleibt unverändert. Du kannst ihn weiterhin kopieren oder den Download erneut versuchen.','Der Download konnte nicht angefordert werden. Dein Text bleibt unverändert; du kannst ihn kopieren oder es erneut versuchen.');
    },true);
    const print=button('Druckvorschau öffnen',()=>{
      if(!alive()||token!==editorToken)return;
      closePrintPreview();
      const dispose=openTextPrintPreview(literals.text,{returnFocus:print});
      if(dispose)closePrintPreview=dispose;
      else reportDownload('Die Druckvorschau ist hier nicht verfügbar. Dein Text bleibt unverändert. Du kannst ihn kopieren oder als Textdatei mitnehmen.');
    },true);
    exportArea.append(el('summary','Text als Datei mitnehmen'),el('p','Lädt nur den aktuellen Text als UTF-8-Datei „mein-text.txt“ herunter – auch wenn das Speichern in der App nicht geklappt hat. Der Browser bestimmt, wo die Datei landet; bitte den Download prüfen. Namen und Anlass sind nur enthalten, wenn du sie in den Text übernommen hast.'),download,downloadFeedback,el('p','Du kannst den aktuellen Text auch drucken oder im Druckdialog als PDF speichern, falls dein Gerät dies anbietet.'),print);
    const favourite=button('',async()=>{
      if(!alive()||token!==editorToken||!favouritesReady||favourite.disabled)return;
      const hadFocus=document.activeElement===favourite;let focusDeparted=false;
      const relinquish=event=>{if(event.type!=='blur'||event.target===globalThis)focusDeparted=true;};
      document.addEventListener('pointerdown',relinquish,true);document.addEventListener('keydown',relinquish,true);document.addEventListener('focusin',relinquish,true);globalThis.addEventListener('blur',relinquish);
      favourite.disabled=true;
      const state=currentFavourite;state.busy=true;
      try {
        favourites=await toggleStored(ctx.store,'texts.favourites',item.id,allowed,!favourites.includes(item.id));
        // A committed favourite refreshes the current selection even after Back.
        // Only editor-specific feedback belongs to the initiating generation.
        if(alive()){renderResults();favouriteAvailability();}
        if(alive()&&token===editorToken)say('Favoriten gespeichert.');
      }catch{if(alive()&&token===editorToken)say('Favorit konnte nicht gespeichert werden. Bitte versuche es erneut.');}finally{
        document.removeEventListener('pointerdown',relinquish,true);document.removeEventListener('keydown',relinquish,true);document.removeEventListener('focusin',relinquish,true);globalThis.removeEventListener('blur',relinquish);
        state.busy=false;favouriteAvailability();
        if(alive()&&token===editorToken&&currentFavourite===state&&hadFocus&&!focusDeparted&&document.activeElement===document.body&&!favourite.disabled)favourite.focus();
      }
    },true);
    if(!blankOwn){currentFavourite={control:favourite,id:item.id,busy:false};favouriteAvailability();}
    const favouriteNotice=el('p','Die ursprüngliche Vorlage dieses eigenen Textes ist nicht mehr im aktuellen Katalog. Der eigene Text bleibt lesbar, bearbeitbar, kopierbar und speicherbar; als Vorlagenfavorit kann er nicht mehr hinzugefügt werden.','notice');favouriteNotice.hidden=allowed.has(item.id);
    editor.append(...(blankOwn?[field('Titel oder Betreff',title)]:[]),field('Name oder Namen',name),field('Anlass in eigenen Worten',event),...(blankOwn?[]:[el('p','„Name und Anlass übernehmen“ setzt den Text auf die Vorlage zurück und ersetzt bisherige Änderungen. Für eine förmliche Anrede bitte den passenden Namen einschließlich Titel eintragen.'),apply,applyFeedback]),field('Dein Text zum Bearbeiten und Kopieren',draft),lineEndNotice,review,corrections,el('p',blankOwn?'Schreibe deinen eigenen Text frei. Titel, Name, Anlass und Text bleiben lokal auf diesem Gerät. Änderungen werden automatisch gespeichert. Warte auf die Speicherbestätigung, bevor du die App schließt. Eigene Texte sind auch in deiner Sicherungsdatei enthalten. Browserdaten löschen entfernt die lokalen Texte.':'Ergänze bei Einladungen bitte Datum, Uhrzeit und Ort. Prüfe den Gruß vor dem Versenden. Änderungen werden automatisch als eigene Texte gespeichert. Warte auf die Speicherbestätigung, bevor du die App schließt. Favoriten merken die unveränderte Vorlage. Eigene Texte sind auch in deiner Sicherungsdatei enthalten. Browserdaten löschen entfernt die lokalen Texte.'),save,saveStatus,...(duplicate?[duplicate]:[]),...(remove?[remove,deleteArea]:[]),copy,copyFeedback,exportArea,...(blankOwn?[]:[favouriteNotice,favourite]),el('p','Quelle: eigener Originaltext. Redaktioneller Eigencheck, keine unabhängige Fachprüfung.','muted'));
    if(!ctx.setBack)editor.append(button('← Zur Textauswahl',closeEditor,true));
    editor.tabIndex=-1;
    const stickyNav=document.querySelector('.site-header>nav');
    editor.style.scrollMarginTop=`${Math.ceil(stickyNav?.getBoundingClientRect().height||0)+12}px`;
    editor.focus({preventScroll:true});
    editor.scrollIntoView({block:'start'});
  }
  root.append(persistenceNotice,draftNotice,retryDrafts,createOwn,categories,editor,results);
  updateFilters();
  async function loadOwn(){
    try{own=readOwnTexts(await ctx.store.get(OWN_TEXTS_KEY,{version:1,items:[]}));ownReady=true;ownBlocked=false;for(const d of drafts.values())void d.flush();if(!alive())return;persistenceNotice.textContent='';}
    catch{if(!alive())return;ownBlocked=true;persistenceNotice.textContent='Eigene Texte konnten nicht sicher gelesen werden. Die gespeicherten Daten bleiben unverändert. Speichern ist hier gesperrt; Vorlagen kannst du weiter bearbeiten und kopieren. Bitte erneut versuchen oder deine Eingabe außerhalb der App aufbewahren.';}
    draftFeedback();
  }
  void loadOwn();
  void (async()=>{
    try{
      const value=idList(await ctx.store.get('texts.favourites',[]),allowed);
      if(!alive())return;
      favourites=value;favouritesReady=true;favouriteAvailability();renderResults();
    }catch{say('Gespeicherte Favoriten konnten nicht geladen werden. Merken bleibt gesperrt. Bitte später erneut öffnen.');}
  })();
  return ()=>{closePrintPreview();ctx.setUpdateActivity?.('text-editor',false);active=false;clearBack();editorToken++;editorOpener=null;editorOpenerKey=null;selected=null;currentSave=null;currentFavourite=null;currentDraft=null;refreshEditor=()=>{};};
}
