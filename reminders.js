import {dueReminders} from './modules/calendar-domain.mjs';
// Foreground-only notices. No notification permission, background scheduling or push claim.
export function mountReminderInbox(root,options){
 const {store,navigate,reportError}=options,doc=options.document||root.ownerDocument,win=options.window||globalThis.window;
 const now=options.now||(()=>new Date()),route=options.currentRoute||(()=>''),repeat=options.setInterval||globalThis.setInterval,stop=options.clearInterval||globalThis.clearInterval;
 let disposed=false,generation=0,work=Promise.resolve(),loadFailed=false;root.hidden=true;root.setAttribute('aria-label','Erinnerungen an Termine');root.setAttribute('aria-live','polite');root.className='stack';
 const el=(tag,text,cls)=>{const n=doc.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 function button(text,fn){const b=el('button',text,'button secondary');b.type='button';b.addEventListener('click',fn);return b;}
 function paint(due){root.replaceChildren();root.hidden=!due.length;if(!due.length)return;root.append(el('h2','Erinnerung an Ihre Termine'),el('p','Hinweise erscheinen nur, solange diese App geöffnet und sichtbar ist. Kein Ton und keine Handy-Nachricht.','muted'));
  for(const event of due.slice(0,3)){const card=el('article',null,'card stack'),hint=el('p',null,'notice');hint.hidden=true;hint.setAttribute('role','status');card.append(el('h3',event.title),el('p',`${event.date.split('-').reverse().join('.')} · ${event.time} Uhr`));
   const read=button('Erinnerung gelesen',async()=>{read.disabled=true;try{await store.update('calendar.dismissed',ids=>{if(!Array.isArray(ids))throw new TypeError('Invalid reminder collection');return [...new Set([...ids,event.occurrenceId])].slice(-1000);},[]);await refresh();if(root.hidden)doc.getElementById?.('main')?.focus({preventScroll:true});else root.querySelector?.('button')?.focus();}catch(e){reportError?.(e,'reminders.dismiss');hint.textContent='Nicht gespeichert. Bitte noch einmal auf „Erinnerung gelesen“ tippen.';hint.hidden=false;}finally{read.disabled=false;}});
   card.append(read,button('Kalender öffnen',()=>navigate('kalender',{initialDate:event.date})),hint);root.append(card);
  }if(due.length>3)root.append(el('p',`Weitere ${due.length-3} Erinnerungen finden Sie im Kalender.`));
 }
 function refresh(){const token=++generation;work=work.catch(()=>{}).then(async()=>{if(disposed||token!==generation)return;if(doc.visibilityState==='hidden'||route()==='kalender'){root.hidden=true;return;}try{const [events,dismissed]=await Promise.all([store.get('calendar.events',[]),store.get('calendar.dismissed',[])]);if(!Array.isArray(events)||!Array.isArray(dismissed))throw new TypeError('Invalid reminder collection');if(disposed||token!==generation)return;loadFailed=false;paint(dueReminders(events,now(),dismissed));}catch(e){if(!loadFailed){reportError?.(e,'reminders.load');loadFailed=true;}}});return work;}
 const saved=e=>{if(e.detail?.key==='calendar.events'||e.detail?.key==='calendar.dismissed')refresh();};
 doc.addEventListener('visibilitychange',refresh);win?.addEventListener('pageshow',refresh);win?.addEventListener('hashchange',refresh);win?.addEventListener('mein-alltag:saved',saved);const timer=repeat(refresh,30000);refresh();
 return {refresh,destroy(){disposed=true;generation++;stop(timer);doc.removeEventListener('visibilitychange',refresh);win?.removeEventListener('pageshow',refresh);win?.removeEventListener('hashchange',refresh);win?.removeEventListener('mein-alltag:saved',saved);root.hidden=true;}};
}
