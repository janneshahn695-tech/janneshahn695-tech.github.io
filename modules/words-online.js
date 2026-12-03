// Optional online dictionary: no network effect until the form is submitted.
import {onlineWordLookupAvailable} from './deployment-capabilities.mjs';
export {onlineWordLookupAvailable};
const CACHE='words.online.saved.v1';
const normalizeOnlineWord=word=>typeof word==='string'?word.normalize('NFKC'):word;
const wordOK=word=>typeof word==='string'&&/^[A-Za-zÄÖÜäöüßẞ]{1,80}$/.test(normalizeOnlineWord(word));
const textOK=value=>typeof value==='string'&&value.length>0&&value.length<=2500;
export function isOnlineResult(result){
 if(result?.status!=='ok'||!wordOK(result.word)||!Array.isArray(result.entries)||!result.entries.length||result.entries.length>40)return false;
 const source=result.source,title=encodeURIComponent(result.word);
 if(!source||!Number.isSafeInteger(source.revisionId)||source.revisionId<=0||source.license!=='CC BY-SA 4.0'||source.licenseUrl!=='https://creativecommons.org/licenses/by-sa/4.0/'||source.revisionUrl!==`https://de.wiktionary.org/w/index.php?title=${title}&oldid=${source.revisionId}`||source.historyUrl!==`https://de.wiktionary.org/w/index.php?title=${title}&action=history`||!textOK(source.revisionTimestamp)||!Number.isFinite(Date.parse(source.revisionTimestamp))||source.authorsUrl!==`${source.historyUrl}&offset=${source.revisionTimestamp.replace(/[-:TZ]/g,'')}`||!textOK(source.attribution)||!textOK(source.changes)||!textOK(source.scope)||!textOK(source.retrievedAt))return false;
 const sensesOK=items=>Array.isArray(items)&&items.length<=40&&items.every(item=>textOK(item.sense)&&textOK(item.text));
 return result.entries.every(entry=>textOK(entry.wordClass)&&sensesOK(entry.definitions)&&entry.definitions.length>0&&sensesOK(entry.synonyms)&&['article','plural','hyphenation'].every(key=>entry[key]===undefined||textOK(entry[key])));
}
const onlineWordIdentity=word=>normalizeOnlineWord(word).toLocaleLowerCase('de-DE');
const onlineSearchText=value=>normalizeOnlineWord(value).toLocaleLowerCase('de-DE');
const onlineResultSearchText=result=>onlineSearchText([
 result.word,
 ...result.entries.flatMap(entry=>[
  entry.wordClass,entry.article??'',entry.plural??'',entry.hyphenation??'',
  ...entry.definitions.flatMap(item=>[item.sense,item.text]),
  ...entry.synonyms.flatMap(item=>[item.sense,item.text])
 ])
].join(' '));
const distinctOnlineResults=rows=>{
 const seen=new Set();
 return (Array.isArray(rows)?rows:[]).filter(isOnlineResult).filter(item=>{const identity=onlineWordIdentity(item.word);if(seen.has(identity))return false;seen.add(identity);return true;}).slice(0,20);
};
const element=(tag,text,className)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;};
const action=(text,handler)=>{const node=element('button',text,'button secondary');node.type='button';node.addEventListener('click',handler);return node;};
export async function mountOnline(root,ctx,initialQuery=''){
 const backendAvailable=onlineWordLookupAvailable===true;
 const unavailable='Die zusätzliche Internetsuche ist in dieser Version nicht verfügbar. Die Wörter in der App und gespeicherte Auszüge kannst du weiter nutzen.';
 let active=true,busy=false,current=null,cached=[],pausedUntil=0,controller=null,viewGeneration=0;
 const section=element('section',undefined,'card stack words-online');section.setAttribute('aria-label','Optionales Online-Wörterbuch');
 section.append(element('h3','Mehr Wörter: Wiktionary (freiwillig)'),element('p',backendAvailable?'Nur nach „Online nachschlagen“ wird dieses Wort über unseren Server an das deutschsprachige Wiktionary gesendet. Nicht in ganze Briefe oder private Texte eingeben. Keine Anfrage beim Öffnen oder Tippen.':unavailable));
 const form=element('form',undefined,'stack'),label=element('label','Ein einzelnes deutsches Wort'),input=element('input');input.type='search';input.maxLength=80;input.autocomplete='off';input.value=wordOK(initialQuery)?normalizeOnlineWord(initialQuery):'';label.append(input);
 const submit=element('button','Online nachschlagen','button');submit.type='submit';form.append(label,submit);
 form.hidden=!backendAvailable;input.disabled=!backendAvailable;submit.disabled=!backendAvailable;
 const status=element('p','','notice');status.setAttribute('role','status');const output=element('div',undefined,'stack'),saved=element('div',undefined,'stack');
 const savedHeading=element('h4','0 offline gespeicherte Online-Auszüge');
 const savedSearchField=element('div',undefined,'field words-online-saved-search'),savedSearchLabel=element('label','Gespeicherte Auszüge durchsuchen'),savedSearch=element('input');
 savedSearch.type='search';savedSearch.maxLength=80;savedSearch.autocomplete='off';savedSearch.setAttribute('aria-label','Gespeicherte Auszüge durchsuchen');savedSearchLabel.append(savedSearch);savedSearchField.append(savedSearchLabel);
 const savedSearchStatus=element('p','','notice');savedSearchStatus.setAttribute('role','status');savedSearchStatus.setAttribute('aria-live','polite');
 const savedResults=element('div',undefined,'stack');saved.append(savedHeading,savedSearchField,savedSearchStatus,savedResults);
 const say=text=>{if(active){status.textContent=text;ctx.announce?.(text);}};
 function render(result,offline=false){
  if(!active)return;current=result;output.replaceChildren(element('h4',`${result.word}${offline?' – offline gespeichert':''}`));
  for(const [index,entry] of result.entries.entries()){
   const block=element('section',undefined,'card stack');block.append(element('h4',`${index+1}. ${entry.wordClass}`));
   for(const [key,label] of [['article','Artikel'],['plural','Plural'],['hyphenation','Worttrennung']])block.append(element('p',`${label}: ${entry[key]??'In diesem Auszug nicht angegeben'}`));
   for(const definition of entry.definitions)block.append(element('p',`[${definition.sense}] ${definition.text}`));
   if(entry.synonyms.length){block.append(element('h5','Synonyme (nach Bedeutungsnummer)'));for(const synonym of entry.synonyms)block.append(element('p',`[${synonym.sense}] ${synonym.text}`));}output.append(block);
  }
  const source=result.source,provenance=element('details');provenance.open=true;provenance.append(element('summary',`${source.attribution} · ${source.license} · Revision ${source.revisionId}`));
  provenance.append(element('p',`Stand der Quelle: ${source.revisionTimestamp}; abgerufen: ${source.retrievedAt}`),element('p',source.changes),element('p',source.scope));
  const links=element('p');for(const [text,url] of [['Verwendete Version',source.revisionUrl],['Mitwirkende zur Version',source.authorsUrl],['Versionsgeschichte',source.historyUrl],['Lizenz CC BY-SA 4.0',source.licenseUrl]]){const a=element('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a,document.createTextNode(' · '));}provenance.append(links);output.append(provenance);
  const saveStatus=element('p','','notice words-online-save-status');saveStatus.dataset.onlineSaveStatus='';
  const saveAction=action('Diesen Auszug offline speichern',async event=>{
   const showNearAction=event.detail===0&&document.activeElement===event.currentTarget;
   try{await ctx.store.update(CACHE,old=>distinctOnlineResults([result,...(Array.isArray(old)?old:[])]),[]);cached=distinctOnlineResults(await ctx.store.get(CACHE,[]));if(active){renderSaved();const message='Mit Quelle und Lizenz offline gespeichert.';saveStatus.textContent=message;say(message);if(showNearAction&&document.activeElement===event.currentTarget)requestAnimationFrame(()=>{if(active&&document.activeElement===event.currentTarget)saveStatus.scrollIntoView({block:'center'});});}}catch{const message='Der Auszug ist sichtbar, konnte aber nicht gespeichert werden.';saveStatus.textContent=message;say(message);if(showNearAction&&document.activeElement===event.currentTarget)requestAnimationFrame(()=>{if(active&&document.activeElement===event.currentTarget)saveStatus.scrollIntoView({block:'center'});});}
  });
  output.append(saveAction,saveStatus);
 }
 function renderSaved(){
  if(!active)return;
  savedHeading.textContent=`${cached.length} offline gespeicherte Online-Auszüge`;
  savedSearchField.hidden=cached.length===0;
  const query=onlineSearchText(savedSearch.value.trim()),matches=query?cached.filter(item=>onlineResultSearchText(item).includes(query)):cached;
  savedSearchStatus.textContent=query?(matches.length?`${matches.length} von ${cached.length} gespeicherten Auszügen gefunden.`:'Kein gespeicherter Auszug passt zu dieser Suche.') : '';
  savedResults.replaceChildren();
  for(const item of matches)savedResults.append(action(`${item.word} offline öffnen`,event=>{const restoreFocus=event.detail===0&&document.activeElement===event.currentTarget;viewGeneration++;render(item,true);say('Gespeicherter Auszug, ohne neue Internetanfrage.');if(restoreFocus){const heading=output.querySelector('h4');heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center'});}}));
  if(cached.length)savedResults.append(action('Gespeicherte Online-Auszüge löschen',async event=>{
   const restoreFocus=document.activeElement===event.currentTarget;
   try{
    await ctx.store.set(CACHE,[]);const visibleWasSaved=cached.includes(current);cached=[];renderSaved();if(visibleWasSaved)render(current);say('Gespeicherte Online-Auszüge gelöscht.');
    if(restoreFocus&&document.activeElement===document.body){const heading=saved.querySelector('h4');heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center'});}
   }catch{say('Löschen fehlgeschlagen.');}
  }));
 }
 savedSearch.addEventListener('input',renderSaved);
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy||!active)return;if(!backendAvailable){say(unavailable);return;}const word=normalizeOnlineWord(input.value);
  if(!wordOK(word)){say('Bitte nur ein Wort mit höchstens 80 deutschen Buchstaben eingeben, ohne Leerzeichen oder Satzzeichen.');return;}
  if(Date.now()<pausedUntil){say('Wiktionary hat eine Pause angefordert. Bitte später erneut versuchen.');return;}
  const restoreFocus=document.activeElement===submit;
  busy=true;submit.disabled=true;const requestGeneration=++viewGeneration;say('Wort wird bei Wiktionary nachgeschlagen …');output.replaceChildren();controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
  try{
   const response=await fetch(`/api/word?${new URLSearchParams({word})}`,{signal:controller.signal,credentials:'same-origin',redirect:'error',headers:{Accept:'application/json'}});const result=await response.json();if(!active||requestGeneration!==viewGeneration)return;
   if(result.status==='ok'&&response.ok&&isOnlineResult(result)){render(result);say('Wiktionary-Auszug geladen. Quelle und Grenzen stehen darunter.');}
   else if(result.status==='missing')say('Bei Wiktionary wurde kein Eintrag gefunden. Das ist keine Aussage über die richtige Schreibweise.');
   else if(result.status==='unsupported')say('Ein Eintrag ist vorhanden, lässt sich aber nicht als sicherer deutscher Auszug anzeigen. Es wurden keine Bedeutungen geraten.');
   else if(result.status==='rate_limited'){pausedUntil=Date.now()+Math.max(60,Math.min(86400*365,Number(result.retryAfterSeconds)||60))*1000;say('Wiktionary hat eine Pause angefordert. Bitte später erneut versuchen.');}
   else if(result.status==='busy')say('Eine andere Suche läuft bereits. Bitte gleich erneut versuchen.');
   else say('Online-Suche derzeit nicht verfügbar. Gespeicherte Auszüge bleiben offline erreichbar.');
  }catch{if(requestGeneration===viewGeneration)say('Keine Online-Verbindung oder Zeitlimit erreicht. Gespeicherte Auszüge bleiben offline erreichbar.');}
  finally{clearTimeout(timer);busy=false;if(active){submit.disabled=false;if(restoreFocus&&(document.activeElement===document.body||document.activeElement===submit)){submit.focus({preventScroll:true});submit.scrollIntoView({block:'nearest'});}}}
 });
 section.append(form,status,output,saved);root.append(section);
 try{const data=await ctx.store.get(CACHE,[]);cached=distinctOnlineResults(data);renderSaved();}catch{say('Gespeicherte Online-Auszüge konnten nicht gelesen werden.');}
 return ()=>{active=false;controller?.abort();};
}
