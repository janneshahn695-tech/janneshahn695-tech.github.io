import {words, wordsInfo, grammarLessons} from '../data/words-data.js';
import {el,button,field,css,loadList,toggleStored,idList} from './words-ui.js';
import {mountOnline,onlineWordLookupAvailable} from './words-online.js';
import {mountThesaurus} from './words-thesaurus.js';
import {mountLicensedDictionary} from './words-dictionary.js';
import {wordsLessonProgress,wordsLessonProgressForRows} from './words-lesson-progress.mjs';
import {mountPersonalWords} from './words-personal.mjs';
export {words,wordsInfo,grammarLessons};
const normalize = text => String(text??'').normalize('NFKC').trim().toLocaleLowerCase('de');
export function editDistance(left,right) {
  const a=[...left],b=[...right];
  const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=0;i<=a.length;i++)d[i][0]=i;
  for(let j=0;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++) {
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
  }
  return d[a.length][b.length];
}
function declaredPlural(word) {
  return typeof word.plural==='string'&&/^[A-Za-zÄÖÜäöüßẞ][A-Za-zÄÖÜäöüßẞ\p{M}]*(?:-[A-Za-zÄÖÜäöüßẞ][A-Za-zÄÖÜäöüßẞ\p{M}]*)*$/u.test(word.plural)?normalize(word.plural):null;
}
export function searchWords(query) {
  const needle=normalize(query);
  if(needle.length>100)return {matches:[],suggestions:[]};
  if(!needle)return {matches:words.slice(0,12),suggestions:[]};
  const exact=words.filter(w=>normalize(w.word)===needle);
  const seen=new Set(exact.map(w=>w.id));
  const forms=words.filter(w=>declaredPlural(w)===needle&&!seen.has(w.id)&&(seen.add(w.id),true));
  const matches=exact.length||forms.length?[...exact,...forms]:words.filter(w=>normalize(w.word).includes(needle));
  const suggestions=matches.length||needle.length<3?[]:words.map(w=>({w,d:editDistance(needle,normalize(w.word))}))
    .filter(item=>item.d<=(needle.length<5?1:2)).sort((a,b)=>a.d-b.d||a.w.word.localeCompare(b.w.word,'de')).slice(0,4).map(item=>item.w);
  return {matches,suggestions};
}
export async function mount(root,ctx) {
  css('words'); root.classList.add('words-module');
  let active=true, favourites=[],recent=[],view='search',sequence=0;
  const allowed=new Set(words.map(w=>w.id));
  const status=el('p','', 'notice'); status.setAttribute('role','status');
  function say(message) { if(!active)return; status.textContent=message; ctx.announce?.(message); }
  root.append(el('h2','Wörter & Rechtschreibung'),el('p',`${words.length} Wörter und ${grammarLessons.length} Sprachhilfen. Kleiner eigener Offline-Kern, kein vollständiges Wörterbuch.`),status);
  const query=el('input'); query.type='search'; query.maxLength=100; query.autocomplete='off'; query.placeholder='Zum Beispiel Apotheke';
  const form=el('form',null,'stack'); form.append(field('Welches Wort suchst du?',query));
  const submit=el('button','⌕ Wort suchen','button'); submit.type='submit'; form.append(submit);
  const controls=el('div',null,'row');const searchReturn=button('↺ Suche zeigen',()=>renderSearch(),true);const savedViewTriggers={};
  const results=el('div',null,'stack'); const detail=el('section',null,'stack'); detail.setAttribute('aria-label','Erklärung zum Wort');
  const onlineRoot=el('div',null,'stack');
  let releaseBack=()=>{},wordOpen=false,wordReturnId=null,licensedDetailOpen=false;
  const licensedRoot=el('section'); const licensedDictionary=mountLicensedDictionary(licensedRoot,{onDetailChange(open){licensedDetailOpen=open;updateBack();}});
  const thesaurusRoot=el('section'); const thesaurus=mountThesaurus(thesaurusRoot,root);
  query.addEventListener('input',()=>{
    licensedDictionary.clear();
    if(!query.value&&view==='search'){
      if(/^\d+ Treffer im eigenen Kernlexikon\.$/.test(status.textContent))say('');
      renderSearch();
    }else thesaurus.clear();
  });
  function updateBack(){releaseBack();releaseBack=ctx.setBack?.(licensedDetailOpen?()=>{if(active)licensedDictionary.closeDetail({restoreFocus:true});}:wordOpen?()=>{if(!active)return;const returnId=wordReturnId;sequence++;wordOpen=false;wordReturnId=null;detail.replaceChildren();thesaurus.clear();updateBack();const target=[...results.querySelectorAll('button[data-word-id]')].find(control=>control.dataset.wordId===returnId);(target||query).focus();}:view!=='search'?()=>{if(active){const target=savedViewTriggers[view];renderSearch();target?.focus();}}:null)||(()=>{});}
  function renderList(items,title,searchQuery='',emptyText='') {
    results.replaceChildren(el('h3',title));
    if(!items.length&&emptyText)results.append(el('p',emptyText));
    const list=el('div',null,'grid');
    for(const word of items) {
      const item=el('div',null,'stack');
      const open=button(`${word.word} – Bedeutung öffnen`,()=>openWord(word));open.dataset.wordId=word.id;item.append(open);
      if(normalize(searchQuery)&&normalize(searchQuery)!==normalize(word.word)&&declaredPlural(word)===normalize(searchQuery))item.append(el('p',`Gespeicherter Plural „${word.plural}“ → Grundwort „${word.word}“.`));
      list.append(item);
    }
    results.append(list);
  }
  function renderSearch() {
    thesaurus.clear();
    sequence++;wordOpen=false;detail.replaceChildren();view='search';searchReturn.hidden=true;updateBack(); const result=searchWords(query.value);
    renderList(result.matches,query.value.trim()?`${result.matches.length} Treffer im eigenen Kernlexikon`:'Wörter zum Ausprobieren',query.value);
    if(!result.matches.length) {
      const emptyFeedback=el('p','Dieses Wort ist nicht im Kernlexikon enthalten. Das bedeutet nicht, dass es falsch geschrieben ist.');emptyFeedback.dataset.wordsEmptyFeedback='';results.append(emptyFeedback);
      if(onlineWordLookupAvailable===true)results.append(button('Wort zur Online-Suche übernehmen',()=>{onlineDisclosure.open=true;const target=onlineRoot.querySelector('input');if(target){target.value=query.value.trim();target.focus();}},true));
      if(result.suggestions.length) {
        results.append(el('h3','Meintest du …?'));
        for(const word of result.suggestions){const suggestion=button(word.word,()=>{query.value=word.word;renderSearch();openWord(word);},true);suggestion.dataset.wordId=word.id;results.append(suggestion);}
      }
    }
  }
  function savedView(kind,keepDetail=false) { if(!keepDetail){thesaurus.clear(); sequence++;wordOpen=false;detail.replaceChildren();}view=kind;searchReturn.hidden=false;updateBack(); const ids=kind==='favourites'?favourites:recent; renderList(ids.map(id=>words.find(w=>w.id===id)).filter(Boolean),kind==='favourites'?'Deine Lieblingswörter':'Zuletzt nachgeschlagen','', 'Hier sind noch keine Wörter gespeichert.'); }
  function refreshSaved() { if(view==='favourites'||view==='recent'){const activeControl=document.activeElement,activeId=activeControl?.dataset?.wordId,restore=results.contains(activeControl);savedView(view,true);if(restore){const replacement=activeId?[...results.querySelectorAll('button[data-word-id]')].find(control=>control.dataset.wordId===activeId):null;const target=replacement||results.querySelector('h3');if(target){if(target.tagName==='H3')target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}}} }
  async function remember(id) {
    try {
      await ctx.store.update('words.recent',old=>[id,...idList(old,allowed).filter(item=>item!==id)].slice(0,20),[]);
      recent=idList(await ctx.store.get('words.recent',[]),allowed);
      if(active)refreshSaved();
    } catch {say('Das Wort ist geöffnet. Die Liste der letzten Wörter konnte aber nicht gespeichert werden.');}
  }
  async function openWord(word) {
    if(!active)return;
    const token=++sequence;
    wordReturnId=word.id;
    void thesaurus.search(word.word);
    wordOpen=true;updateBack();
    detail.replaceChildren(el('h3',word.word),el('p',word.definition));
    detail.append(el('h4','Beispiele')); for(const example of word.examples)detail.append(el('p',example));
    if(word.confusions.length){detail.append(el('h4','Gut zu wissen'));for(const note of word.confusions)detail.append(el('p',note));}
    const grammar=el('details',null,'word-grammar');grammar.append(el('summary','Mehr zum Wort'));
    for(const [label,value] of [
      ['Wortart',word.wordClass],['Artikel',word.article],
      ['Plural',word.article?(word.plural??'Kein üblicher Plural in dieser Bedeutung'):null],
      ['Worttrennung',word.hyphenation],['Ähnliche Wörter (je nach Zusammenhang)',word.synonyms.join(', ')||null]
    ]) {if(value===null||value===undefined||value==='')continue;const p=el('p');p.append(el('strong',`${label}: `),document.createTextNode(value));grammar.append(p);}
    detail.append(grammar);
    const favourite=button('',async()=>{
      const restoreFocus=document.activeElement===favourite;
      favourite.disabled=true;
      try {
        favourites=await toggleStored(ctx.store,'words.favourites',word.id,allowed,!favourites.includes(word.id));
        if(active){if(token===sequence)favourite.textContent=favourites.includes(word.id)?'★ Aus Lieblingswörtern entfernen':'☆ Als Lieblingswort merken';refreshSaved();}
        say('Lieblingswörter gespeichert.');
      }catch{say('Nicht gespeichert. Bitte versuche es noch einmal.');}finally{favourite.disabled=false;if(restoreFocus&&(document.activeElement===document.body||document.activeElement===favourite)){favourite.focus({preventScroll:true});favourite.scrollIntoView({block:'nearest'});}}
    },true);
    favourite.textContent=favourites.includes(word.id)?'★ Aus Lieblingswörtern entfernen':'☆ Als Lieblingswort merken';
    detail.append(favourite,el('p',wordsInfo.quality,'muted'));
    detail.tabIndex=-1;
    const stickyNav=document.querySelector('.site-header>nav');
    detail.style.scrollMarginTop=`${Math.ceil(stickyNav?.getBoundingClientRect().height||0)+12}px`;
    detail.focus({preventScroll:true});
    detail.scrollIntoView({block:'start'});
    await remember(word.id);
  }
  let keyboardSubmit=false;
  submit.addEventListener('click',event=>{keyboardSubmit=event.detail===0;});
  form.addEventListener('submit',event=>{
    event.preventDefault(); const revealFeedback=keyboardSubmit&&document.activeElement===submit;keyboardSubmit=false;renderSearch();void licensedDictionary.search(query.value);
    const found=searchWords(query.value).matches;
    if(found.length===1)openWord(found[0]);
    else {say(`${found.length} Treffer im eigenen Kernlexikon.`);void thesaurus.search(query.value);if(revealFeedback){const feedback=!found.length?results.querySelector('[data-words-empty-feedback]'):results.querySelector('h3');feedback?.scrollIntoView({block:'center'});}}
  });
  savedViewTriggers.favourites=button('☆ Lieblingswörter',()=>savedView('favourites'),true);
  savedViewTriggers.recent=button('◷ Letzte Wörter',()=>savedView('recent'),true);
  controls.append(savedViewTriggers.favourites,savedViewTriggers.recent);if(!ctx.setBack)controls.append(searchReturn);
  const onlineDisclosure=el('details');onlineDisclosure.append(el('summary','Ein Wort im Internet nachschlagen'),onlineRoot);
  root.append(form,controls,results,detail,licensedRoot,thesaurusRoot);
  const personalRoot=el('section');root.append(personalRoot,onlineDisclosure);
  const personalCleanup=await mountPersonalWords(personalRoot,ctx);
  const lessons=el('details',null,'stack'); lessons.append(el('summary','Hilfe beim richtigen Schreiben'));
  const lessonView=el('div',null,'card stack');
  const lessonNotice=el('p','', 'notice');lessonNotice.setAttribute('role','status');
  const lessonProgress=wordsLessonProgress(ctx.store,grammarLessons);await lessonProgress.load();
  const resumeHolder=el('div',null,'stack');
  function refreshLessonNotice(){lessonNotice.textContent=lessonProgress.error||'';}
  function refreshResume(){
    resumeHolder.replaceChildren();
    const saved=wordsLessonProgressForRows(lessonProgress.snapshot(),grammarLessons);
    if(saved)resumeHolder.append(button(`Sprachhilfe fortsetzen: ${saved.lesson.title} – ${saved.answerShown?'Lösung angezeigt':'Lösung noch nicht angezeigt'}`,()=>openLesson(saved.lesson,{answerShown:saved.answerShown,persist:false}),true));
  }
  async function persistLesson(lesson,answerShown){await lessonProgress.remember(lesson.id,answerShown);refreshLessonNotice();refreshResume();}
  function openLesson(lesson,{answerShown=false,persist=true}={}){
    lessonView.replaceChildren(el('h4',lesson.title),el('p',lesson.rule));
    for(const example of lesson.examples)lessonView.append(el('p',example));
    lessonView.append(el('p',`Zum Üben: ${lesson.exercise}`));
    const answer=el('p'); answer.hidden=!answerShown; answer.tabIndex=-1;if(answerShown)answer.textContent=`${lesson.answer} – ${lesson.explanation}`;
    const reveal=button('✓ Lösung zeigen',async()=>{answer.hidden=false;answer.textContent=`${lesson.answer} – ${lesson.explanation}`;reveal.disabled=true;await persistLesson(lesson,true);answer.focus({preventScroll:true});answer.scrollIntoView({block:'nearest'});},true);reveal.disabled=answerShown;
    const complete=button('✓ Sprachhilfe abschließen',async()=>{await lessonProgress.clear(lesson.id);refreshLessonNotice();refreshResume();if(lessonProgress.error){complete.focus({preventScroll:true});return;}lessonView.replaceChildren();lessons.open=true;const trigger=[...lessons.querySelectorAll('button[data-lesson-id]')].find(control=>control.dataset.lessonId===lesson.id);trigger?.focus({preventScroll:true});},true);
    lessonView.append(reveal,answer,complete);lessonView.tabIndex=-1;
    const trigger=[...lessons.querySelectorAll('button[data-lesson-id]')].find(control=>control.dataset.lessonId===lesson.id);trigger?.after(lessonView);
    const stickyNav=document.querySelector('.site-header>nav');
    lessonView.style.scrollMarginTop=`${Math.ceil(stickyNav?.getBoundingClientRect().height||0)+12}px`;
    lessons.open=true;lessonView.focus({preventScroll:true});lessonView.scrollIntoView({block:'start'});
    if(answerShown){complete.focus({preventScroll:true});complete.scrollIntoView({block:'nearest'});}
    if(persist)void persistLesson(lesson,answerShown);
  }
  for(const lesson of grammarLessons) {
    const lessonTrigger=button(`✎ ${lesson.title}`,()=>openLesson(lesson),true);lessonTrigger.dataset.lessonId=lesson.id;
    lessons.append(lessonTrigger);
  }
  lessons.append(lessonView);root.append(lessonNotice,resumeHolder,lessons);refreshLessonNotice();refreshResume();
  const provenance=el('details',null,'card');provenance.append(el('summary','Woher kommen die Erklärungen?'),el('p',wordsInfo.source),el('p',wordsInfo.rights),el('p',wordsInfo.quality),el('p',wordsInfo.scope),el('p',`Inhaltsstand des eigenen Kerns: ${wordsInfo.version}. Dieser Bereich prüft keine frei eingegebenen Briefe. Die freiwillige Wiktionary-Erweiterung hat eigene Quellen und Lizenzangaben direkt am Auszug.`));root.append(provenance);
  [favourites,recent]=await Promise.all([loadList(ctx.store,'words.favourites',allowed,say),loadList(ctx.store,'words.recent',allowed,say)]);
  const onlineCleanup=await mountOnline(onlineRoot,ctx,query.value);
  if(active)renderSearch();
  return ()=>{active=false;sequence++;releaseBack();licensedDictionary.dispose();thesaurus.dispose();personalCleanup();onlineCleanup();};
}
