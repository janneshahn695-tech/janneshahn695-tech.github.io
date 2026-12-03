import {createLookup,normalizeQuery} from './words-thesaurus-domain.mjs';
import {el,button,css} from './words-ui.js';
import {reportError} from '../feedback.js';

export const CORPUS_SHA256='c5a9a7e875e18eafffcec13ba0630f0b8207ba895c2a4806a2bd7981314a9631';
export const MAX_CORPUS_BYTES=8*1024*1024;
const DATA_URL=new URL('../data/thesaurus/groups.json',import.meta.url).href;
// Shared per module version. A disposed view never cancels another view's load.
export function createCorpusLoader({fetchImpl=(...args)=>fetch(...args),cryptoImpl=globalThis.crypto,timeoutMs=15000}={}) {
  let pending=null;
  async function readCorpus(signal) {
    const response=await fetchImpl(DATA_URL,{signal,redirect:'error',credentials:'same-origin'});
    if(!response.ok||response.redirected||response.url&&response.url!==DATA_URL)throw new Error('Corpus response rejected');
    const declared=response.headers.get('content-length');
    if(declared!==null&&(!/^\d+$/.test(declared)||Number(declared)>MAX_CORPUS_BYTES))throw new RangeError('Corpus body limit');
    if(!response.body)throw new TypeError('Corpus stream missing');
    const reader=response.body.getReader(),chunks=[];let size=0;
    try {
      while(true){const {done,value}=await reader.read();if(done)break;
        if(!(value instanceof Uint8Array)||(size+=value.byteLength)>MAX_CORPUS_BYTES)throw new RangeError('Corpus body limit');
        chunks.push(value);
      }
    } catch(error){try{await reader.cancel();}catch{}throw error;}finally{reader.releaseLock();}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    const digest=Array.from(new Uint8Array(await cryptoImpl.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
    if(digest!==CORPUS_SHA256)throw new Error('Corpus integrity mismatch');
    const dataset=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
    if(!dataset||Object.keys(dataset).sort().join(',')!=='groups,header,schemaVersion'||dataset.schemaVersion!==1||typeof dataset.header!=='string'||!Array.isArray(dataset.groups)||dataset.groups.length!==48560)throw new TypeError('Corpus schema rejected');
    const lookup=createLookup(dataset,{terminalAliases:true});
    // Build once, before publishing the verified cache; no partial index escapes.
    lookup.lookup('Atomspaltung');
    return lookup;
  }
  return function load() {
    if(pending)return pending;
    const controller=new AbortController();let timer;
    const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(new Error('Corpus deadline'));},timeoutMs);});
    const work=Promise.race([readCorpus(controller.signal),deadline]).finally(()=>clearTimeout(timer));
    pending=work.catch(error=>{pending=null;throw error;});
    return pending;
  };
}
const loadCorpus=createCorpusLoader();

