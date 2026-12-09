import { currentLessons as lessons } from '../data/help-lessons.js';
import { sources, reviewedAt } from '../data/help-sources.js';
import { selectDevice, lessonForDevice } from './help-domain.js';
import { lessonSupportForDevice, recordingEvidenceLabel } from './help-evidence.mjs';
import { helpProgress, progressForDevice, completedLessonIdsForDevice } from './help-progress.mjs';
import { helpNotes } from './help-notes.mjs';
import { helpPlan } from './help-plan.mjs';

// Literal substring search only: case-insensitive, with whitespace collapsed.
function searchText(value) { return value.toLocaleLowerCase('de-DE').trim().replace(/\s+/gu, ' '); }
export function searchHelpTopics(query, device) {
  const term = searchText(query);
  return lessons.map(item => lessonForDevice(item.id, device))
    .filter(item => !term || searchText([item.title, ...item.steps].join(' ')).includes(term))
    .map(({id, title}) => ({id, title}));
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, action, secondary = false) {
  const node = el('button', text, secondary ? 'button secondary' : 'button');
  node.type = 'button'; node.addEventListener('click', action); return node;
}
function stylesheet() {
  const href = new URL('./help.css', import.meta.url).href;
  if (!document.querySelector('link[data-help-style]')) {
    const link = el('link'); link.rel = 'stylesheet'; link.href = href;
    link.dataset.helpStyle = ''; document.head.append(link);
  }
}

const lessonFollowUps = Object.freeze({
  clock: 'alarm',
  camera: 'photos',
  contacts: 'contacts-search'
});

