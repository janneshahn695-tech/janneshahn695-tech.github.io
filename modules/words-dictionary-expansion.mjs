import {createDictionary} from './words-dictionary-query.mjs';
const BASE='/data/german-dictionary-10000/';
const DELTA='/data/german-dictionary-additional-10000/';
const PIN={"bytes": 1717316, "sha256": "a1d2ae79cd9509f8e10192b7e1149d4bea8e44be6dfb423c0ccc31f9d795bb84"};
export async function boundedDictionaryLoad(path,maxBytes,base=BASE){
 if(!/^(?:index\.json|shards\/\d{4}\.json)$/.test(path))throw Error('Ungültiger Datenpfad');
 const response=await fetch(base+path,{credentials:'same-origin',cache:'no-store',redirect:'error'});
 if(!response.ok)throw Error(`HTTP ${response.status}`);
 if(!/^application\/json(?:;|$)/i.test(response.headers.get('content-type')||''))throw Error('Ungültiger Dateityp');
 const length=response.headers.get('content-length');if(length!==null&&(!/^\d+$/.test(length)||Number(length)>maxBytes))throw Error('Datei zu groß');
 if(!response.body)throw Error('Datenstrom fehlt');const reader=response.body.getReader(),chunks=[];let size=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxBytes)throw Error('Datei zu groß');chunks.push(value);}}catch(e){await reader.cancel();throw e;}finally{reader.releaseLock();}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}return bytes;
}
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.className='button secondary';n.onclick=fn;return n;};
const plain=s=>String(s??'').replace(/\[\[([^|\]]*\|)?([^\]]+)\]\]/g,'$2').replace(/'{2,}/g,'').replace(/<[^>]*>/g,'');
const line=(root,label,values)=>{if(values?.length)root.append(el('p',label+': '+values.join(', ')));};
export function mountDictionaryExpansion(root,{onDetailChange=()=>{}}={}){
 let active=true,generation=0,last='',detailId=null;const dictionary=createCombinedDictionary();
 root.className='stack licensed-expansion';root.style.overflowWrap='anywhere';root.setAttribute('aria-label','Zusätzliche Wörterbuchauswahl');
 const status=el('p','Erst eine Suche lädt den Index. Diese Erweiterung benötigt eine Verbindung; der bisherige Offline-Kern bleibt verfügbar.');status.setAttribute('role','status');
 const notice=el('details');notice.append(el('summary','Quelle, Auswahl und Lizenz der 20.000 Erweiterungsstichwörter'),el('p','20.000 unterschiedliche Erweiterungsstichwörter; zusammen mit Kern und älterer Auswahl 20.349 unterschiedliche Stichwörter. Deutsches Wiktionary über Kaikki / Wiktextract. Erste Auswahl: 40.000, zusätzliche Auswahl: 80.000 vollständige Quelldatensätze; spätere Bedeutungen und Wortarten fehlen möglicherweise. Übergrößen und nicht zugelassene Quelldatensätze wurden ausgeschlossen. Maschinell ausgewählt, nicht unabhängig sprachwissenschaftlich geprüft. Beispiele und Medien wurden nicht übernommen.'));
 const link=el('a','Namensnennung, Änderungen und Lizenz');link.href=BASE+'notice.html';notice.append(link);const deltaLink=el('a','Zusätzliche Auswahl: Namensnennung und Lizenz');deltaLink.href=DELTA+'notice.html';notice.append(deltaLink);
 const results=el('div'),detail=el('section');root.append(el('h3','Weitere deutsche Wörterbucherklärungen'),status,notice,results,detail);
 const live=token=>active&&root.isConnected&&token===generation;
 const closeDetail=({restoreFocus=false,notify=true}={})=>{const id=detailId;detailId=null;detail.replaceChildren();if(restoreFocus&&id)results.querySelector(`[data-expanded-id="${id}"]`)?.focus();if(notify&&id)onDetailChange(false,null);};
 function show(record){closeDetail();detailId=record.id;detail.append(el('h4',record.word));for(const entry of record.entries){const section=el('section');for(const sense of entry.senses){for(const gloss of sense.glosses)section.append(el('p',plain(gloss)));}line(section,'Wortart',[entry.sourcePos]);const forms=entry.forms||[];line(section,'Artikel',[...new Set(forms.filter(f=>f.tags?.includes('nominative')&&f.tags?.includes('singular')&&f.article).map(f=>f.article))]);line(section,'Plural',[...new Set(forms.filter(f=>f.tags?.includes('nominative')&&f.tags?.includes('plural')&&f.form&&!['-','–'].includes(f.form)).map(f=>f.form))]);const source=el('a','Quellartikel und Versionsgeschichte');source.href=entry.source.articleUrl;source.target='_blank';source.rel='noopener noreferrer';section.append(source);detail.append(section);}detail.append(el('p','CC BY-SA 4.0 · Auswahl und technische Neuordnung; unvollständiges Quellenfenster.'));const n=el('a','Quelle, Änderungen und vollständige Lizenz');n.href=(record.id.startsWith('de-kaikki-delta-')?DELTA:BASE)+'notice.html';detail.append(n);detail.tabIndex=-1;detail.focus({preventScroll:true});onDetailChange(true,record.id);}
 async function search(query){last=typeof query==='string'?query:'';const token=++generation;closeDetail();results.replaceChildren();if(!last.trim()){status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';return;}status.textContent='Zusätzliche Wörterbuchauswahl wird geprüft …';try{const found=await dictionary.lookup(last);if(!live(token))return;status.textContent=found.mode==='typo-suggestion'?`Ähnliche Schreibweisen: ${found.total} Stichwörter (keine Bestätigung der eingegebenen Schreibweise).`:`${found.total} Stichwörter in der zusätzlichen Auswahl; höchstens fünf werden angezeigt.`;if(!found.matches.length)results.append(el('p','Kein Artikel in dieser begrenzten Auswahl gefunden. Das bedeutet nicht, dass die Schreibweise falsch ist.'));for(const record of found.matches){const item=el('section');item.className='card stack';item.append(el('h4',record.word),el('p',plain(record.entries[0].senses[0].glosses[0])));if(record.word.toLocaleLowerCase('de')!==last.trim().toLocaleLowerCase('de'))item.append(el('p',found.mode==='typo-suggestion'?'Ähnliche Schreibweise: '+record.word:'Deklarierte Form oder Quellenverweis: „'+last+'“ → „'+record.word+'“.'));const open=button(record.word+' – weitere Bedeutungen und Quelle',()=>show(record));open.dataset.expandedId=record.id;item.append(open);results.append(item);}}catch(error){if(!live(token))return;status.textContent='Die zusätzliche Wörterbuchauswahl konnte nicht geladen oder geprüft werden. Der bisherige Kern bleibt verfügbar.';results.append(button('Zusätzliche Auswahl erneut laden',()=>{dictionary.clear();void search(last);}));}}
 return {search,closeDetail,clear(){generation++;closeDetail();results.replaceChildren();status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';},dispose(){active=false;generation++;dictionary.clear();closeDetail({notify:false});root.replaceChildren();}};
}

const DELTA_PIN={"bytes": 1744490, "sha256": "8685dc4ee17de8dc5356249b30d2517d8dc4f9b6627f814908244fbf2465bcb2"};

export function createCombinedDictionary({loads,indexPins}={}){
 const pins=indexPins||[PIN,DELTA_PIN];
 const dictionaries=[BASE,DELTA].map((base,i)=>createDictionary({load:loads?.[i]||((path,max)=>boundedDictionaryLoad(path,max,base)),indexPin:pins[i],maxCachedShards:2}));
 return Object.freeze({async lookup(query,options={}){
  let found=await Promise.all(dictionaries.map(d=>d.lookup(query,{...options,fuzzy:false})));
  if(!found.some(r=>r.total)&&options.fuzzy!==false)found=await Promise.all(dictionaries.map(d=>d.lookup(query,options)));
  const unique=[...new Map(found.flatMap(r=>r.matches).map(r=>[r.word,r])).values()];
  unique.sort((a,b)=>(a.word===query?-1:b.word===query?1:a.word<b.word?-1:a.word>b.word?1:0));
  return {matches:unique.slice(0,Math.min(5,options.limit||5)),total:found.reduce((n,r)=>n+r.total,0),mode:found.some(r=>r.mode==='typo-suggestion')?'typo-suggestion':'exact-or-declared-form'};
 },clear(){for(const d of dictionaries)d.clear();},metrics:dictionaries.map(d=>d.metrics)});
}
