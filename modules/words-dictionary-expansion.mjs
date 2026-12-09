import {createDictionary,normalize} from './words-dictionary-query.mjs';
const BASE='/data/german-dictionary-10000/';
const DELTA='/data/german-dictionary-additional-10000/';
const THIRD='/data/german-dictionary-toward40000-20261209/';
const FINAL='/data/german-dictionary-final-9651-20261209/';
const baseFor=id=>id.startsWith('de-kaikki-final-9651-20261209-')?FINAL:id.startsWith('de-kaikki-delta-20261209-')?THIRD:id.startsWith('de-kaikki-delta-')?DELTA:BASE;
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
 const notice=el('details');notice.append(el('summary','Quelle, Auswahl und Lizenz der 39.651 Erweiterungsstichwörter'),el('p','39.651 unterschiedliche Erweiterungsstichwörter; zusammen mit Kern und älterer Auswahl 40.000 unterschiedliche Stichwörter. Deutsches Wiktionary über Kaikki / Wiktextract. Erste Auswahl: 40.000, zweite Auswahl: 80.000, dritte Auswahl: 120.000, vierte Auswahl: 200.000 vollständige Quelldatensätze; spätere Bedeutungen und Wortarten fehlen möglicherweise. Übergrößen und nicht zugelassene Quelldatensätze wurden ausgeschlossen. Maschinell ausgewählt, nicht unabhängig sprachwissenschaftlich geprüft. Beispiele und Medien wurden nicht übernommen.'));
 const link=el('a','Namensnennung, Änderungen und Lizenz');link.href=BASE+'notice.html';notice.append(link);const deltaLink=el('a','Zusätzliche Auswahl: Namensnennung und Lizenz');deltaLink.href=DELTA+'notice.html';notice.append(deltaLink);const thirdLink=el('a','Dritte Auswahl: Namensnennung und Lizenz');thirdLink.href=THIRD+'notice.html';notice.append(thirdLink);const finalLink=el('a','Vierte Auswahl: Namensnennung und Lizenz');finalLink.href=FINAL+'notice.html';notice.append(finalLink);
 const results=el('div'),detail=el('section');root.append(el('h3','Weitere deutsche Wörterbucherklärungen'),status,notice,results,detail);
 const live=token=>active&&root.isConnected&&token===generation;
 const closeDetail=({restoreFocus=false,notify=true}={})=>{const id=detailId;detailId=null;detail.replaceChildren();if(restoreFocus&&id)results.querySelector(`[data-expanded-id="${id}"]`)?.focus();if(notify&&id)onDetailChange(false,null);};
 function show(record){closeDetail();detailId=record.id;const heading=el('h4',record.word);detail.append(heading);for(const entry of record.entries){const section=el('section');for(const sense of entry.senses){for(const gloss of sense.glosses)section.append(el('p',plain(gloss)));}line(section,'Wortart',[entry.sourcePos]);const forms=entry.forms||[];line(section,'Artikel',[...new Set(forms.filter(f=>f.tags?.includes('nominative')&&f.tags?.includes('singular')&&f.article).map(f=>f.article))]);line(section,'Plural',[...new Set(forms.filter(f=>f.tags?.includes('nominative')&&f.tags?.includes('plural')&&f.form&&!['-','–'].includes(f.form)).map(f=>f.form))]);const source=el('a','Quellartikel und Versionsgeschichte');source.href=entry.source.articleUrl;source.target='_blank';source.rel='noopener noreferrer';section.append(source);detail.append(section);}detail.append(el('p','CC BY-SA 4.0 · Auswahl und technische Neuordnung; unvollständiges Quellenfenster.'));const n=el('a','Quelle, Änderungen und vollständige Lizenz');n.href=baseFor(record.id)+'notice.html';detail.append(n);detail.tabIndex=-1;detail.focus({preventScroll:true});onDetailChange(true,record.id);
  const navHeight=document.querySelector('.site-header>nav')?.getBoundingClientRect().height||0;
  const bounds=heading.getBoundingClientRect();
  if(bounds.top<navHeight||bounds.bottom>window.innerHeight){
   detail.style.scrollMarginTop=`${Math.ceil(navHeight)+12}px`;
   detail.scrollIntoView({block:'start'});
  }
 }
 async function search(query){last=typeof query==='string'?query:'';const token=++generation;closeDetail();results.replaceChildren();if(!last.trim()){status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';return;}status.textContent='Zusätzliche Wörterbuchauswahl wird geprüft …';try{const found=await dictionary.lookup(last);if(!live(token))return;status.textContent=found.mode==='typo-suggestion'?`Ähnliche Schreibweisen: ${found.total} Stichwörter (keine Bestätigung der eingegebenen Schreibweise).`:`${found.total} Stichwörter in der zusätzlichen Auswahl; höchstens fünf werden angezeigt.`;if(!found.matches.length)results.append(el('p','Kein Artikel in dieser begrenzten Auswahl gefunden. Das bedeutet nicht, dass die Schreibweise falsch ist.'));for(const record of found.matches){const item=el('section');item.className='card stack';item.append(el('h4',record.word),el('p',plain(record.entries[0].senses[0].glosses[0])));if(![THIRD,FINAL].includes(baseFor(record.id))){if(record.word.toLocaleLowerCase('de')!==last.trim().toLocaleLowerCase('de'))item.append(el('p',found.mode==='typo-suggestion'?'Ähnliche Schreibweise: '+record.word:'Deklarierte Form oder Quellenverweis: „'+last+'“ → „'+record.word+'“.'));}else if(found.mode==='typo-suggestion')item.append(el('p','Ähnliche Schreibweise: '+record.word));else if(normalize(record.word)!==normalize(last)){const declared=record.entries.flatMap(e=>e.forms||[]).find(f=>typeof f.form==='string'&&normalize(f.form)===normalize(last));if(declared)item.append(el('p','Deklarierte Form: „'+declared.form+'“ → Grundwort „'+record.word+'“.'));}const open=button(record.word+' – weitere Bedeutungen und Quelle',()=>show(record));open.dataset.expandedId=record.id;item.append(open);results.append(item);}}catch(error){if(!live(token))return;status.textContent='Die zusätzliche Wörterbuchauswahl konnte nicht geladen oder geprüft werden. Der bisherige Kern bleibt verfügbar.';results.append(button('Zusätzliche Auswahl erneut laden',()=>{dictionary.clear();void search(last);}));}}
 return {search,closeDetail,clear(){generation++;closeDetail();results.replaceChildren();status.textContent='Suchbegriff eingeben und „Wort suchen“ wählen.';},dispose(){active=false;generation++;dictionary.clear();closeDetail({notify:false});root.replaceChildren();}};
}

const DELTA_PIN={"bytes": 1744490, "sha256": "8685dc4ee17de8dc5356249b30d2517d8dc4f9b6627f814908244fbf2465bcb2"};

const FINAL_PIN={"bytes":1517696,"sha256":"8f26e399ea46c0803255e98085b4130d7d9d314f326ad0beac36b055f271bf97"};

export function createCombinedDictionary({loads,indexPins}={}){
 const pins=indexPins||[PIN,DELTA_PIN];
 const thirdPin={"bytes":1723312,"sha256":"5bb506724e7a2dadc2197297180bf89245bcb4aa522465f3495c933977b1e50d"};
 const legacyOnly=loads&&indexPins&&loads.length===2&&indexPins.length===2;
 const reader=(base,i,indexPin,maxCachedShards)=>createDictionary({load:loads?.[i]||((path,max)=>boundedDictionaryLoad(path,max,base)),indexPin,maxCachedShards});
 const withFinal=!legacyOnly&&(!loads||loads.length>=4)&&(!indexPins||indexPins.length>=4);
 const inherited=[reader(BASE,0,pins[0],withFinal?1:2),reader(DELTA,1,pins[1],legacyOnly?2:1)];
 const third=legacyOnly?null:reader(THIRD,2,indexPins?pins[2]:thirdPin,1);
 const published=third?[...inherited,third]:inherited;
 const final=withFinal?reader(FINAL,3,indexPins?pins[3]:FINAL_PIN,1):null;
 const dictionaries=final?[...published,final]:published;
 return Object.freeze({async lookup(query,options={}){
  const exact={...options,fuzzy:false,preferNormalizedLemma:false};
  const ranked={...exact,preferNormalizedLemma:true};
  let found=await Promise.all(published.map(d=>d.lookup(query,d===third?ranked:exact)).concat(final?[final.lookup(query,ranked)]:[]));
  const finalExact=!!(final&&found[3].total);
  const thirdExact=!!(third&&found[2].total);
  if(finalExact||thirdExact){
   // An exact lemma can sit beyond the first five legacy alias candidates.
   found=await Promise.all(found.map((r,i)=>i<2&&r.total?inherited[i].lookup(query,ranked):r));
  }else if(!found.some(r=>r.total)&&options.fuzzy!==false){
   const fuzzy={...options,preferNormalizedLemma:false};
   found=await Promise.all(published.map(d=>d.lookup(query,fuzzy)));
   // New fuzzy suggestions are only a fallback; never displace published suggestions.
   if(final&&!found.some(r=>r.total))found.push(await final.lookup(query,fuzzy));
  }
  const unique=[...new Map(found.flatMap(r=>r.matches).map(r=>[r.word,r])).values()];
  const key=finalExact||thirdExact?normalize(query):null;
  const rank=w=>w===query?0:(finalExact||thirdExact)&&normalize(w)===key?1:2;
  unique.sort((a,b)=>rank(a.word)-rank(b.word)||(a.word<b.word?-1:a.word>b.word?1:0));
  const thirdContributes=third&&found[2].total>0;
  const limit=finalExact||thirdContributes?Math.min(5,Math.max(1,Number.isInteger(options.limit)?options.limit:5)):Math.min(5,options.limit||5);
  return {matches:unique.slice(0,limit),total:found.reduce((n,r)=>n+r.total,0),mode:found.some(r=>r.mode==='typo-suggestion')?'typo-suggestion':'exact-or-declared-form'};
 },clear(){for(const d of dictionaries)d.clear();},metrics:dictionaries.map(d=>d.metrics)});
}
