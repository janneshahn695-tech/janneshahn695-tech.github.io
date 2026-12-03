import { localDate, shiftDate, viewRange, occurrences, validateEvent, validDate, upsertEvent, dueReminders, nextOccurrences } from './calendar-domain.mjs';
import {EVENT_KEY,UNDO_KEY,validCalendarEvent,validCalendarUndo,deleteCalendar,undoCalendar} from './calendar-state.mjs';
import {calendarSession} from './calendar-session.mjs';
import {DRAFT_KEY,sameDraft,draftSnapshot} from './calendar-draft-state.mjs';
import {recipePlanFromEvent} from './recipe-calendar-plan.mjs';
export * from './calendar-domain.mjs';
const DISMISS_KEY='calendar.dismissed';
// Compare the saved editor's complete JSON preimage, including opaque metadata.
// Object key order is immaterial; array order and all field values are not.
function sameSavedEvent(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a)&&a.length!==b.length)return false;
 const keys=Object.keys(a);
 return keys.length===Object.keys(b).length&&keys.every(key=>Object.hasOwn(b,key)&&sameSavedEvent(a[key],b[key]));
}
const frequencies=[['none','Nicht wiederholen'],['daily','Täglich'],['weekly','Wöchentlich'],['monthly','Monatlich'],['yearly','Jährlich']];
const reminderOptions=[['','Keine Erinnerung'],['0','Zum Termin'],['60','Eine Stunde vorher'],['1440','Am Tag vorher'],['10080','Eine Woche vorher']];
const nice=date=>new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));
const searchable=text=>String(text??'').normalize('NFKC').toLocaleLowerCase('de-DE').trim().replace(/\s+/g,' ');
export function buildCalendarSearchIndex(rows){
 if(!Array.isArray(rows))return [];
 const counts=new Map();for(const row of rows)if(typeof row?.id==='string')counts.set(row.id,(counts.get(row.id)||0)+1);
 return rows.filter(row=>validCalendarEvent(row)&&counts.get(row.id)===1).map(row=>({row,haystack:searchable(`${row.title} ${row.description}`)})).sort((a,b)=>a.row.date.localeCompare(b.row.date)||a.row.time.localeCompare(b.row.time)||a.row.title.localeCompare(b.row.title,'de'));
}
export function calendarSearchMatches(index,query,limit=50){
 const needle=searchable(query);if(!needle||!Array.isArray(index))return {total:0,rows:[]};
 const maximum=Number.isInteger(limit)&&limit>0?Math.min(limit,50):50,rows=[];let total=0;
 for(const entry of index)if(entry?.row&&typeof entry.haystack==='string'&&entry.haystack.includes(needle)){total++;if(rows.length<maximum)rows.push(entry.row);}
 return {total,rows};
}
function el(tag,text,cls){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;}
function button(text,action,cls='button'){const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;}
function field(form,label,name,type,value){const wrap=el('label',undefined,'field');wrap.append(el('span',label));const input=el(type==='textarea'?'textarea':'input');if(type!=='textarea')input.type=type;input.name=name;input.value=value;wrap.append(input);form.append(wrap);return input;}
function select(form,label,name,options,value){const wrap=el('label',undefined,'field');wrap.append(el('span',label));const input=el('select');input.setAttribute('aria-label',label);input.name=name;for(const [v,t]of options){const option=el('option',t);option.value=v;input.append(option);}input.value=String(value??'');wrap.append(input);form.append(wrap);return input;}
export function birthdayGreetingSeed(event){
 if(!event||event.kind!=='birthday'||typeof event.title!=='string')return null;
 const match=event.title.trim().match(/^Geburtstag\s+von\s+(.+)$/i);
 return {occasion:'geburtstag',name:(match?.[1]??'').trim().slice(0,120),event:'Geburtstag'};
}
export async function mount(root,ctx){
 if(document.head&&!document.querySelector('link[data-calendar-style]')){const link=el('link');link.rel='stylesheet';link.href=new URL('./calendar.css',import.meta.url).href;link.setAttribute('data-calendar-style','');document.head.append(link);}
 let disposed=false,pending=false,generation=0,events=[],undo=null,dismissed=[],anchor=validDate(ctx.initialDate)?ctx.initialDate:localDate(),view='day';
 const session=calendarSession(ctx.store);
 let captureDraft=()=>{},activeWork=null,stopSession=()=>{},deferredReturnFocus=null;
 let releaseBack=()=>{};
 function localBack(action){releaseBack();releaseBack=ctx.setBack?.(action?()=>{if(live())return action();}:null)||(()=>{});}
 function publishUpdateActivity(){ctx.setUpdateActivity?.('calendar-editor',Boolean(activeWork||pending||session.busy));}
 function closeEditor(){captureDraft();captureDraft=()=>{};activeWork=null;publishUpdateActivity();generation++;releaseBack();releaseBack=()=>{};editor.replaceChildren();}
 function leaveEditor(returnFocus=null){closeEditor();const fallback=primary.querySelector?.('button');const target=returnFocus?.isConnected&&!returnFocus.disabled?returnFocus:fallback;target?.focus();deferredReturnFocus=returnFocus?.isConnected&&returnFocus.disabled?{target:returnFocus,active:document.activeElement}:null;}
 const page=el('section',undefined,'stack calendar'),title=el('h2','Kalender'),message=el('p',undefined,'notice');message.setAttribute('role','status');
 const reminderArea=el('section',undefined,'stack'),upcomingArea=el('section',undefined,'stack'),toolbar=el('div',undefined,'row'),navigation=el('div',undefined,'row'),heading=el('h3'),calendar=el('div',undefined,'stack'),editor=el('section',undefined,'stack');
 reminderArea.setAttribute('aria-live','polite');reminderArea.setAttribute('aria-label','Erinnerungen');
 upcomingArea.setAttribute('role','region');upcomingArea.setAttribute('aria-label','Meine nächsten Termine');
 const more=el('details',undefined,'calendar-options'),moreBody=el('div',undefined,'stack');
 more.append(el('summary','Weitere Kalenderfunktionen'),moreBody);
 moreBody.append(toolbar,el('p','Ihre Termine bleiben auf diesem Gerät. Sichern und wiederherstellen können Sie die Daten auf der Startseite.','muted'));
 navigation.className='row calendar-date-navigation';navigation.setAttribute('role','group');navigation.setAttribute('aria-label','Datum auswählen');
 const primary=el('div',undefined,'row');
 page.append(title,message,el('p','Erinnerungen erscheinen nur, solange diese App geöffnet und sichtbar ist. Kein Ton und keine Handy-Nachricht.','muted'),reminderArea,upcomingArea,primary,heading,navigation,more,calendar,editor);root.append(page);
 const live=()=>!disposed&&root.isConnected!==false&&page.isConnected!==false;
 const tell=text=>{if(!live())return;message.textContent=text;ctx.announce?.(text);};
 const retainedArea=el('section',undefined,'stack');if(primary.after)primary.after(retainedArea);else page.append(retainedArea);
 function renderRetained(){
  if(!live())return;retainedArea.replaceChildren();
  const durable=session.durable;
  if(durable?.error||(session.draft?.failed&&!durable?.secured&&!session.busy)){retainedArea.append(el('p','Deine Eingaben sind noch nicht gespeichert. Lass die App bitte offen.','notice'),button('Noch einmal speichern',()=>session.retry()));}
  else if(durable?.secured&&session.draft)retainedArea.append(el('p','Entwurf auf diesem Gerät gesichert. Der Termin ist noch nicht übernommen.','notice'));
  else if(session.draft&&!session.busy)retainedArea.append(el('p','Entwurf wird gesichert. Noch nicht bestätigt. Lass die App bitte offen.','notice'));
  if(session.busy){retainedArea.append(el('p','Ein begonnener Speichervorgang läuft noch. Bitte warten.','notice'));return;}
  if(!session.draft||activeWork===session.draft)return;
  retainedArea.append(el('p',durable?.secured?'Ein gesicherter Entwurf ist vorhanden. Bitte fortsetzen oder bewusst verwerfen.':'Eine Kalendereingabe ist in dieser geöffneten App erhalten. Noch nicht bestätigte Änderungen können beim Schließen verloren gehen.','notice'),button('Eingabe fortsetzen',()=>openEditor(null,'appointment',session.draft)),button('Eingabe verwerfen',()=>{session.discard();tell('Eingabe verworfen. Gespeicherte Termine bleiben unverändert.');},'button secondary'));
 }
 const undoArea=el('div',undefined,'stack');primary.after?.(undoArea);if(!primary.after)page.append(undoArea);
 try {events=await ctx.store.get(EVENT_KEY,[]);undo=await ctx.store.get(UNDO_KEY,null);dismissed=await ctx.store.get(DISMISS_KEY,[]);if(!Array.isArray(events)||!Array.isArray(dismissed)||!validCalendarUndo(undo))throw new Error('Gespeicherte Kalenderdaten sind nicht lesbar.');}
 catch(error){ctx.reportError?.(error,'calendar.load');tell('Kalender konnte nicht geladen werden. Bitte zur Startseite gehen und den Kalender erneut öffnen.');return ()=>{disposed=true;};}
 await session.load();
 if(!live())return ()=>{};
 const invalid=events.filter(e=>validateEvent(e).length).length;
 if(invalid)tell(`${invalid} gespeicherte Termine sind ungültig und werden nicht angezeigt. Bitte zuerst eine Datensicherung erstellen.`);
 let searchIndex=buildCalendarSearchIndex(events);
 const searchPanel=el('section',undefined,'stack calendar-search'),searchInput=field(searchPanel,'Termine suchen','calendar-search','search',''),searchStatus=el('p','Geben Sie einen Namen oder ein Wort aus der Beschreibung ein.','muted'),searchResults=el('div',undefined,'stack calendar-search-results');
 searchStatus.setAttribute('role','status');searchStatus.setAttribute('aria-live','polite');searchStatus.setAttribute('aria-atomic','true');
 searchInput.maxLength=120;searchInput.autocomplete='off';searchPanel.append(searchStatus,searchResults);moreBody.append(searchPanel);
 function renderSearch(){
  if(!live())return;searchResults.replaceChildren();const query=searchable(searchInput.value);
  if(!query){searchStatus.textContent='Geben Sie einen Namen oder ein Wort aus der Beschreibung ein.';return;}
  const matches=calendarSearchMatches(searchIndex,query);
  searchStatus.textContent=matches.total===1?'1 Termin gefunden':`${matches.total} Termine gefunden`;
  for(const row of matches.rows){
   const card=el('article',undefined,'card stack');card.append(el('h4',row.title),el('p',`${nice(row.date)}, ${row.time} Uhr`));
   if(row.description)card.append(el('p',row.description));
   if(row.recurrence!=='none')card.append(el('p',`Serienbeginn · ${frequencies.find(([value])=>value===row.recurrence)?.[1]??'Wiederholung'}`,'badge'));
   const open=button(`Im Kalender öffnen: ${row.title}`,()=>{closeEditor();anchor=row.date;view='day';render();const target=[...(calendar.querySelectorAll?.('button')??[])].find(control=>control.dataset?.calendarEventId===String(row.id)&&control.dataset?.calendarOccurrenceDate===row.date);target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center',behavior:'instant'});},'button secondary');
   card.append(open);searchResults.append(card);
  }
  if(matches.total>matches.rows.length)searchResults.append(el('p',`Weitere ${matches.total-matches.rows.length} Treffer werden nicht angezeigt. Bitte genauer suchen.`,'muted'));
 }
 searchInput.addEventListener('input',renderSearch);
 function busy(){publishUpdateActivity();for(const control of page.querySelectorAll?.('button,input,textarea,select')??[])control.disabled=Boolean(control.calendarUnavailable)||((pending||session.busy)&&!control.calendarNavigation)||(Boolean(session.durable&&!session.durable.loaded)&&!control.calendarNavigation&&control.textContent!=='Noch einmal speichern');page.setAttribute('aria-busy',String(pending||session.busy));const request=deferredReturnFocus;if(request&&!session.busy){deferredReturnFocus=null;if(request.target.isConnected&&!request.target.disabled&&document.activeElement===request.active)request.target.focus();}}
 function renderUndo(){if(!live())return;undoArea.replaceChildren();if(!undo)return;const operationId=undo.operationId;undoArea.append(el('p','Macht den zuletzt gelöschten Termin mit allen Angaben wieder sichtbar. Bei Wiederholung gilt dies für die ganze Reihe. Bleibt bis zum nächsten Löschen verfügbar.','muted'),button('Löschen rückgängig machen',()=>mutate(state=>undoCalendar(state,operationId),'Löschen rückgängig gemacht.'),'button secondary'));busy();}
 async function mutate(fn,success,onCommitted=()=>{},inputsRetained=()=>true,work=null){
  if(pending||session.busy||!live())return false;if(work&&!session.begin(work))return false;pending=true;const token=generation;busy();tell('Wird gespeichert …');let committed=false,result;
  const ownsStatus=()=>token===generation||message.textContent==='Wird gespeichert …'||message.textContent==='Eingabe geschlossen. Der begonnene Speichervorgang läuft weiter.';
  function reconcile(rows,inverse){events=rows;undo=inverse;searchIndex=buildCalendarSearchIndex(events);render();renderUndo();renderReminders();}
  try{
   if(work)await session.flush();
   result=await ctx.store.atomic(work?[EVENT_KEY,UNDO_KEY,DRAFT_KEY]:[EVENT_KEY,UNDO_KEY],state=>{if(work)session.durable?.guard(state);const next=fn(state);return work?{...next,[DRAFT_KEY]:null}:next;});committed=true;onCommitted();if(work)session.committed(work);
   const [latestEvents,latestUndo]=await Promise.all([ctx.store.get(EVENT_KEY,[]),ctx.store.get(UNDO_KEY,null)]);
   if(!live())return true;
   // The current list is independent of the submitted editor's step generation.
   reconcile(latestEvents,latestUndo);if(ownsStatus())tell(success);return true;
  }catch(error){if(work&&!committed)session.failed(work);ctx.reportError?.(error,'calendar.save');if(live()){if(committed){reconcile(result[EVENT_KEY],result[UNDO_KEY]);if(ownsStatus())tell('Gespeichert. Die Ansicht konnte nicht erneut geladen werden. Bitte den Kalender erneut öffnen.');}else if(ownsStatus())tell(inputsRetained()?'Nicht gespeichert. Ihre Eingaben bleiben erhalten. Bitte noch einmal versuchen. Kalender bei zwischenzeitlichen Änderungen erneut öffnen.':'Nicht gespeichert. Die Eingabe wurde geschlossen und ist nicht mehr vorhanden. Bitte den Termin neu eintragen.');}return committed;
  }finally{pending=false;if(work)session.finish();if(live()){busy();renderRetained();}}
 }
 function renderReminders(){
  if(disposed)return;
  reminderArea.replaceChildren();
  const due=dueReminders(events,new Date(),dismissed);
  if(!due.length)return;
  reminderArea.append(el('h3','Fällige Erinnerungen'));
  for(const [position,e] of due.entries()){
   const card=el('article',undefined,'card stack');
   let control;
   control=button('Erinnerung gelesen',async event=>{
    const keyboardTriggered=event?.detail===0&&document.activeElement===control;
    try{
     await ctx.store.update(DISMISS_KEY,ids=>[...new Set([...ids,e.occurrenceId])].slice(-1000),[]);
     dismissed=await ctx.store.get(DISMISS_KEY,[]);
     if(!disposed){
      const focusStillOwned=keyboardTriggered&&document.activeElement===control;
      renderReminders();
      if(focusStillOwned){
       const remaining=[...reminderArea.querySelectorAll('[data-calendar-reminder]')];
       const target=remaining[Math.min(position,remaining.length-1)]??primary.querySelector('button');
       if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'center'});}
      }
      tell('Erinnerung als gelesen markiert.');
     }
    }catch(error){
     ctx.reportError?.(error,'calendar.save');
     tell('Erinnerung konnte nicht als gelesen gespeichert werden. Bitte noch einmal versuchen.');
    }
   },'button secondary');
   control.dataset.calendarReminder='';
   card.append(el('p',`${e.title} – ${nice(e.date)}, ${e.time} Uhr`),control);
   reminderArea.append(card);
  }
 }
 function renderUpcoming(){
  if(disposed)return;
  upcomingArea.replaceChildren();
  const rows=nextOccurrences(events,new Date(),3);
  if(!rows.length){upcomingArea.hidden=true;return;}
  upcomingArea.hidden=false;upcomingArea.append(el('h3','Meine nächsten Termine'),el('p','Bis zu drei verschiedene gespeicherte Termine, zeitlich sortiert. Serien erscheinen mit ihrem nächsten Termin.','muted'));
  for(const row of rows){
   const card=el('article',undefined,'card stack');card.dataset.upcomingCalendarEvent=String(row.id);card.append(el('h4',row.title),el('p',`${nice(row.date)} · ${row.time} Uhr`));
   const open=button(`Im Kalender öffnen: ${row.title}`,()=>{closeEditor();anchor=row.date;view='day';render();const target=[...(calendar.querySelectorAll?.('button')??[])].find(control=>control.dataset?.calendarEventId===String(row.id)&&control.dataset?.calendarOccurrenceDate===row.date);target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center',behavior:'instant'});},'button secondary');
   card.append(open);upcomingArea.append(card);
  }
 }
 function openEditor(original=null,template='appointment',resume=null,returnFocus=null,returnOccurrence=null,prefill=null){
  if(pending||session.busy||!live())return;if(session.draft&&!resume){renderRetained();tell('Bitte die erhaltene Eingabe fortsetzen oder ausdrücklich verwerfen.');return;}closeEditor();if(resume)original=resume.original;let editorToken=generation;
  editor.replaceChildren();const birthday=template==='birthday';const initial=resume?.initial??original??prefill??{title:birthday?'Geburtstag von ':template==='doctor'?'Arzttermin':template==='coffee'?'Kaffee mit Freunden':'',date:anchor,time:birthday?'09:00':'10:00',description:'',recurrence:birthday?'yearly':'none',until:'',reminder:birthday?1440:60,kind:birthday?'birthday':'appointment'};
  editor.append(el('h3',original?'Termin bearbeiten oder verschieben':'Neuen Termin eintragen'));
  if(prefill){const planned=recipePlanFromEvent(prefill);editor.append(el('p',planned?`Aus dem Rezept „${planned.recipeTitle}“ vorgefüllt. Datum und Uhrzeit können Sie frei wählen.`:`Aus dem Termin am ${nice(prefill.date)} vorgefüllt. Die Kopie ist einmalig.`,'notice'));}
  if(original?.recurrence!=='none'&&original)editor.append(el('p','Änderungen und Löschen gelten für die gesamte Reihe, auch für frühere Termine. Das Datum ist der ursprüngliche Beginn der Reihe.','notice'));
  const form=el('form',undefined,'stack');const errors=el('p',undefined,'notice');errors.setAttribute('role','alert');
  const guided=!original,progress=el('p',undefined,'badge'),what=el('div',undefined,'stack'),when=el('div',undefined,'stack'),at=el('div',undefined,'stack');
  let step=resume?.step??0,draftId=resume?.draftId??original?.id??globalThis.crypto.randomUUID(),committedDraft=resume?.committedDraft??null;
  const work=resume??{original:original?structuredClone(original):null,initial:structuredClone(initial),failed:false};activeWork=work;publishUpdateActivity();
  if(guided){form.noValidate=true;progress.setAttribute('aria-live','polite');form.append(progress,what,when,at);}
  const name=field(guided?what:form,'Wie heißt der Termin?','title','textarea',initial.title);name.required=true;name.maxLength=120;
  // Native textareas display CR/CRLF as LF; retain each untouched raw model value.
  let titleEdited=resume?.titleEdited??false,descriptionEdited=resume?.descriptionEdited??false;
  name.addEventListener('input',()=>{titleEdited=true;});
  const date=field(guided?when:form,'Datum','date','date',initial.date);date.required=true;date.min='1900-01-01';date.max='2199-12-31';
  const time=field(guided?at:form,'Uhrzeit','time','time',initial.time);time.required=true;
  const summary=el('p',undefined,'calendar-draft-summary');if(guided)at.append(summary);
  const extra=el('details',undefined,'calendar-options'),extraBody=el('div',undefined,'stack');
  extra.append(el('summary','Weitere Angaben zum Termin'),extraBody);
  const reminder=select(guided?extraBody:form,'Wann möchten Sie hier erinnert werden?','reminder',reminderOptions,initial.reminder);
  (guided?extraBody:form).append(el('p','Erinnerungen sehen Sie in der geöffneten und sichtbaren App. Kein Ton und keine Nachricht auf dem Handy.','muted'));
  (guided?at:form).append(extra);
  extra.open=Boolean(original&&(initial.recurrence!=='none'||initial.until||initial.description||initial.kind==='birthday'));
  const description=field(extraBody,'Beschreibung (freiwillig)','description','textarea',initial.description);description.maxLength=2000;
  description.addEventListener('input',()=>{descriptionEdited=true;});
  const kind=select(extraBody,'Art des Termins','kind',[['appointment','Termin'],['birthday','Geburtstag']],initial.kind);
  const recurrence=select(extraBody,'Wiederholung','recurrence',frequencies,initial.recurrence);
  const until=field(extraBody,'Wiederholen bis einschließlich (freiwillig)','until','date',initial.until??'');until.min='1900-01-01';until.max='2199-12-31';
  function syncRecurrenceEnd(clear=false){const repeated=recurrence.value!=='none';if(!repeated&&clear)until.value='';until.calendarUnavailable=!repeated;until.disabled=!repeated;}
  kind.addEventListener('change',()=>{if(kind.value==='birthday')recurrence.value='yearly';syncRecurrenceEnd();});
  recurrence.addEventListener('change',()=>syncRecurrenceEnd(true));
  extraBody.append(el('p','Fehlt der Tag in einem Monat, erscheint der Termin am letzten Tag des Monats. Der 29. Februar wird in anderen Jahren zum 28. Februar. Gibt es die Uhrzeit wegen der Zeitumstellung nicht, fällt dieser Termin aus.','muted'));
  form.append(errors);
  const save=el('button','Termin speichern','button');save.type='submit';
  const cancel=button('Abbrechen',()=>{captureDraft();session.discard(work);leaveEditor(returnFocus);renderRetained();tell(pending?'Eingabe geschlossen. Der begonnene Speichervorgang läuft weiter.':'Eingabe abgebrochen.');},'button secondary');cancel.calendarNavigation=true;
  const previous=button('Vorheriger Schritt',()=>showStep(step-1),'button secondary');previous.calendarNavigation=true;
  if(guided&&!ctx.setBack)form.append(previous);
  form.append(save,cancel);
  function draftSummary(){summary.textContent=`${name.value.trim()} – ${validDate(date.value)?nice(date.value):date.value}${date.value?' · ':''}${time.value} Uhr. Erinnerung: ${reminderOptions.find(([v])=>v===reminder.value)?.[1]??'Keine Erinnerung'}. ${frequencies.find(([v])=>v===recurrence.value)?.[1]??''}${recurrence.value!=='none'&&until.value?` bis ${until.value}`:''}.${kind.value==='birthday'?(recurrence.value==='yearly'?' Geburtstag: jährliche Wiederholung.':' Geburtstag.'):''}${description.value?` Notiz: ${description.value}`:''}`;}
  function showStep(value){
   if(!live()||generation!==editorToken)return;
   generation++;editorToken=generation;step=value;errors.textContent='';what.hidden=step!==0;when.hidden=step!==1;at.hidden=step!==2;previous.hidden=step===0;
   progress.textContent=`Schritt ${step+1} von 3 – ${['Was?','Wann?','Uhrzeit?'][step]}`;
   save.textContent=['Weiter zum Datum','Weiter zur Uhrzeit','Termin speichern'][step];
   localBack(()=>{if(step>0)showStep(step-1);else{leaveEditor(returnFocus);renderRetained();}});draftSummary();captureDraft();[name,date,time][step].focus();
  }
  const controls={title:name,date,time,description,reminder,kind,recurrence,until};
  if(resume?.values)for(const [key,control]of Object.entries(controls))control.value=resume.values[key];
  syncRecurrenceEnd(true);
  if(resume)extra.open=resume.extraOpen;
  const dirty=Object.fromEntries(Object.keys(controls).map(key=>[key,resume?.dirty?.[key]??false]));
  let captureEnabled=Boolean(resume),lastCaptured=resume?draftSnapshot(resume):null;
  function capture(){if(work.discarded||work.consumed)return;work.values=Object.fromEntries(Object.entries(controls).map(([key,control])=>[key,control.value]));Object.assign(work,{step,draftId,committedDraft,titleEdited,descriptionEdited,dirty:{...dirty},extraOpen:extra.open});if(captureEnabled){const snapshot=draftSnapshot(work);if(!sameDraft(snapshot,lastCaptured)){lastCaptured=snapshot;session.capture(work);}}}
  captureDraft=capture;
  for(const [key,control]of Object.entries(controls))for(const type of ['input','change'])control.addEventListener(type,()=>{dirty[key]=true;if(key==='title')titleEdited=true;if(key==='description')descriptionEdited=true;work.consumed=false;captureEnabled=true;capture();});
  extra.addEventListener('toggle',()=>{if(live()&&generation===editorToken&&captureEnabled)capture();});
  if(guided){form.addEventListener('input',draftSummary);form.addEventListener('change',draftSummary);}
  form.addEventListener('submit',async event=>{event.preventDefault();if(pending||session.busy||!live()||generation!==editorToken)return;
   if(guided&&birthday&&name.value.trim()==='Geburtstag von'){if(step!==0)showStep(0);errors.textContent='Bitte den Namen ergänzen oder einen anderen Titel eingeben.';name.focus();return;}
   if(guided&&step<2){const control=step===0?name:date;const invalid=step===0?(!name.value.trim()||name.value.length>120):validateEvent({...initial,title:'Datum',date:date.value,time:'12:00'}).some(e=>e.includes('Datum'));
    if(invalid){errors.textContent=step===0?'Bitte einen Titel mit höchstens 120 Zeichen eingeben.':'Bitte ein gültiges Datum von 1900 bis 2199 wählen.';control.focus();return;}captureEnabled=true;showStep(step+1);return;}
   if(guided){const invalid=[name,date,time,reminder,description,kind,recurrence,until].find(control=>control.validity?.valid===false);if(invalid){showStep(invalid===name?0:invalid===date?1:2);if(extraBody.contains(invalid))extra.open=true;errors.textContent=invalid===name?'Bitte einen Titel mit höchstens 120 Zeichen eingeben.':invalid===date?'Bitte ein gültiges Datum von 1900 bis 2199 wählen.':invalid===time?'Bitte eine gültige Uhrzeit eingeben.':invalid===until?'Bitte das Ende der Wiederholung vervollständigen oder ein gültiges Datum von 1900 bis 2199 wählen.':'Bitte die markierte Angabe vervollständigen oder berichtigen.';invalid.focus();return;}}
   const next={...(original??prefill??{}),id:draftId??=globalThis.crypto.randomUUID(),title:(original||prefill||resume)&&!titleEdited?initial.title:name.value.trim(),date:date.value,time:time.value,description:(original||prefill||resume)&&!descriptionEdited?initial.description:description.value.trim(),kind:kind.value,recurrence:recurrence.value,until:recurrence.value==='none'?'':until.value,reminder:reminder.value===''?null:Number(reminder.value)};const found=validateEvent(next);if(found.length){
    if(guided){if(!next.title||next.title.length>120)showStep(0);else if(found.some(e=>e.includes('Datum')))showStep(1);else if(found.some(e=>e.includes('Uhrzeit')))time.focus();else{extra.open=true;until.focus();}}
    errors.textContent=found.join(' ');if(!guided)name.focus();return;}save.disabled=true;
   capture();const submitToken=generation;
   const ok=await mutate(state=>{const current=state[EVENT_KEY]??[],row=current.find(e=>e.id===next.id);if(original&&!row)throw new Error('Dieser Termin wurde inzwischen gelöscht. Bitte abbrechen und neu anlegen.');
    // Recheck this target inside the canonical transaction, never the whole list.
    if(original&&!sameSavedEvent(row,original))throw new Error('Dieser Termin wurde inzwischen geändert. Bitte Kalender erneut öffnen.');
    // A committed guided draft remains the same event across step navigation.
    // Only its own last committed scalar snapshot may be replaced, never a foreign change/deletion.
    if(guided&&(committedDraft?(!row||Object.keys(row).length!==Object.keys(committedDraft).length||Object.keys(committedDraft).some(k=>row[k]!==committedDraft[k])):row))throw new Error('Dieser Termin wurde inzwischen geändert oder gelöscht. Bitte Kalender erneut öffnen.');
    return {...state,[EVENT_KEY]:upsertEvent(current,next)};},'Termin gespeichert.',()=>{if(guided)committedDraft={...next};capture();},()=>editor.contains(form),work);
   if(!live()||generation!==submitToken)return;save.disabled=false;if(!ok)errors.textContent='Nicht gespeichert. Ihre Eingaben bleiben erhalten. Bitte noch einmal versuchen.';if(ok){const retainOccurrence=Boolean(returnOccurrence?.date&&original&&next.date===original.date&&next.recurrence===original.recurrence&&next.until===original.until);anchor=retainOccurrence?returnOccurrence.date:next.date;leaveEditor();render();const controls=[...(calendar.querySelectorAll?.('button')??[])];const target=controls.find(control=>control.dataset?.calendarEventId===String(next.id)&&(!retainOccurrence||control.dataset?.calendarOccurrenceDate===returnOccurrence.date))??controls.find(control=>control.dataset?.calendarEventId===String(next.id));target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'center',behavior:'instant'});}
  });editor.append(form);if(guided)showStep(step);else name.focus();renderRetained();busy();editor.scrollIntoView?.({block:'start',behavior:'instant'});
 }
 function confirmDelete(original,opener){if(pending||session.busy||!live())return;closeEditor();const token=generation,displayed=structuredClone(original);editor.append(el('h3','Termin wirklich löschen?'),el('p',original.recurrence==='none'?original.title:`${original.title}: Die gesamte Terminreihe wird gelöscht.`));const confirm=button('Ja, Termin löschen',async event=>{const keyboardTriggered=event?.detail===0&&document.activeElement===confirm,operationId=globalThis.crypto.randomUUID();let focusMoved=false;const watchFocus=next=>{if(next.target!==confirm)focusMoved=true;};if(keyboardTriggered)document.addEventListener('focusin',watchFocus,true);let ok=false;try{ok=await mutate(state=>deleteCalendar(state,displayed,operationId),'Termin gelöscht. Sie können das Löschen rückgängig machen.');}finally{if(keyboardTriggered)document.removeEventListener('focusin',watchFocus,true);}if(ok&&live()&&token===generation){closeEditor();if(keyboardTriggered&&!focusMoved){const target=undoArea.querySelector?.('button');target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'nearest',behavior:'instant'});}}},'button danger');editor.append(confirm,button('Nein, behalten',()=>{if(pending)return;closeEditor();if(opener?.isConnected&&!opener.disabled)opener.focus();tell('Termin bleibt erhalten.');},'button secondary'));confirm.focus();}
 function render(){if(disposed)return;previous.textContent=view==='month'?'Monat davor':view==='week'?'Woche davor':'Tag davor';next.textContent=view==='month'?'Monat danach':view==='week'?'Woche danach':'Tag danach';previous.disabled=anchor==='1900-01-01';next.disabled=anchor==='2199-12-31';jump.value=anchor;calendar.className=view==='month'?'calendar-month':'stack';calendar.replaceChildren();const range=viewRange(anchor,view);heading.textContent=view==='month'?new Intl.DateTimeFormat('de-DE',{month:'long',year:'numeric'}).format(new Date(anchor+'T12:00:00')):view==='day'?nice(anchor):`${nice(range.start)} bis ${nice(range.end)}`;
  for(const b of toolbar.children)if(b.dataset?.view)b.setAttribute('aria-pressed',String(b.dataset.view===view));
  const rows=occurrences(events,range.start,range.end),dayControls=[];let date=range.start;
  while(date<=range.end){const day=el('section',undefined,'card stack');const current=date;
   day.append(el('h4',nice(date)+(date===localDate()?' – Heute':'')));
   const items=rows.filter(e=>e.date===date);
   if(!items.length)day.append(el('p','Keine Termine','muted'));
   for(const occurrence of items){const entry=el('article',undefined,'stack');const original=events.find(e=>e.id===occurrence.id);entry.append(el('h5',`${occurrence.time} Uhr · ${occurrence.title}`));if(occurrence.description)entry.append(el('p',occurrence.description));if(occurrence.recurrence!=='none')entry.append(el('p',frequencies.find(([v])=>v===occurrence.recurrence)[1],'badge'));const actions=el('div',undefined,'row'),edit=button('Bearbeiten / verschieben',()=>openEditor(original,'appointment',null,edit,{date:occurrence.date}),'button secondary');let copy;copy=button('Ähnlichen Termin eintragen',()=>openEditor(null,'appointment',null,copy,null,{title:original.title,date:occurrence.date,time:original.time,description:original.description,kind:original.kind,recurrence:'none',until:'',reminder:original.reminder}),'button secondary');const remove=button('Löschen',()=>confirmDelete(original,remove),'button danger'),greeting=birthdayGreetingSeed(original),planned=recipePlanFromEvent(original);if(planned){const openRecipe=button(`Rezept öffnen: ${planned.recipeTitle}`,()=>ctx.navigate('rezepte',{initialRecipe:planned}),'button secondary');openRecipe.dataset.calendarRecipeOpen=planned.recipeId;actions.append(openRecipe);}if(greeting){const prepare=button('Geburtstagsgruß vorbereiten',()=>ctx.navigate('texte',{initialText:greeting}),'button secondary');prepare.setAttribute('aria-label',greeting.name?`Geburtstagsgruß für ${greeting.name} vorbereiten`:`Geburtstagsgruß zu ${original.title} vorbereiten`);actions.append(prepare);}edit.dataset??={};edit.dataset.calendarEventId=String(original.id);edit.dataset.calendarOccurrenceDate=occurrence.date;actions.append(edit,copy,remove);entry.append(actions);day.append(entry);}
   if(view!=='day'){const openDay=button('Diesen Tag öffnen',()=>{const restore=document.activeElement===openDay;closeEditor();anchor=current;view='day';render();if(restore){createEvent.focus({preventScroll:true});createEvent.scrollIntoView({block:'center'});}},'button secondary');openDay.setAttribute('aria-label',`Diesen Tag öffnen: ${nice(current)}`);openDay.tabIndex=current===anchor?0:-1;openDay.addEventListener('keydown',event=>{const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];if(!delta)return;const target=dayControls[dayControls.indexOf(openDay)+delta];if(!target)return;event.preventDefault();for(const control of dayControls)control.tabIndex=-1;target.tabIndex=0;target.focus({preventScroll:true});target.scrollIntoView({block:'center'});});dayControls.push(openDay);day.append(openDay);}
   calendar.append(day);date=shiftDate(date,1);
  }
  renderRetained();renderSearch();renderUpcoming();
 }
 const createEvent=button('＋ Termin eintragen',()=>openEditor());primary.append(createEvent);
 for(const [v,t]of [['day','Tag'],['week','Woche'],['month','Monat']]){const b=button(t,()=>{closeEditor();view=v;render();},'button secondary');b.calendarNavigation=true;b.dataset??={};b.dataset.view=v;toolbar.append(b);}
 for(const [label,template]of [['🎂 Geburtstag','birthday'],['Vorlage: Arzttermin','doctor'],['Vorlage: Kaffeetreffen','coffee']]){let opener;opener=button(label,()=>openEditor(null,template,null,opener),'button secondary');toolbar.append(opener);}
 function move(direction){closeEditor();if(view==='month'){const [y,m]=anchor.split('-').map(Number);anchor=localDate(new Date(y,m-1+direction,1,12));}else anchor=shiftDate(anchor,direction*(view==='week'?7:1));if(anchor<'1900-01-01')anchor='1900-01-01';if(anchor>'2199-12-31')anchor='2199-12-31';render();}
 const previous=button('Tag davor',()=>move(-1),'button secondary'),next=button('Tag danach',()=>move(1),'button secondary');
 navigation.append(previous,button('Heute',()=>{closeEditor();anchor=localDate();render();},'button secondary'),next);
 const jump=field(moreBody,'Datum anzeigen','jump','date',anchor);jump.min='1900-01-01';jump.max='2199-12-31';jump.calendarNavigation=true;jump.addEventListener('change',()=>{if(validateEvent({title:'Datum',date:jump.value,time:'12:00',description:'',recurrence:'none',reminder:null,kind:'appointment'}).length===0){closeEditor();anchor=jump.value;render();}else{jump.value=anchor;tell('Bitte ein Datum von 1900 bis 2199 wählen.');}});
 for(const control of navigation.querySelectorAll?.('button')??[])control.calendarNavigation=true;
 let seenRevision=session.revision,refreshToken=0;
 stopSession=session.watch(()=>{
  if(!live())return;busy();renderRetained();
  if(seenRevision===session.revision)return;seenRevision=session.revision;const token=++refreshToken;if(pending)return;
  const revision=seenRevision,viewGeneration=generation;
  const ownsRefresh=()=>live()&&token===refreshToken&&revision===session.revision&&viewGeneration===generation;
  Promise.all([ctx.store.get(EVENT_KEY,[]),ctx.store.get(UNDO_KEY,null)]).then(([rows,inverse])=>{if(!ownsRefresh())return;events=rows;undo=inverse;searchIndex=buildCalendarSearchIndex(events);render();renderUndo();renderReminders();}).catch(error=>{if(!ownsRefresh())return;ctx.reportError?.(error,'calendar.load');tell('Gespeichert. Bitte den Kalender erneut öffnen, um die aktuelle Ansicht zu laden.');});
 });
 render();renderUndo();renderReminders();renderRetained();busy();if(recipePlanFromEvent(ctx.initialEvent)){anchor=ctx.initialEvent.date;view='day';render();openEditor(null,'appointment',null,null,null,ctx.initialEvent);}const timedRefresh=()=>{renderReminders();renderUpcoming();};const timer=setInterval(timedRefresh,30000);const onVisible=()=>{if(document.visibilityState==='visible')timedRefresh();};document.addEventListener('visibilitychange',onVisible);
 return ()=>{ctx.setUpdateActivity?.('calendar-editor',false);captureDraft();captureDraft=()=>{};stopSession();disposed=true;generation++;releaseBack();releaseBack=()=>{};clearInterval(timer);document.removeEventListener('visibilitychange',onVisible);};
}