export function mountThesaurus(panel,originalRoot=panel) {
  css('words-thesaurus');panel.classList.add('words-thesaurus');panel.setAttribute('aria-label','Ähnliche Wörter aus OpenThesaurus');
  let active=true,generation=0;
  const current=token=>active&&token===generation&&originalRoot.isConnected&&panel.isConnected;
  function clear(){generation++;panel.replaceChildren();panel.hidden=true;}
  function sourceDetails(){
    const info=el('details',null,'thesaurus-source');
    info.append(el('summary','Quelle: OpenThesaurus · CC BY-SA 4.0 · gruppiert, mit Suchanpassung'));
    info.append(el('p','OpenThesaurus / openthesaurus.de — Copyright (C) 2003-2025 Daniel Naber (naber at danielnaber de). Weitere Beitragende sind im vorliegenden Text-Export nicht einzeln ausgewiesen.'));
    info.append(el('p','Exportstand: 30.10.2026, 23:20 Uhr (Zeitzone im Export nicht angegeben). Heruntergeladen am 31.10.2026 (UTC).'));
    info.append(el('p','Änderungen: verlustfreie Umwandlung in gruppiertes JSON. Reihenfolge, Schreibweisen, Leerzeichen und Quellenkopf einschließlich des ursprünglichen LGPL-Hinweises bleiben erhalten. Die beiliegende Lizenz erlaubt die Wahl; hier gilt für die Daten CC BY-SA 4.0. Für die Suche werden Groß-/Kleinschreibung und Randabstände vereinheitlicht. Ein abschließender Klammerzusatz kann beim Suchen entfallen; die Anzeige behält ihn.'));
    const links=el('ul');
    for(const [label,url] of [
      ['Herausgeber: OpenThesaurus','https://www.openthesaurus.de'],
      ['Originaler Text-Export','https://www.openthesaurus.de/export/OpenThesaurus-Textversion.zip'],
      ['Lizenzauswahl beim Herausgeber','https://www.openthesaurus.de/about/download'],
      ['CC BY-SA 4.0 – Lizenztext','https://creativecommons.org/licenses/by-sa/4.0/legalcode.de'],
      ['Vollständige mitgelieferte Lizenz','/data/thesaurus/LICENSE.txt'],
      ['Lokaler Datensatz','/data/thesaurus/groups.json'],
      ['Lokale Quellen- und Änderungsangaben','/data/thesaurus/attribution.json']
    ]){const li=el('li'),a=el('a',label);a.href=url;if(url.startsWith('https:'))a.rel='noreferrer';li.append(a);links.append(li);}
    info.append(links,el('p','Ohne Gewähr für Vollständigkeit oder Eignung im Einzelfall. Gruppen sind keine Definitionen, Bedeutungsnummern oder Zusage allgemeiner Austauschbarkeit. Diese lokale Suche sendet keine Suchwörter ins Internet.'));
    return info;
  }
  function shell(query){
    panel.hidden=false;const status=el('p','Ähnliche Wörter werden lokal geladen …','notice');status.setAttribute('role','status');
    panel.replaceChildren(el('h3',`Ähnliche Wörter zu „${query}“`),el('p','Aus OpenThesaurus, getrennt vom eigenen Kernlexikon. Ausdrücke hängen vom Zusammenhang ab und sind nicht immer austauschbar.'),status);
    return status;
  }
  async function search(query,{restoreResultFocus=false}={}){
    const token=++generation,key=normalizeQuery(query);
    if(key===null){clear();return;}
    if(!current(token))return;
    const status=shell(query),restoreAnchor=restoreResultFocus?document.activeElement:null;
    try{
      const lookup=await loadCorpus();
      if(!current(token))return;
      let limit=3;
      const list=el('div',null,'stack'),more=el('div');
      const paint=(restoreMoreFocus=false)=>{
        if(!current(token))return;
        const result=lookup.lookup(query,{limit});
        status.textContent=result.totalGroups?`${result.groups.length} von ${result.totalGroups} Quellgruppen. Jede Gruppe bleibt für sich.`:'Keine passende Gruppe in dieser Quelle gefunden. Das bedeutet nicht, dass das Wort falsch ist oder keine ähnlichen Ausdrücke hat.';
        list.replaceChildren();more.replaceChildren();
        result.groups.forEach((group,index)=>{
          const card=el('section',null,'card stack');card.append(el('h4',`Quellgruppe ${index+1}`));
          const entries=el('ul');let shown=0;
          const count=el('p',null,'muted');
          const next=button('Mehr Ausdrücke zeigen',()=>showEntries(),true);
          function showEntries(){if(!current(token))return;const restoreCountFocus=document.activeElement===next;const end=Math.min(shown+12,group.entries.length);for(;shown<end;shown++)entries.append(el('li',group.entries[shown]));count.textContent=`${shown} von ${group.entries.length} Ausdrücken dieser Gruppe`;next.hidden=shown===group.entries.length;if(restoreCountFocus&&next.hidden){count.tabIndex=-1;count.focus({preventScroll:true});count.scrollIntoView({block:'center'});}}
          showEntries();card.append(entries,count,next);list.append(card);
        });
        if(result.truncated){const loadMore=button('Mehr Quellgruppen zeigen',()=>{const restore=document.activeElement===loadMore;limit=Math.min(100,limit+3);paint(restore);},true);more.append(loadMore);if(restoreMoreFocus){loadMore.focus({preventScroll:true});loadMore.scrollIntoView({block:'center'});}}
      };
      panel.append(list,more,sourceDetails());paint();
      if(restoreResultFocus&&document.activeElement===restoreAnchor){status.tabIndex=-1;status.focus({preventScroll:true});status.scrollIntoView({block:'center'});}
    }catch(error){
      if(!current(token))return;
      reportError(error,'words.thesaurus.load');
      status.textContent='Die lokalen ähnlichen Wörter konnten nicht geladen werden. Das eigene Kernlexikon bleibt nutzbar.';
      const retry=button('Ähnliche Wörter erneut laden',()=>{const restoreResultFocus=document.activeElement===retry;if(current(token))void search(query,{restoreResultFocus});},true);
      panel.append(retry,sourceDetails());
    }
  }
  clear();return {search,clear,dispose(){active=false;clear();}};
}
