import {generatedRecipeImage} from './generated-recipe-images.mjs';
import renditions from './recipe-renditions.mjs';
import {renditionFor} from './recipe-photo-selection.mjs';
import {validateCatalog} from './recipes-core.mjs';
// Small DOM helpers shared only by the two catalog modules.
export function el(tag,text='',className='') {const n=document.createElement(tag);if(text)n.textContent=text;if(className)n.className=className;return n;}
export function button(text,run,className='button') {const b=el('button',text,className);b.type='button';b.addEventListener('click',run);return b;}
export function field(label,node) {const box=el('label','','field');box.append(el('span',label),node);return box;}
export function css() {if(!document.querySelector('link[data-catalog-style]')){const l=el('link');l.rel='stylesheet';l.href='/modules/recipes.css';l.dataset.catalogStyle='true';document.head.append(l);}}
export function focusTitle(root) {const h=root.querySelector('h2');if(h){h.tabIndex=-1;h.focus();}}
export function action(ctx,run) {return async event=>{const target=event?.currentTarget; if(target?.tagName==='BUTTON')target.disabled=true;try{await run(event);}catch(error){ctx.reportError?.(error,'catalog.save');ctx.announce('Das konnte nicht gespeichert werden. Bitte noch einmal versuchen.');}finally{if(target?.isConnected&&target.tagName==='BUTTON')target.disabled=false;}};}
export function creditLink(label,url) {const box=el('p');const a=el('a',label);a.href=url;a.rel='nofollow noopener';box.append(a,el('span',` ${url}`,'credit-url'));return box;}
export function photo(record) {
 const figure=el('figure','','recipe-photo');
 const generated=generatedRecipeImage(record);
 if(generated){
  const img=el('img');img.src=generated.src;img.alt=generated.alt;img.loading='lazy';img.decoding='async';img.width=1536;img.height=1024;
  const caption=el('figcaption','','generated-image-credit');caption.append(el('span','KI-generierter Serviervorschlag','ai-image-label'));
  const notes=el('details');notes.append(el('summary','Über dieses Bild'),el('p','Dieses Bild wurde mit KI erstellt. Es zeigt eine mögliche Anrichtung, kein Foto eines nachgekochten Gerichts. Das tatsächliche Ergebnis kann anders aussehen.'));
  caption.append(notes);figure.append(img,caption);return figure;
 }
 if(record.media.type!=='licensed-photo'){figure.append(el('p',record.media.notice,'muted'));return figure;}
 const m=record.media,img=el('img');img.src=m.src;img.alt=m.alt;img.loading='lazy';img.decoding='async';
 const variant=renditionFor(record,renditions);let image=img;
 if(variant){image=el('picture');const source=el('source');source.type=variant.rendition.type;source.srcset=variant.rendition.src;image.append(source,img);}
 const caption=el('figcaption');caption.append(el('span',m.creator,'photo-creator'));
 const sourceLink=el('a','Bildquelle');sourceLink.href=m.fileUrl;sourceLink.rel='nofollow noopener';
 const licenseLink=el('a','CC BY-SA 3.0 Deutschland');licenseLink.href=m.licenseUrl;licenseLink.rel='nofollow noopener';
 caption.append(sourceLink,licenseLink);
 const notes=el('details');notes.append(el('summary',variant?'Bildhinweise und Bearbeitung':'Bildhinweise'),el('p',m.title),el('p',m.changes));
 if(variant)notes.append(el('p',variant.changes,'photo-rendition-change'));
 caption.append(notes);figure.append(image,caption);return figure;
}
export function info(record) {const d=el('details');d.append(el('summary','Quelle, Rechte und Prüfstand'));d.append(el('p',record.rights.attribution),el('p',`Herkunft: ${record.sourceId}. Rechteklasse: ${record.rights.license}.`));if(record.rights.mediaOrigin)d.append(el('p',`Bildherkunft: ${record.rights.mediaOrigin==='ai-generated'?'KI-generiert':record.rights.mediaOrigin}.`));if(record.rights.copyrightStatus)d.append(el('p',record.rights.copyrightStatus));d.append(el('p',record.review.scope),el('p',`Redaktioneller Stand: ${record.review.reviewedOn}. Nicht praktisch erprobt. Keine unabhängige Prüfung.`));if(record.quantityMode==='source-literal'){const r=record.rights;d.append(creditLink(record.title+' — Koch-Wiki',r.articleUrl),creditLink('Beitragende: Versionsgeschichte',r.historyUrl),el('p','Die Versionsgeschichte ist nur verlinkt; ihre Inhalte und eine vollständige Autorenliste wurden nicht abgerufen oder überprüft.'),creditLink('Rezept und Bearbeitung: CC BY-SA 3.0 Unported',r.licenseUrl),el('p','Änderungen: '+r.changes),el('p',r.notices),creditLink('Quell-Lizenzbestimmungen und Impressum','https://www.kochwiki.org/wiki/Koch-Wiki:Lizenzbestimmungen'));}return d;}
export async function loadCatalog(kind,ctx) {
 if(!['recipes','decor'].includes(kind))throw new Error('Unbekannter Katalog');
 function valid(pack){return pack&&Array.isArray(pack.sources)&&pack.sources.every(s=>s&&typeof s==='object')&&validateCatalog(pack.rows,kind,pack.sources).length===0;}
 try {
  const request=async url=>{const response=await fetch(url);if(!response.ok)throw new Error('Katalog nicht erreichbar');return response.json();};
  const [rows,sources]=await Promise.all([request(`/data/${kind}.json`),request('/data/recipes-sources.json')]);
  if(!valid({rows,sources}))throw new Error('Katalogprüfung fehlgeschlagen');
  try{await ctx.store.set(`catalog.${kind}.cache`,{rows,sources});}catch{ctx.announce('Inhalte sind sichtbar, konnten aber nicht für offline gespeichert werden.');}
  return rows;
 } catch(e) {
  const cached=await ctx.store.get(`catalog.${kind}.cache`,null);
  if(valid(cached)){ctx.announce('Gespeicherte Inhalte werden angezeigt.');return cached.rows;}
  throw e;
 }
}
export function errorView(root) {root.replaceChildren(el('h2','Inhalte gerade nicht verfügbar'),el('p','Bitte öffne diesen Bereich noch einmal, wenn eine Verbindung besteht. Bereits geladene Inhalte sind danach offline verfügbar.'));}
