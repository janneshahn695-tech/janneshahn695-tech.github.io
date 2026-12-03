import {el} from './words-ui.js';
export async function mount(root){
 root.append(el('h1','Über die App / Lizenzen'),el('p','Mein Alltag ist ohne Anmeldung und Werbung nutzbar. Persönliche Eingaben bleiben im Browser auf dem jeweiligen Gerät. Ein Wechsel der Internetadresse übernimmt diese Daten nicht automatisch.'));
 const words=el('section',null,'card stack');words.append(el('h2','Wörter und Bedeutungen'),el('p','Eigene Erklärungen, OpenThesaurus und deutschsprachiges Wiktionary werden als getrennte Quellen angezeigt. Die jeweiligen Quellen, Änderungen und Lizenzen sind an den Suchergebnissen zugänglich.'));
 for(const [text,href] of [['Wiktionary: Namensnennung und Änderungen','/data/german-dictionary-attribution.txt'],['Creative Commons BY-SA 4.0: vollständiger Lizenztext','/data/cc-by-sa-4.0-de.txt']]){const a=el('a',text,'button secondary');a.href=href;words.append(a);}root.append(words);
 const decor=el('details',null,'card stack');decor.append(el('summary','Deko: Quellen und Bildrechte'));const list=el('div',null,'stack');decor.append(list);root.append(decor);
 try{
  const response=await fetch('/data/decor.json');if(!response.ok)throw Error('catalog unavailable');const rows=await response.json();if(!Array.isArray(rows)||rows.length>300)throw Error('invalid catalog');if(!root.isConnected)return;
  for(const item of rows){const section=el('section',null,'stack');section.append(el('h2',item.title),el('p',item.rights?.attribution||'Eigene Anleitung und Darstellung für Mein Alltag.'));if(item.media?.type==='ai-generated-photo')section.append(el('p','Die Abbildungen wurden mit KI erzeugt. Sie sind keine aufgenommenen Fotos.'));list.append(section);}
 }catch{if(root.isConnected)list.append(el('p','Die Quellenangaben konnten gerade nicht geladen werden. Bitte öffne diese Seite noch einmal.','notice'));}
}
