// Calendar dates are civil YYYY-MM-DD values, never UTC instants.
export const RECURRENCES = ['none','daily','weekly','monthly','yearly'];
export const REMINDERS = [null,0,60,1440,10080];
export function validDate(s) {
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
 const [y,m,d]=s.split('-').map(Number); if(y<1900||y>2199) return false;
 const dt=new Date(Date.UTC(y,m-1,d));return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
}
const pad=n=>String(n).padStart(2,'0');
export function localDate(d=new Date()) {return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
const civil=d=>`${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;
export function shiftDate(date,days){const [y,m,d]=date.split('-').map(Number);return civil(new Date(Date.UTC(y,m-1,d+days)));}
export function localInstant(date,time) {const [y,m,d]=date.split('-').map(Number),[h,min]=time.split(':').map(Number);const dt=new Date(y,m-1,d,h,min);return localDate(dt)===date&&dt.getHours()===h&&dt.getMinutes()===min?dt.getTime():NaN;}
export function validateEvent(e){
 const errors=[];
 if(!e||typeof e!=='object')return ['Termin fehlt.'];
 if(typeof e.title!=='string'||!e.title.trim()||e.title.length>120)errors.push('Bitte einen Titel mit höchstens 120 Zeichen eingeben.');
 if(!validDate(e.date))errors.push('Bitte ein gültiges Datum von 1900 bis 2199 wählen.');
 if(typeof e.time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time))errors.push('Bitte eine gültige Uhrzeit wählen.');
 else if(validDate(e.date)&&!Number.isFinite(localInstant(e.date,e.time)))errors.push('Diese Uhrzeit existiert wegen der Zeitumstellung nicht. Bitte eine andere Uhrzeit wählen.');
 if(typeof e.description!=='string'||e.description.length>2000)errors.push('Die Beschreibung darf höchstens 2000 Zeichen haben.');
 if(!RECURRENCES.includes(e.recurrence))errors.push('Bitte eine gültige Wiederholung wählen.');
 if(!REMINDERS.includes(e.reminder))errors.push('Bitte eine gültige Erinnerung wählen.');
 if(e.until&&(!validDate(e.until)||e.until<e.date))errors.push('Das Ende der Wiederholung muss am oder nach dem Termin liegen.');
 if(!['appointment','birthday'].includes(e.kind))errors.push('Bitte eine gültige Terminart wählen.');
 return errors;
}
export function viewRange(anchor,view){
 if(view==='day')return {start:anchor,end:anchor};
 const [y,m,d]=anchor.split('-').map(Number);const dt=new Date(Date.UTC(y,m-1,d));
 if(view==='week'){const start=shiftDate(anchor,-((dt.getUTCDay()+6)%7));return {start,end:shiftDate(start,6)};}
 const first=`${y}-${pad(m)}-01`;const day=new Date(Date.UTC(y,m-1,1)).getUTCDay();const start=shiftDate(first,-((day+6)%7));return {start,end:shiftDate(start,41)};
}
export function occurrences(events,start,end){
 const result=[];
 for(const e of events){
  if(validateEvent(e).length)continue;
  const last=e.until&&e.until<end?e.until:end;
  if(e.date>last)continue;
  const [y,m,d]=e.date.split('-').map(Number);
  const emit=date=>{if(date>=start&&date<=last&&Number.isFinite(localInstant(date,e.time)))result.push({...e,date,originalDate:e.date,occurrenceId:`${e.id}@${date}@${e.time}@${e.reminder}`});};
  if(e.recurrence==='none'){emit(e.date);continue;}
  if(e.recurrence==='daily'||e.recurrence==='weekly'){
   const step=e.recurrence==='daily'?1:7;const delta=Math.floor((Date.parse(start+'T00:00:00Z')-Date.parse(e.date+'T00:00:00Z'))/86400000);
   let date=shiftDate(e.date,Math.max(0,Math.ceil(delta/step))*step);
   while(date<=last){emit(date);date=shiftDate(date,step);}continue;
  }
  const [sy,sm]=start.split('-').map(Number);const step=e.recurrence==='monthly'?1:12;
  let n=Math.max(0,Math.floor(((sy-y)*12+sm-m)/step));
  for(;;n++){
   const month=m-1+n*step,year=y+Math.floor(month/12),mo=month%12;
   const day=Math.min(d,new Date(Date.UTC(year,mo+1,0)).getUTCDate());const date=`${year}-${pad(mo+1)}-${pad(day)}`;
   if(date>last)break;emit(date);
  }
 }
 return result.sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)||a.title.localeCompare(b.title,'de'));
}
export function reminderInstant(e){
 if(e.reminder===null)return NaN;
 if(e.reminder===1440||e.reminder===10080){const date=shiftDate(e.date,-(e.reminder===1440?1:7));const instant=localInstant(date,e.time);if(Number.isFinite(instant))return instant;const [y,m,d]=date.split('-').map(Number),[h,min]=e.time.split(':').map(Number);return new Date(y,m-1,d,h,min).getTime();}
 return localInstant(e.date,e.time)-e.reminder*60000;
}
export function dueReminders(events,now=new Date(),dismissed=[]){
 const date=localDate(now), end=shiftDate(date,7), start=shiftDate(date,-1);
 return occurrences(events,start,end).filter(e=>{if(e.reminder===null||dismissed.includes(e.occurrenceId))return false;const at=localInstant(e.date,e.time);return Number.isFinite(at)&&now.getTime()>=reminderInstant(e)&&now.getTime()<=at+86400000;});
}
function nextForEvent(event,start,shortEnd,instant){
 if(validateEvent(event).length)return null;
 if(event.date>shortEnd){
  const at=localInstant(event.date,event.time);return Number.isFinite(at)&&at>=instant?{...event,date:event.date,originalDate:event.date,occurrenceId:`${event.id}@${event.date}@${event.time}@${event.reminder}`}:null;
 }
 return occurrences([event],start,shortEnd).find(row=>localInstant(row.date,row.time)>=instant)??null;
}
export function nextOccurrences(events,now=new Date(),limit=3){
 if(!Array.isArray(events)||!Number.isFinite(now.getTime())||!Number.isSafeInteger(limit)||limit<1||limit>10)return [];
 const identified=events.filter(event=>typeof event?.id==='string'&&event.id.length>0&&event.id.length<=180),counts=new Map();
 for(const event of identified)counts.set(event.id,(counts.get(event.id)??0)+1);
 const eligible=identified.filter(event=>!validateEvent(event).length);
 const start=localDate(now),shiftedEnd=shiftDate(start,370),shortEnd=shiftedEnd>'2199-12-31'?'2199-12-31':shiftedEnd,instant=now.getTime();
 return eligible.filter(event=>counts.get(event.id)===1).map(event=>nextForEvent(event,start,shortEnd,instant)).filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)||a.title.localeCompare(b.title,'de')||(a.id<b.id?-1:a.id>b.id?1:0)).slice(0,limit);
}
export function nextOccurrence(events,now=new Date()){
 return nextOccurrences(events,now,1)[0]??null;
}
export function upsertEvent(events,event){const errors=validateEvent(event);if(errors.length)throw new Error(errors.join(' '));if(typeof event.id!=='string'||!event.id)throw new Error('Termin-ID fehlt.');const copy=structuredClone(event);return events.some(e=>e.id===event.id)?events.map(e=>e.id===event.id?copy:e):[...events,copy];}
export function removeEvent(events,id){return events.filter(e=>e.id!==id);}