export async function mount(root, ctx) {
  stylesheet(); root.classList.add('help-area');
  let device = 'handy', lessonId = null, index = 0;
  let busy = true, alive = true, error = '', showSources = false, supportRequestVisible = false, stepFocusDirection = '', returnLessonId = '', practiceText = '', practiceScrollPart = 0, practiceTapCount = 0, completionFocusPending = false, notesBusy = false, planBusy = false;
  let releaseBack = () => {};
  const progress = helpProgress(ctx.store);
  const notes = helpNotes(ctx.store,lessons.map(item=>item.id));
  const plan = helpPlan(ctx.store,lessons.map(item=>item.id));
  const noteDrafts = new Map();
  const savedProgress = () => progressForDevice(progress.snapshot(), device, lessonForDevice);
  const savedStep = () => {const saved=savedProgress();return saved?.completed ? null : saved;};
  const unwatch = progress.watch(() => {
    if (!alive || busy) return;
    const restoreLessonHeading = Boolean(lessonId && document.activeElement?.matches?.('[data-help-heading]') && content.contains(document.activeElement));
    const restoreLessonSources = Boolean(lessonId && document.activeElement?.matches?.('[data-help-sources]') && content.contains(document.activeElement));
    const restoreSupportToggle = Boolean(lessonId && document.activeElement?.matches?.('[data-help-support-toggle]') && content.contains(document.activeElement));
    const restoreRepeat = Boolean(!lessonId && document.activeElement?.matches?.('[data-help-repeat]') && content.contains(document.activeElement));
    render();
    if (restoreLessonHeading) content.querySelector('[data-help-heading]')?.focus({preventScroll:true});
    else if (restoreLessonSources) content.querySelector('[data-help-sources]')?.focus({preventScroll:true});
    else if (restoreSupportToggle) content.querySelector('[data-help-support-toggle]')?.focus({preventScroll:true});
    else if (restoreRepeat) content.querySelector('[data-help-repeat]')?.focus({preventScroll:true});
    focusCompletedRepeat();
  });
  const title = el('h2', 'Handy & Tablet');
  const introduction = el('p', 'In Ruhe lernen, Schritt für Schritt. Wähle zuerst dein Gerät. Du kannst jederzeit wechseln.', 'intro');
  const toolbar = el('section', undefined, 'help-devicebar');
  toolbar.setAttribute('aria-label', 'Gerät auswählen');
  const deviceName = el('span', 'Dein Gerät:', 'help-device-label');
  const phone = button('▯ Handy', () => changeDevice('handy'));
  const tablet = button('▭ Tablet', () => changeDevice('tablet'));
  phone.dataset.helpDevice = 'handy'; tablet.dataset.helpDevice = 'tablet';
  const errorBox = el('p', '', 'notice help-error'); errorBox.setAttribute('role','status');
  const retry = button('Noch einmal laden', async () => {const restoreFocus=document.activeElement===retry;await progress.retry();if(alive){const focusStillOwned=restoreFocus&&(document.activeElement===retry||document.activeElement===document.body||!document.activeElement?.isConnected);render();if(focusStillOwned&&progress.status==='ready')focusView();}},true);
  const content = el('div', undefined, 'help-content');
  // These controls live outside replaced content, including during progress-watch renders.
  const search = el('section', undefined, 'help-search');
  const searchLabel = el('label', 'In den Anleitungen suchen'); searchLabel.htmlFor = 'help-topic-search';
  const searchInput = el('input'); searchInput.id = 'help-topic-search'; searchInput.type = 'search';
  searchInput.autocomplete = 'off'; searchInput.spellcheck = false;
  const searchHint = el('p', 'Gesucht wird die eingegebene Zeichenfolge im Titel und in den Schritten für dein gewähltes Gerät. Groß- und Kleinschreibung sowie mehrfache Leerzeichen sind egal.', 'muted');
  searchHint.id = 'help-topic-search-hint'; searchInput.setAttribute('aria-describedby', searchHint.id);
  const clearSearch = button('Suche leeren', () => {searchInput.value = ''; render(); searchInput.focus();}, true);
  const searchCount = el('p'); searchCount.dataset.helpSearchCount = ''; searchCount.setAttribute('role', 'status');
  const onSearch = () => render(); searchInput.addEventListener('input', onSearch);
  search.append(searchLabel, searchInput, clearSearch, searchHint, searchCount);
  toolbar.append(deviceName, phone, tablet);
  root.replaceChildren(title, introduction, errorBox, retry, toolbar, search, content);

  const tell = message => { if (alive && typeof ctx.announce === 'function') ctx.announce(message); };
  function controls() {
    for (const [node, value] of [[phone, 'handy'], [tablet, 'tablet']]) {
      node.disabled = busy || progress.busy; node.setAttribute('aria-pressed', String(device === value));
      node.classList.toggle('secondary', device !== value);
    }
    const retired = progress.record?.devices[device] && !savedProgress();
    const message = progress.error || plan.error || error || (retired ? 'Deine letzte Lektion ist nicht mehr verfügbar. Wähle ein anderes Thema. Der gespeicherte Fortschritt wurde nicht gelöscht.' : '');
    errorBox.textContent = message; errorBox.hidden = !message;
    retry.hidden = !progress.error; retry.disabled = busy || progress.busy;
    retry.textContent = progress.status === 'ready' ? 'Noch einmal speichern' : 'Noch einmal laden';
  }
  async function changeDevice(next) {
    if (busy || next === device) return;
    const control = next === 'handy' ? phone : tablet;
    const restoreFocus = document.activeElement === control;
    busy = true; controls();
    try {
      const saved = await selectDevice(ctx.store, next);
      if (!alive) return;
      device = saved; error = '';
      if(lessonId){
        const remembered = savedStep();
        if(remembered){lessonId=remembered.lessonId;index=remembered.index;}
        else if(progress.record?.devices[device]){lessonId=null;index=0;}
        else {const mapped=lessonForDevice(lessonId,device);index=Math.min(index,mapped.steps.length-1,mapped.frames.length-1);if(lessonSupportForDevice(mapped,device)?.mode!=='support-needed')saveStep();}
      }
      practiceText = ''; practiceScrollPart = 0; practiceTapCount = 0; supportRequestVisible = false;
      tell(device === 'handy' ? 'Handy ausgewählt und gespeichert.' : 'Tablet ausgewählt und gespeichert.');
    } catch (e) {
      ctx.reportError?.(e, 'help.device');
      if (alive) {error = 'Die Geräteauswahl konnte nicht gespeichert werden. Deine bisherige Auswahl bleibt bestehen. Bitte versuche es erneut.'; tell(error);}
    } finally {
      if (alive) {
        const focusStillOwned = restoreFocus && (document.activeElement === control || document.activeElement === document.body || !document.activeElement?.isConnected);
        busy = false; render();
        if (focusStillOwned) {control.focus({preventScroll:true});control.scrollIntoView({block:'center'});}
      }
    }
  }
  function focusView() {
    const heading = content.querySelector('[data-help-heading]');
    if (heading) heading.focus();
  }
  function focusCatalogueLesson(id) {
    const control = content.querySelector(`[data-help-lesson="${CSS.escape(id)}"]`);
    if (!control) { focusView(); return; }
    const group = control.closest('details');
    if (group) group.open = true;
    control.focus({preventScroll:true});
    control.scrollIntoView({block:'center'});
  }
  function saveStep() { void progress.remember(device,lessonId,index); }
  function focusCompletedRepeat(){if(!completionFocusPending)return;const repeat=content.querySelector('[data-help-repeat]');if(!repeat||repeat.disabled)return;completionFocusPending=false;requestAnimationFrame(()=>{const current=content.querySelector('[data-help-repeat]');if(!current||current.disabled)return;current.focus({preventScroll:true});current.scrollIntoView({block:'center'});});}
  function completeLesson() {const completedId=lessonId,completedIndex=index;returnLessonId='';completionFocusPending=true;void progress.complete(device,completedId,completedIndex);lessonId=null;supportRequestVisible=false;stepFocusDirection='';practiceText='';practiceScrollPart=0;practiceTapCount=0;render();focusCompletedRepeat();}
  function focusStepNavigation(direction) {
    let control=content.querySelector(`[data-help-step-direction="${direction>0?'next':'previous'}"]`);
    if (!control) {stepFocusDirection='';focusView();return;}
    if (control.disabled) {
      const fallback=content.querySelector(`[data-help-step-direction="${direction>0?'previous':'next'}"]:not(:disabled)`);
      if (!fallback) {if(!progress.busy){stepFocusDirection='';focusView();}return;}
      control=fallback;
    }
    control.focus({preventScroll:true});
    control.scrollIntoView({block:'nearest'});
  }
  function focusCurrentStepAction() {
    const action = content.querySelector('[data-help-step-action]:not(:disabled)');
    if (!action) { focusView(); return; }
    action.focus({preventScroll:true});
    action.scrollIntoView({block:'center'});
  }
  function openLesson(id) { if(busy || progress.busy || progress.status!=='ready' && progress.status!=='corrupt')return;returnLessonId=id;lessonId = id; index = 0; showSources = false; supportRequestVisible = false; stepFocusDirection=''; practiceText=''; practiceScrollPart=0; practiceTapCount=0; const support=lessonSupportForDevice(lessonForDevice(id,device),device);if(support?.mode!=='support-needed')saveStep();render(); focusView(); }
  async function changePlan(action,focusSelector,message){
    if(planBusy||plan.status!=='ready')return;
    planBusy=true;render();
    const success=await action();planBusy=false;if(success)tell(message);render();
    requestAnimationFrame(()=>{const control=content.querySelector(focusSelector);const group=control?.closest('details');if(group)group.open=true;control?.focus({preventScroll:true});control?.scrollIntoView({block:'center'});});
  }
  function continueLesson() {const saved=savedStep();if(!saved)return;returnLessonId=saved.lessonId;lessonId=saved.lessonId;index=saved.index;showSources=false;supportRequestVisible=false;stepFocusDirection='';practiceText='';practiceScrollPart=0;practiceTapCount=0;render();focusCurrentStepAction();}
  function moveStep(delta) {if(progress.busy)return;const lesson=lessonForDevice(lessonId,device);index=Math.max(0,Math.min(index+delta,lesson.steps.length-1,lesson.frames.length-1));stepFocusDirection=delta>0?'next':'previous';saveStep();render();focusStepNavigation(delta);}
  function returnToCatalogue() { returnLessonId=returnLessonId||lessonId;lessonId = null; supportRequestVisible = false; stepFocusDirection=''; practiceText=''; practiceScrollPart=0; practiceTapCount=0; render(); }
  function render() {
    if (!alive) return;
    releaseBack();
    releaseBack = ctx.setBack?.(lessonId ? () => {
      if (alive && root.isConnected) returnToCatalogue();
    } : null) || (() => {});
    search.hidden = Boolean(lessonId); clearSearch.disabled = !searchInput.value;
    controls(); content.replaceChildren();
    if (!lessonId) renderCatalogue(); else renderLesson();
    if(progress.busy)for(const node of content.querySelectorAll('[data-help-lesson],.help-step-navigation button'))node.disabled=true;
    if(stepFocusDirection)focusStepNavigation(stepFocusDirection==='next'?1:-1);
    if(!lessonId&&returnLessonId&&!progress.busy){const origin=returnLessonId;returnLessonId='';const active=document.activeElement;if(active===document.body||active?.id==='back'||content.contains(active))focusCatalogueLesson(origin);}
  }
  function renderCatalogue() {
    const h = el('h3', 'Was möchtest du lernen?'); h.tabIndex = -1; h.dataset.helpHeading = '';
    const saved=savedProgress(),remembered=saved?.completed ? null : saved;
    const completedIds=completedLessonIdsForDevice(progress.snapshot(),device,lessonForDevice),completedSet=new Set(completedIds);
    const noted=notes.visible(device),notedSet=new Set(noted.map(row=>row.lessonId));
    const planned=plan.visible(device),plannedSet=new Set(planned);
    if(saved?.completed){
      const lesson=lessonForDevice(saved.lessonId,device);
      const completed=el('p',`Abgeschlossen: ${lesson.title}`,'notice help-completed');completed.dataset.helpCompleted='';
      const repeat=button(`Lektion wiederholen: ${lesson.title}`,()=>openLesson(saved.lessonId),true);repeat.dataset.helpRepeat='';repeat.disabled=progress.busy;
      content.append(completed,repeat);
      const followUpId=lessonFollowUps[saved.lessonId];
      if(followUpId){
        const followUp=lessonForDevice(followUpId,device);
        const next=button(`Weiter: ${followUp.title}`,()=>openLesson(followUpId));next.dataset.helpNextLesson=followUpId;next.disabled=progress.busy;
        content.append(next);
      }
      content.append(el('p','Du kannst unten auch ein anderes Thema wählen.','muted'));
    } else if(remembered){
      const lesson=lessonForDevice(remembered.lessonId,device);
      const resume=button(`Letzte Lektion fortsetzen: ${lesson.title} – Schritt ${remembered.index+1}`,continueLesson);resume.dataset.helpContinue='';resume.disabled=progress.busy;
      content.append(resume,el('p','Oder wähle unten ein anderes Thema.','muted'));
    }
    if(completedIds.length){
      const doneCount=el('p',completedIds.length===1?'1 Anleitung erledigt':`${completedIds.length} Anleitungen erledigt`,'notice help-completed-count');
      doneCount.dataset.helpCompletedCount='';
      const doneList=el('section',undefined,'card help-done-list');doneList.dataset.helpCompletedList='';doneList.append(el('h4','Meine erledigten Anleitungen'));
      const list=el('ul');for(const id of completedIds){const item=el('li',`✓ ${lessonForDevice(id,device).title}`);item.dataset.helpCompletedListId=id;list.append(item);}doneList.append(list);
      content.append(doneCount,doneList);
    }
    if(noted.length){
      const notedList=el('section',undefined,'card help-noted-list');notedList.dataset.helpNotedList='';notedList.append(el('h4','Meine Anleitungen mit Notiz'));
      for(const row of noted){const lesson=lessonForDevice(row.lessonId,device),open=button(`Notiz öffnen: ${lesson.title}`,()=>openLesson(row.lessonId),true);open.dataset.helpNotedLesson=row.lessonId;notedList.append(open);}
      content.append(notedList);
    }
    if(planned.length){
      const planList=el('section',undefined,'card help-plan-list');planList.dataset.helpPlanList='';planList.append(el('h4','Meine nächsten Anleitungen'),el('p','Diese Reihenfolge ist nur auf diesem Gerät gespeichert. Erledigte Anleitungen bleiben vorgemerkt, bis du sie ausdrücklich entfernst.','muted'));
      planned.forEach((id,position)=>{const lesson=lessonForDevice(id,device),row=el('article',undefined,'help-plan-row');row.dataset.helpPlanRow=id;row.append(el('p',`${position+1}. ${lesson.title}`));const actions=el('div',undefined,'row');
        const open=button(`Aus Lernliste öffnen: ${lesson.title}`,()=>openLesson(id));open.dataset.helpPlanOpen=id;
        const up=button(`Nach oben: ${lesson.title}`,()=>changePlan(()=>plan.move(device,id,-1),`[data-help-plan-open="${CSS.escape(id)}"]`,'Reihenfolge gespeichert.'),true);up.dataset.helpPlanUp=id;up.disabled=planBusy||position===0;
        const down=button(`Nach unten: ${lesson.title}`,()=>changePlan(()=>plan.move(device,id,1),`[data-help-plan-open="${CSS.escape(id)}"]`,'Reihenfolge gespeichert.'),true);down.dataset.helpPlanDown=id;down.disabled=planBusy||position===planned.length-1;
        const remove=button(`Aus Lernliste entfernen: ${lesson.title}`,()=>changePlan(()=>plan.remove(device,id),`[data-help-plan-toggle="${CSS.escape(id)}"]`,'Aus der Lernliste entfernt.'),true);remove.dataset.helpPlanRemove=id;remove.disabled=planBusy;
        actions.append(open,up,down,remove);row.append(actions);planList.append(row);
      });content.append(planList);
    }
    content.append(h, el('p', `Bild für Bild für ${device === 'handy' ? 'dein iPhone' : 'dein iPad'}. Wähle ein Thema:`, 'muted'));
    const common = ['wa-read','wa-write','wa-photo','wa-listen','wa-record','wa-call','wa-video','contacts','camera','photos','wifi','volume'];
    function cards(items) {
      const grid = el('div', undefined, 'grid help-catalogue');
      for (const item of items) {
        const card = el('article', undefined, 'help-topic card stack');
        const start = button(item.title, () => openLesson(item.id)); start.dataset.helpLesson = item.id;
        if (item.id === 'codes') {
          start.textContent = '';
          const prefix = el('span', 'Bestätigungs', 'help-title-prefix');
          start.append(prefix, 'codes geheim halten');
          start.setAttribute('aria-label', item.title);
        }
        start.disabled=busy||progress.busy||!['ready','corrupt'].includes(progress.status);
        card.append(start);
        if(completedSet.has(item.id)){
          const done=el('p','✓ Erledigt','help-topic-completed');done.dataset.helpCompleted=item.id;card.append(done);
        }
        if(notedSet.has(item.id))card.append(el('p','📝 Eigene Notiz vorhanden.','help-topic-noted'));
        const plannedHere=plannedSet.has(item.id);
        const toggle=button(plannedHere?`Aus Lernliste entfernen: ${item.title}`:`Für später merken: ${item.title}`,()=>changePlan(()=>plannedHere?plan.remove(device,item.id):plan.add(device,item.id),`[data-help-plan-toggle="${CSS.escape(item.id)}"]`,plannedHere?'Aus der Lernliste entfernt.':'Für später vorgemerkt.'),true);
        toggle.dataset.helpPlanToggle=item.id;toggle.disabled=planBusy||plan.status!=='ready';card.append(toggle);

        grid.append(card);
      }
      return grid;
    }
    const topics = searchHelpTopics(searchInput.value, device);
    searchCount.textContent = `${topics.length} von ${lessons.length} Anleitungen für ${device === 'handy' ? 'dein iPhone' : 'dein iPad'}.`;
    if (searchText(searchInput.value)) {
      if (topics.length) content.append(cards(topics));
      else {
        const empty = el('p', 'Keine Anleitung gefunden. Versuche ein kürzeres Wort oder tippe auf „Suche leeren“, um wieder alle Themen zu sehen.', 'notice');
        empty.dataset.helpEmpty = ''; content.append(empty);
        if (document.activeElement === searchInput) requestAnimationFrame(()=>{if(empty.isConnected&&document.activeElement===searchInput)empty.scrollIntoView({block:'center'});});
      }
    } else {
      content.append(cards(common.map(id => topics.find(item => item.id === id))));
      const more = el('details', undefined, 'help-more');
      more.append(el('summary', 'Weitere Themen – alle Anleitungen'));
      more.append(cards(topics.filter(item => !common.includes(item.id))));
      content.append(more);
    }
    content.append(el('p','Alle Bilder sind selbst gezeichnete Beispiele, keine Bildschirmaufnahmen. Die Übungen senden nichts und öffnen keine fremden Apps.','muted'));
  }
  function renderLesson() {
    const lesson = lessonForDevice(lessonId, device);
    if (!ctx.setBack) {
      const top = el('div',undefined,'row');
      top.append(button('← Alle Lektionen', returnToCatalogue, true));
      content.append(top);
    }
    const h = el('h3',lesson.title); h.tabIndex = -1; h.dataset.helpHeading = ''; content.append(h);
    const support=lessonSupportForDevice(lesson,device);
    if(support?.mode==='support-needed'){
      renderSupportNeeded();
      renderPersonalNote(lesson);
      renderSourceNotes(lesson,support);
      return;
    }
    content.append(el('p', 'Das lernst du: ' + lesson.goal, 'help-goal'));
    const progress = el('p',`${device === 'handy' ? 'iPhone' : 'iPad'} · Schritt ${index + 1} von ${lesson.steps.length}`,'badge'); progress.setAttribute('aria-live','polite'); content.append(progress);
    const frame = el('figure', undefined, 'help-frame');
    const img = el('img'); img.src = lesson.frames[index].image; img.alt = lesson.frames[index].alt;
    img.width = lesson.frames[index].width || (device === 'handy' ? 440 : 660); img.height = 560; img.decoding = 'async';
    const stepText = el('p',lesson.steps[index],'help-step-text'); stepText.dataset.helpStep = '';
    const caption = el('figcaption','Selbst gezeichnetes Beispiel – keine Bildschirmaufnahme. Orange markiert die beschriebene Stelle. Suche das gezeigte Zeichen oder Wort; die Position kann abweichen.','muted');
    frame.append(img,caption);
    const layout = el('div',undefined,'help-lesson-layout'); layout.append(frame,stepText); content.append(layout);
    const nav = el('div',undefined,'row help-step-navigation');
    const prev = button('← Vorheriger Schritt',() => moveStep(-1),true); prev.dataset.helpStepDirection='previous'; prev.disabled = index === 0; nav.append(prev);
    if (index < lesson.steps.length-1) {const next=button('Nächster Schritt →',() => moveStep(1));next.dataset.helpStepDirection='next';next.dataset.helpStepAction='';nav.append(next);}
    else {const finish=button(ctx.setBack && lessonId === 'back' ? '✓ Alle Lektionen' : '✓ Zur Themenliste',completeLesson);finish.dataset.helpStepAction='';nav.append(finish);}
    content.append(nav);
    if (lesson.note && index === 0) content.append(el('p',lesson.note,'muted'));
    if (lesson.exercise) renderExercise(lesson.exercise);
    renderPersonalNote(lesson);
    renderSourceNotes(lesson);
  }
  function renderPersonalNote(lesson){
    const key=`${device}:${lesson.id}`;
    if(!noteDrafts.has(key))noteDrafts.set(key,notes.forLesson(device,lesson.id));
    const panel=el('section',undefined,'card stack help-personal-note');panel.dataset.helpPersonalNote='';panel.append(el('h4','Meine Notiz'));
    const label=el('label','Eigene Notiz zu dieser Anleitung');const textarea=el('textarea');textarea.id=`help-note-${device}-${lesson.id}`;label.htmlFor=textarea.id;textarea.maxLength=4000;textarea.rows=5;textarea.value=noteDrafts.get(key);textarea.addEventListener('input',()=>noteDrafts.set(key,textarea.value));
    const status=el('p',notes.error||'Nur auf diesem Gerät gespeichert. Deine Eingabe wird nicht automatisch umgeschrieben.',notes.error?'notice':'muted');status.setAttribute('role','status');
    const actions=el('div',undefined,'row');let save,remove;
    save=button('Notiz speichern',async()=>{if(notesBusy)return;notesBusy=true;save.disabled=true;remove.disabled=true;const success=await notes.save(device,lesson.id,noteDrafts.get(key));notesBusy=false;if(success)tell('Notiz gespeichert.');render();const replacement=content.querySelector('[data-help-note-save]');replacement?.focus({preventScroll:true});replacement?.scrollIntoView({block:'center'});});save.dataset.helpNoteSave='';
    remove=button('Notiz löschen',async()=>{if(notesBusy)return;notesBusy=true;save.disabled=true;remove.disabled=true;const success=await notes.remove(device,lesson.id);if(success)noteDrafts.set(key,'');notesBusy=false;if(success)tell('Notiz gelöscht.');render();const replacement=content.querySelector('[data-help-note-save]');replacement?.focus({preventScroll:true});replacement?.scrollIntoView({block:'center'});},true);remove.dataset.helpNoteRemove='';
    const unavailable=notes.status!=='ready'||notesBusy;save.disabled=unavailable;remove.disabled=unavailable||!notes.forLesson(device,lesson.id);actions.append(save,remove);panel.append(label,textarea,actions,status);content.append(panel);
  }
  function renderSupportNeeded(){
    const box=el('section',undefined,'card stack notice');box.dataset.helpSupportNeeded='';
    box.append(el('h4','Erst persönlich zeigen lassen'),el('p',`Der genaue Aufnahme- und Vorschauweg ist hier für dein ${device==='handy'?'iPhone':'iPad'} nicht bestätigt. Beginne noch keine Aufnahme. Lass dir zuerst zeigen, wie du sie vor dem Senden anhörst und verwirfst.`),el('p','Tippe nicht versuchsweise auf Aufnahme oder Senden. Diese Hilfe öffnet WhatsApp nicht und nimmt nichts auf.'));
    const request=el('p','Bitte zeig mir in WhatsApp, wie ich eine Sprachnachricht aufnehme, vorher anhöre und wieder lösche, ohne sie zu verschicken.','notice');request.dataset.helpSupportRequest='';request.id='help-recording-support-request';request.hidden=!supportRequestVisible;
    const ask=button(supportRequestVisible?'Bitte um Hilfe ausblenden':'Bitte um Hilfe anzeigen',event=>{const keyboardTriggered=event?.detail===0&&document.activeElement===ask;supportRequestVisible=!supportRequestVisible;request.hidden=!supportRequestVisible;ask.textContent=supportRequestVisible?'Bitte um Hilfe ausblenden':'Bitte um Hilfe anzeigen';ask.setAttribute('aria-expanded',String(supportRequestVisible));if(supportRequestVisible&&keyboardTriggered)request.scrollIntoView({block:'nearest'});});ask.dataset.helpSupportToggle='';ask.setAttribute('aria-expanded',String(supportRequestVisible));ask.setAttribute('aria-controls',request.id);
    box.append(ask,request,button('Nachricht schreiben lernen',()=>openLesson('wa-write'),true));
    content.append(box);
  }
  function renderSourceNotes(lesson,support=null){
    const sourceButton=button(showSources ? '− Quellen schließen' : '+ Quellen und Versionshinweise',() => {
      stepFocusDirection='';
      showSources=!showSources;
      render();
      const replacement=content.querySelector('[data-help-sources]');
      replacement?.focus({preventScroll:true});
      replacement?.scrollIntoView({block:'nearest'});
    },true);
    sourceButton.dataset.helpSources='';
    sourceButton.setAttribute('aria-expanded',String(showSources)); content.append(sourceButton);
    if (showSources) {
      const refs=el('section',undefined,'card help-references');
      refs.append(el('h4','Quellen und Grenzen'),el('p',`Ergänzungsprüfung: ${reviewedAt}. Ältere Quellen bleiben erhalten. Die Hinweise bei jeder Quelle beschreiben den tatsächlich geprüften Teil. Keine Prüfung auf einem echten iPhone oder iPad; keine Zusage einer identischen Menüanordnung.`));
      if(support){
        refs.append(el('p','Die vorhandenen Kurzbelege betreffen die Aufnahme auf dem iPhone und die Vorschau im Web. Sie bestätigen nicht den Ablauf in deiner installierten App-Version.'));
        const list=el('ol');
        for(const step of support.steps){const item=el('li');item.dataset.helpEvidenceStep=String(step.step);item.dataset.helpActionVerified=String(step.nativeVerified);item.append(el('strong',step.label),el('p',recordingEvidenceLabel(step.status,device)));list.append(item);}
        refs.append(list);
      }
      for(const id of lesson.sources) {
        const source=sources[id]; if(!source)continue;
        const p=el('p'); const a=el('a',source.title);a.href=source.url;
        p.append(a,el('span',' – '+source.scope));refs.append(p);
      }
      refs.append(el('p','Ein Quellenlink verlässt diese Hilfe und öffnet die offizielle Internetseite. Zum Wiederkommen nutze die Zurück-Taste deines Browsers.'));
      content.append(refs);
    }
  }
  function renderExercise(kind) {
    const panel = el('section',undefined,'card stack help-practice'); panel.dataset.helpPractice = kind;
    panel.append(el('h4','Sicher hier üben'),el('p','Nur eine Übung: nichts wird verschickt. Keine echten Passwörter, Codes oder privaten Nachrichten eingeben.'));
    const tapFeedback=practiceTapCount===1 ? 'Gut gemacht! Du hast einmal getippt.' : practiceTapCount>1 ? `Gut gemacht! ${practiceTapCount} einzelne Tipps. Es wird nichts bestellt oder verschickt.` : '';
    const feedback=el('p',kind === 'type' && practiceText ? 'Dein Text steht nur in diesem Übungsfeld.' : kind === 'tap' && tapFeedback ? tapFeedback : 'Du kannst dir Zeit lassen.','help-feedback');feedback.setAttribute('role','status');
    if(kind === 'tap') {
      let tapControl;
      tapControl=button('◎ Hier tippen',event => {practiceTapCount++;feedback.textContent=practiceTapCount===1 ? 'Gut gemacht! Du hast einmal getippt.' : `Gut gemacht! ${practiceTapCount} einzelne Tipps. Es wird nichts bestellt oder verschickt.`;feedback.scrollIntoView({block:event?.detail===0&&document.activeElement===tapControl?'center':'nearest'});});
      panel.append(tapControl);
    } else if(kind === 'type') {
      const label=el('label','Dein Übungswort'); label.htmlFor='help-practice-word';
      const input=el('input');input.id='help-practice-word';input.type='text';input.maxLength=80;input.autocomplete='off';input.spellcheck=false;input.value=practiceText;
      input.addEventListener('input',() => {practiceText=input.value;feedback.textContent=input.value ? 'Dein Text steht nur in diesem Übungsfeld.' : 'Das Übungsfeld ist leer.';});
      const continueTyping=()=>{input.focus({preventScroll:true});input.setSelectionRange(input.value.length,input.value.length);input.scrollIntoView({block:'nearest'});};
      panel.append(label,input);
      const keys=el('div',undefined,'row help-keys');
      for(const char of ['H','A','L','O']) keys.append(button(char,() => {if(input.value.length<80)input.value+=char;practiceText=input.value;feedback.textContent='Geschrieben: '+input.value;continueTyping();},true));
      keys.append(button('Leerzeichen',()=>{if(input.value.length<80)input.value+=' ';practiceText=input.value;feedback.textContent='Ein Abstand wurde ergänzt.';continueTyping();},true));
      panel.append(keys,button('⌫ Letzten Buchstaben löschen',()=>{input.value=Array.from(input.value).slice(0,-1).join('');practiceText=input.value;feedback.textContent=input.value ? 'Übrig: '+input.value : 'Das Übungsfeld ist leer.';continueTyping();},true),button('× Übung leeren',()=>{input.value='';practiceText='';feedback.textContent='Das Übungsfeld ist leer. Nichts wurde gespeichert.';continueTyping();},true));
    } else if(kind === 'scroll') {
      const fragments=['Erster Abschnitt: Hier beginnt der Übungstext.','Zweiter Abschnitt: Beim Scrollen wandert der Text.','Dritter Abschnitt: Du darfst jederzeit aufhören.','Vierter Abschnitt: Du bist am Ende der Übung angekommen.'];
      let part=Math.max(0,Math.min(practiceScrollPart,fragments.length-1));
      const box=el('div',undefined,'help-scroll-box');box.tabIndex=0;box.setAttribute('role','region');box.setAttribute('aria-label','Textfläche zum gefahrlosen Scrollen');
      for(const text of fragments)box.append(el('p',text));
      const read=el('p',fragments[0]);
      const nav=el('div',undefined,'row');
      let previous,next;
      const move=(delta,source,target,event)=>{const keyboardTriggered=event?.detail===0&&document.activeElement===source;part+=delta;update();if(keyboardTriggered&&source.disabled){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}};
      previous=button('← Voriger Abschnitt',event=>move(-1,previous,next,event),true);
      next=button('Nächster Abschnitt →',event=>move(1,next,previous,event));
      function update(){practiceScrollPart=part;previous.disabled=part===0;next.disabled=part===fragments.length-1;read.textContent=fragments[part];feedback.textContent=`Abschnitt ${part+1} von ${fragments.length}. Ganz ohne Wischen gelesen.`;}
      update();nav.append(previous,next);panel.append(box,el('p','Ohne Fingerbewegung geht es mit diesen Knöpfen:'),read,nav);
    } else if(kind === 'safety') {
      panel.append(el('p','Erfundenes Beispiel: „Hallo Mama, mein Handy ist kaputt. Bitte überweise sofort Geld an meine neue Nummer.“ Was ist sicher?','notice'));
      let safeAnswer;
      safeAnswer=button('✓ Über die alte bekannte Nummer nachfragen',event=>{feedback.textContent='Richtig: unabhängig über die bekannte Nummer prüfen. Nichts überweisen und keine Codes weitergeben.';if(event?.detail===0&&document.activeElement===safeAnswer)feedback.scrollIntoView({block:'center'});});
      panel.append(safeAnswer);
      let unsafeAnswer;
      unsafeAnswer=button('Sofort überweisen',event=>{feedback.textContent='Lieber nicht. Dringlichkeit und eine neue Nummer sind Warnzeichen. Frage über die bekannte alte Nummer nach. Hier wurde nichts überwiesen.';if(event?.detail===0&&document.activeElement===unsafeAnswer)feedback.scrollIntoView({block:'center'});},true);
      panel.append(unsafeAnswer);
    }
    panel.append(feedback); content.append(panel);
  }
  controls(); content.append(el('p','Deine Geräteauswahl wird geladen …'));
  try {device = await selectDevice(ctx.store);} catch (e) {ctx.reportError?.(e, 'help.device'); error = 'Deine gespeicherte Geräteauswahl ist gerade nicht erreichbar. Wir zeigen vorläufig Handy. Du kannst die Auswahl erneut versuchen.';}
  await Promise.all([progress.load(),notes.load(),plan.load()]);
  if (alive) {busy=false;render();}
  return () => {alive=false;searchInput.removeEventListener('input',onSearch);unwatch();releaseBack();root.replaceChildren();};
}
