import {store} from './store.js';
import {friendlyMessage,reportError,UserFacingError} from './feedback.js';
import {parseBackup,serializeBackup} from './backup.js';
import {resolveRoute,isAdministrationRoute,createAdministrationAccess} from './routes.js';
import {mountReminderInbox} from './reminders.js';
import {createBackBroker} from './modules/navigation-back.mjs';
import {watchSessionFailures} from './modules/session-warnings.mjs';
import {startUpdateChecks} from './modules/app-update-checks.mjs';
import {createUpdateReadiness} from './modules/update-readiness.mjs';
import {createUpdateWindowResponder} from './modules/update-window-coordination.mjs';
import {createServiceWorkerClientDirectory} from './modules/update-client-directory.mjs';
import {createWaitingWorkerReleaseVerifier} from './modules/update-waiting-worker-release.mjs';
import {mountUpdateCandidateNotice} from './modules/update-candidate-notice.mjs';
import {nextOccurrence} from './modules/calendar-domain.mjs';
import {recipePlanFromEvent,recipeTargetFromNavigation} from './modules/recipe-calendar-plan.mjs';
const areas=[['rezepte','♨','Rezepte','Etwas Leckeres für jeden Tag.','recipes'],['deko','❀','Deko & Basteln','Schöne Ideen, Schritt für Schritt.','decor'],['hilfe','▣','Handyhilfe','In Ruhe verstehen und üben.','help'],['kalender','▦','Kalender','Termine und Geburtstage merken.','calendar'],['spiele','♟','Spiele','Den Kopf bewegen. Mit Freude.','games'],['woerter','Aa','Wörter','Wörter finden. Deutsch verstehen.','words'],['texte','✉','Sprüche & Texte','Die passenden Worte finden.','texts']];
const main=document.querySelector('#main'); const status=document.querySelector('#status');
// Route replacement and ordinary announcements must not erase save failures.
const storageFailures=document.createElement('section');storageFailures.className='notice stack';storageFailures.setAttribute('data-session-failures','');storageFailures.setAttribute('role','alert');storageFailures.setAttribute('aria-label','Nicht gespeicherte Änderungen');main.before(storageFailures);
const updateCandidateNotice=document.createElement('section');updateCandidateNotice.hidden=true;updateCandidateNotice.setAttribute('data-update-candidate','');main.before(updateCandidateNotice);
const updateReadiness=createUpdateReadiness({store});
let updateClientResponder=null,updateCandidateNoticeDispose=null;
async function startUpdateClientResponder(){
 if(typeof BroadcastChannel!=='function'||!globalThis.crypto?.randomUUID||!('serviceWorker'in navigator))return;
 const clientSet=await createServiceWorkerClientDirectory({serviceWorker:navigator.serviceWorker}).read();
 if(!clientSet.ok)return;
 const channel=new BroadcastChannel('mein-alltag-update-v1');
 updateClientResponder=createUpdateWindowResponder({readiness:updateReadiness,channel,windowId:crypto.randomUUID(),serviceWorkerClientId:clientSet.sourceClientId});
}
watchSessionFailures(store,notices=>{updateReadiness.setFailures(notices);storageFailures.replaceChildren();storageFailures.hidden=!notices.length;for(const notice of notices){const row=document.createElement('div'),text=document.createElement('p'),link=document.createElement('a');text.textContent=notice.text;link.className='button secondary';link.href=`#${notice.route}`;link.textContent=notice.label;row.append(text,link);storageFailures.append(row);}});
let cleanup, routeToken=0, trail=[], current='', calendarInitialDate=null,calendarInitialEvent=null,textInitial=null,recipeInitial=null;
const administrationAccess=createAdministrationAccess();
let backScope;
const backBroker=createBackBroker({fallback:()=>{const prev=trail.pop()||'start';current='';navigate(prev);},changed:({busy})=>{document.querySelector('#back').disabled=busy||current==='start';},failed:error=>{reportError(error,'app.back');announce(friendlyMessage(error));}});
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;}
function button(text,fn,cls=''){const b=el('button',text,cls);b.type='button';b.addEventListener('click',async()=>{b.disabled=true;try{await fn();}catch(e){reportError(e,'app.action');announce(friendlyMessage(e));}finally{b.disabled=false;}});return b;}
function announce(text){status.textContent=text;status.hidden=false;}
function navigate(route,options={}){if(route==='kalender'&&/^\d{4}-\d{2}-\d{2}$/.test(options.initialDate||''))calendarInitialDate=options.initialDate;if(route==='kalender'&&recipePlanFromEvent(options.initialEvent))calendarInitialEvent=structuredClone(options.initialEvent);if(route==='rezepte'){const target=recipeTargetFromNavigation(options.initialRecipe);if(target)recipeInitial=target;}const seed=options.initialText;if(route==='texte'&&seed&&seed.occasion==='geburtstag'&&typeof seed.name==='string'&&seed.name.length<=120&&typeof seed.event==='string'&&seed.event.length<=160)textInitial={occasion:seed.occasion,name:seed.name,event:seed.event};if(location.hash===`#${route}`)render();else location.hash=route;}
function download(data,name){const url=URL.createObjectURL(new Blob([serializeBackup(data)],{type:'application/json'}));const a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
async function home(root){
 const head=el('div',null,'home-heading');const title=el('div');
 title.append(el('h1','Was möchten Sie machen?'));
 head.append(title);root.append(head);
 const grid=el('div',null,'home-grid');
 for(const [route,symbol,title,desc] of areas.filter(area=>area[0]!=='kalender')){
  const a=el('a',null,'home-tile');a.href=`#${route}`;a.dataset.area=route;a.setAttribute('aria-label',title);
  const sym=el('span',symbol,'tile-symbol');sym.setAttribute('aria-hidden','true');
  const copy=el('div',null,'tile-copy');const hint=el('p',desc);hint.id=`home-${route}-hint`;a.setAttribute('aria-describedby',hint.id);copy.append(el('strong',title),hint);
  const arrow=el('span','→','tile-arrow');arrow.setAttribute('aria-hidden','true');a.append(sym,copy,arrow);grid.append(a);
 }
 root.append(grid);
 return ()=>{};
}
async function backups(root){
 root.append(el('h1','Daten sichern & wiederherstellen'),el('p','Ihre Termine, Favoriten und Spielstände bleiben in diesem Browser auf diesem Gerät. Eine Sicherungsdatei schützt zusätzlich vor Verlust. Heruntergeladene Kataloge und Online-Wörterbuchauszüge sind nicht Bestandteil der Sicherung; sie werden bei Bedarf erneut geladen.','intro'));
 const box=el('section',null,'card stack');box.append(el('h2','Eine Kopie aufbewahren'),el('p','Die Datei enthält persönliche Daten. Bewahren Sie sie privat auf, zum Beispiel bei einem Angehörigen.'));
 box.append(button('Sicherungsdatei speichern',async()=>{const data=await store.export();download(data,`Mein-Alltag-Sicherung-${new Date().toISOString().slice(0,10)}.json`);announce('Die Sicherungsdatei wurde zum Speichern übergeben. Bitte unter „Downloads“ prüfen.');}));
 const recoveryArea=el('div',null,'stack');box.append(recoveryArea);
 async function refreshRecovery(){
  const recovery=await store.recovery();recoveryArea.replaceChildren();if(!recovery)return;
  const rollback=el('div',null,'stack');
  recoveryArea.append(button('Stand vor der letzten Wiederherstellung speichern',async()=>{const latest=await store.recovery();if(!latest)throw new Error('Keine Rückfallkopie vorhanden.');download(latest,'Mein-Alltag-vor-Wiederherstellung.json');},'secondary'),button('Zum Stand vor der letzten Wiederherstellung zurückkehren',()=>{rollback.replaceChildren(el('p','Den vorherigen Stand vollständig zurückholen? Dabei werden auch später hinzugekommene Speicherbereiche entfernt. Der jetzige Stand wird als neue Rückfallkopie aufbewahrt.'),button('Ja, vorherigen Stand vollständig zurückholen',async()=>{await store.restoreRecovery();await refreshRecovery();recoveryArea.append(el('p','Der vorherige Stand wurde vollständig zurückgeholt.'));announce('Rückkehr abgeschlossen. Ihre Bereiche zeigen wieder den vorherigen Stand.');},'danger'),button('Nein, jetzigen Stand behalten',()=>rollback.replaceChildren(),'secondary'));},'secondary'),rollback);
 }
 await refreshRecovery();
 root.append(box);const restore=el('section',null,'card stack');restore.append(el('h2','Eine Sicherung einlesen'),el('p','Vorhandene Einträge bleiben erhalten. Gleichnamige Speicherbereiche werden durch den Stand aus der Datei ersetzt. Vorher wird automatisch eine Rückfallkopie auf diesem Gerät angelegt.'));
 const label=el('label','Sicherungsdatei auswählen','field');const input=el('input');input.type='file';input.accept='.json,application/json';label.append(input);restore.append(label);const preview=el('div',null,'stack');restore.append(preview);root.append(restore);
 input.addEventListener('change',async()=>{preview.replaceChildren();try{const file=input.files[0];if(!file)return;if(file.size>5000000)throw new UserFacingError('Diese Datei ist zu groß (höchstens 5 MB).');const text=await file.text();const data=parseBackup(text);preview.append(el('p',`${data.records.length} Speicherbereiche aus der Sicherung vom ${new Intl.DateTimeFormat('de-DE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(data.createdAt))}.`));preview.append(button('Ja, diesen Stand wiederherstellen',async()=>{await store.restore(text);await refreshRecovery();preview.replaceChildren(el('p','Die Daten wurden wiederhergestellt.'));announce('Wiederherstellung abgeschlossen. Ihre Bereiche zeigen jetzt den eingelesenen Stand.');},'danger'));preview.append(button('Nicht wiederherstellen',()=>{preview.replaceChildren();input.value='';},'secondary'));}catch(e){reportError(e,'app.import');preview.append(el('p',friendlyMessage(e,'Die Datei konnte nicht gelesen werden. Bitte wählen Sie die Sicherungsdatei noch einmal aus.'),'notice'));}});
}
function info(root){root.append(el('h1','Gut zu wissen'));const items=[['Alles bleibt auf diesem Gerät','Diese App hat keine Anmeldung, Werbung oder Analyse-Tracker. Termine und Favoriten werden im Browser gespeichert. Wenn Sie Browserdaten löschen, das Gerät verlieren oder zu einer anderen Internetadresse wechseln, sind diese Daten nicht automatisch dort verfügbar. Sichern Sie Ihre Daten regelmäßig.'],['Auf iPhone und iPad einrichten','Öffnen Sie Mein Alltag in Safari. Sie können die App dort sofort benutzen, auch ohne Symbol.','iPhone: Tippen Sie auf „Teilen“. Ist die Taste nicht zu sehen, öffnen Sie zuerst die Taste „Mehr“ oder das Seitenmenü. Wählen Sie „Zu Home-Bildschirm hinzufügen“.','iPad: Tippen Sie auf „Teilen“. Öffnen Sie bei Bedarf „Mehr“ oder „Mehr anzeigen“ und wählen Sie „Zum Home-Bildschirm“.','Schalten Sie „Als Web-App öffnen“ ein, falls der Schalter angezeigt wird. Tippen Sie auf „Hinzufügen“. Öffnen Sie Mein Alltag danach über das neue Symbol.'],['Ohne Internet','Nach dem ersten vollständigen Laden sind die App und die lokal mitgelieferten Inhalte offline verfügbar. Ein neuer Browser muss sie zuerst online laden. Zusätzliche Online-Nachschlagewerke benötigen Internet. Löschen von Website-Daten entfernt auch Offline-Inhalte.'],['Erinnerungen ehrlich erklärt','In diesem lokalen Arbeitsstand erscheinen Erinnerungen in der geöffneten und sichtbaren App, auch außerhalb des Kalenderbereichs. Es gibt keine Hintergrund-Push-Zustellung und keine Garantie bei geschlossenem oder angehaltenem Browser. Wichtige Termine zusätzlich im Apple-Kalender oder mit einem Wecker absichern.'],['Inhalte und Arbeitsstand','Version 0.1.0 ist ein ausbaufähiger lokaler Arbeitsstand, keine vollständig abgenommene Produktversion. Die Rezeptmenge und Bildausstattung liegen noch unter dem Gesamtauftrag. Inhaltsquellen, Rechte und Grenzen stehen zusätzlich bei den jeweiligen Bereichen. Die Anleitungen sind keine individuelle medizinische Beratung.']];for(const [title,...paragraphs]of items){const c=el('section',null,'card');c.append(el('h2',title),...paragraphs.map(text=>el('p',text)));root.append(c);}const c=el('section',null,'card');c.append(el('h2','Offizielle Hilfe zur Einrichtung'));for(const [text,url]of [['Apple: Website auf dem iPhone als App einrichten','https://support.apple.com/de-de/guide/iphone/iphea86e5236/ios'],['WebKit: Voraussetzungen für Web-Push','https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/']]){const a=el('a',text,'button secondary');a.href=url;a.target='_blank';a.rel='noopener noreferrer';c.append(a);}root.append(c);}
function administrationGate(root){
 root.append(el('h1','Hilfe & Einstellungen'),el('p','Hier können Sie Daten sichern, eine Sicherung einlesen und Hilfe zur Einrichtung finden. Für Ihren Alltag müssen Sie hier nichts ändern.','intro'),button('Einstellungen öffnen',()=>{administrationAccess.open();return render();}));
}
function administrationHome(root){
 root.append(el('h1','Hilfe & Einstellungen'),el('p','Wählen Sie aus, wobei Sie Unterstützung möchten.','intro'));
 const box=el('section',null,'card stack');
 for(const [route,title]of [['sicherung','Daten sichern & wiederherstellen'],['info','Installation & Hilfe zur App']]){const a=el('a',title,'button secondary');a.href=`#${route}`;box.append(a);}
 root.append(box);
}
async function render(){
 const initialRender=current==='';
 const token=++routeToken;backScope?.dispose();try{if(cleanup){cleanup();cleanup=undefined;}}catch{}status.hidden=true;
 const route=resolveRoute(location.hash);document.body.dataset.route=route;
 administrationAccess.visit(route);
 if(route==='start')trail=[];else if(current&&current!==route){if(trail.at(-1)===route)trail.pop();else trail.push(current);}current=route;document.querySelector('#back').disabled=route==='start';
 backScope=backBroker.begin(()=>token===routeToken);const scope=backScope;
 main.replaceChildren();const root=el('div',null,'stack');main.append(root);document.title=`${areas.find(a=>a[0]===route)?.[2]||'Mein Alltag'} · Mein Alltag`;
 try{if(isAdministrationRoute(route)&&!administrationAccess.isOpen)administrationGate(root);else if(route==='start'){const result=await home(root);if(token===routeToken)cleanup=result;else result();}else if(route==='verwaltung')administrationHome(root);else if(route==='sicherung')await backups(root);else if(route==='lizenzen'){const module=await import('./modules/licenses.mjs');if(token===routeToken)await module.mount(root);}else if(route==='info')info(root);else{root.append(el('p','Dieser Bereich wird geöffnet …'));const initialDate=route==='kalender'?calendarInitialDate:null,initialEvent=route==='kalender'?calendarInitialEvent:null,initialText=route==='texte'?textInitial:null,initialRecipe=route==='rezepte'?recipeInitial:null;if(route==='kalender'){calendarInitialDate=null;calendarInitialEvent=null;}if(route==='texte')textInitial=null;if(route==='rezepte')recipeInitial=null;const mod=await import(`./modules/${areas.find(a=>a[0]===route)[4]}.js`);if(token!==routeToken)return;root.replaceChildren();const result=await mod.mount(root,{store,navigate,announce,reportError,setBack:scope.setBack,setUpdateActivity:(name,active)=>updateReadiness.setActivity(name,active),initialDate,initialEvent,initialText,initialRecipe});if(token===routeToken)cleanup=result;else if(typeof result==='function')result();}}catch(e){if(token!==routeToken)return;scope.setBack(null);root.replaceChildren(el('h1','Das hat gerade nicht geklappt'),el('p','Ihre gespeicherten Daten wurden nicht gelöscht. Bitte versuchen Sie es noch einmal.','notice'),button('Erneut versuchen',render),button('Zur Startseite',()=>navigate('start'),'secondary'));reportError(e,'app.open');}
 if(token===routeToken&&!initialRender&&!root.contains(document.activeElement)){main.focus({preventScroll:true});window.scrollTo(0,0);}
}

document.querySelector('#back').addEventListener('click',()=>backBroker.back());window.addEventListener('hashchange',render);
function connection(){document.querySelector('#connection').hidden=navigator.onLine;}window.addEventListener('offline',connection);window.addEventListener('online',connection);connection();
window.addEventListener('unhandledrejection',e=>{e.preventDefault();reportError(e.reason,'app.unhandled');announce('Das hat gerade nicht geklappt. Bitte versuchen Sie es noch einmal. Ihre gespeicherten Daten bleiben erhalten.');});
window.addEventListener('error',e=>{if(e.error){e.preventDefault();reportError(e.error,'app.runtime');announce('Hier ist gerade etwas durcheinandergeraten. Bitte öffnen Sie den Bereich noch einmal.');}});
try{await store.ready();updateReadiness.initialize();}catch(e){reportError(e,'app.load');const warning=el('p','Ihre gespeicherten Daten sind gerade nicht erreichbar. Bitte schließen Sie die App und öffnen Sie sie noch einmal.','notice');warning.setAttribute('role','alert');main.before(warning);}await render();void startUpdateClientResponder();
const reminderRoot=el('section');main.before(reminderRoot);mountReminderInbox(reminderRoot,{store,navigate,reportError,currentRoute:()=>resolveRoute(location.hash)});
if('serviceWorker'in navigator){navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{updateCandidateNoticeDispose?.();updateCandidateNoticeDispose=mountUpdateCandidateNotice(updateCandidateNotice,{registration:reg,readiness:updateReadiness,waitingWorkerVerifier:createWaitingWorkerReleaseVerifier({enabled:true})});startUpdateChecks(reg);}).catch(()=>announce('Die Offline-Einrichtung hat nicht geklappt. Online können Sie weiterarbeiten.'));}
