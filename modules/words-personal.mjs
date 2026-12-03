import {el,button,field} from './words-ui.js';
import {PERSONAL_WORDS_KEY,validPersonalWords} from './words-personal-state.mjs';
const empty=()=>({version:1,items:[]});
const validText=(value,max)=>typeof value==='string'&&value.length>0&&value.length<=max&&value.trim().length>0;
const normalize=value=>String(value??'').normalize('NFKC').trim().toLocaleLowerCase('de');
const displayWord=value=>String(value).normalize('NFKC').trim();

export async function mountPersonalWords(root,ctx){
  let active=true,data=empty(),readFailure=false,selectedId=null;
  const disclosure=el('details',null,'stack personal-words');
  disclosure.append(el('summary','Meine eigenen Wörter'));
  const intro=el('p','Eigene Wörter und Erklärungen bleiben nur in dieser App auf diesem Gerät. Deine Eingaben werden nicht automatisch umgeschrieben.');
  const status=el('p','', 'notice');status.setAttribute('role','status');
  const actions=el('div',null,'row');
  const add=button('＋ Eigenes Wort anlegen',()=>openEditor(null));
  const search=el('input');search.type='search';search.maxLength=100;search.autocomplete='off';
  const searchField=field('Eigene Wörter durchsuchen',search);
  const results=el('div',null,'stack');
  const view=el('section',null,'stack personal-word-view');view.setAttribute('aria-label','Bereich für eigenes Wort');
  actions.append(add);disclosure.append(intro,status,actions,searchField,results,view);root.append(disclosure);
  const say=message=>{if(!active)return;status.textContent=message;ctx.announce?.(message);};
  function itemsForQuery(){const needle=normalize(search.value);return needle?data.items.filter(item=>normalize(item.word).includes(needle)||normalize(item.meaning).includes(needle)):data.items;}
  function renderList({focusId=null}={}){
    const items=itemsForQuery();results.replaceChildren(el('h3',search.value?`${items.length} ${items.length===1?'eigenes Wort gefunden.':'eigene Wörter gefunden.'}`:`${data.items.length} ${data.items.length===1?'eigenes Wort':'eigene Wörter'}`));
    if(!items.length){results.append(el('p',search.value?'Kein eigenes Wort passt zu dieser Suche.':'Du hast noch kein eigenes Wort angelegt.'));return;}
    const list=el('div',null,'grid');
    for(const item of items){const open=button(`${displayWord(item.word)} – eigenes Wort öffnen`,()=>openDetail(item.id));open.dataset.personalWordId=item.id;list.append(open);}
    results.append(list);
    if(focusId){const target=results.querySelector(`[data-personal-word-id="${CSS.escape(focusId)}"]`);target?.focus({preventScroll:true});}
  }
  function openDetail(id){
    const item=data.items.find(row=>row.id===id);if(!item)return renderList();selectedId=id;
    const heading=el('h3',displayWord(item.word));const meaning=el('p',item.meaning,'personal-word-literal');
    const edit=button('Eigenes Wort bearbeiten',()=>openEditor(id),true);
    const remove=button('Eigenes Wort löschen',()=>confirmDelete(id),true);
    view.replaceChildren(heading,meaning,edit,remove);view.tabIndex=-1;view.focus({preventScroll:true});view.scrollIntoView({block:'nearest'});
  }
  function openEditor(id){
    if(readFailure)return say('Eigene Wörter konnten nicht sicher gelesen werden. Deshalb bleibt Bearbeiten gesperrt.');
    const current=id?data.items.find(item=>item.id===id):null;if(id&&!current)return renderList();selectedId=id;
    const title=el('h3',current?'Eigenes Wort bearbeiten':'Eigenes Wort anlegen');
    const word=el('input');word.maxLength=120;word.value=current?.word??'';
    const meaning=el('textarea');meaning.maxLength=4000;meaning.rows=7;meaning.value=current?.meaning??'';
    const save=button(current?'Änderungen speichern':'Eigenes Wort speichern',async()=>{
      const nextWord=word.value,nextMeaning=meaning.value;
      if(!validText(nextWord,120)||!validText(nextMeaning,4000)){say('Bitte Wort und eigene Erklärung vollständig eingeben.');return;}
      save.disabled=true;
      try{
        const result=await ctx.store.atomic([PERSONAL_WORDS_KEY],state=>{
          const prior=state[PERSONAL_WORDS_KEY]??empty();if(!validPersonalWords(prior))throw new Error('Ungültige gespeicherte eigene Wörter.');
          let items;
          if(current){const persisted=prior.items.find(item=>item.id===current.id);if(!persisted||persisted.word!==current.word||persisted.meaning!==current.meaning)throw new Error('Das eigene Wort wurde inzwischen geändert. Bitte neu öffnen.');items=prior.items.map(item=>item.id===current.id?{id:item.id,word:nextWord,meaning:nextMeaning}:item);}
          else {if(prior.items.length>=100)throw new Error('Höchstens 100 eigene Wörter sind möglich.');items=[...prior.items,{id:`personal-${crypto.randomUUID()}`,word:nextWord,meaning:nextMeaning}];}
          return {[PERSONAL_WORDS_KEY]:{version:1,items}};
        });
        if(!active)return;data=result[PERSONAL_WORDS_KEY];const saved=current?current.id:data.items.at(-1).id;search.value='';renderList();openDetail(saved);say(current?'Änderungen gespeichert.':'Eigenes Wort gespeichert.');
      }catch(error){say(error?.message||'Das eigene Wort konnte nicht gespeichert werden.');}finally{save.disabled=false;}
    });
    const cancel=button('Abbrechen',()=>current?openDetail(current.id):(view.replaceChildren(),renderList()),true);
    view.replaceChildren(title,field('Eigenes Wort',word),field('Meine Erklärung',meaning),save,cancel);word.focus({preventScroll:true});view.scrollIntoView({block:'nearest'});
  }
  function confirmDelete(id){
    const item=data.items.find(row=>row.id===id);if(!item)return renderList();
    const confirm=button('Löschen bestätigen',async()=>{confirm.disabled=true;try{const result=await ctx.store.atomic([PERSONAL_WORDS_KEY],state=>{const prior=state[PERSONAL_WORDS_KEY]??empty();const persisted=validPersonalWords(prior)?prior.items.find(row=>row.id===id):null;if(!persisted||persisted.word!==item.word||persisted.meaning!==item.meaning)throw new Error('Das eigene Wort wurde inzwischen geändert. Bitte neu öffnen.');return {[PERSONAL_WORDS_KEY]:{version:1,items:prior.items.filter(row=>row.id!==id)}};});if(!active)return;data=result[PERSONAL_WORDS_KEY];selectedId=null;view.replaceChildren();renderList();say('Eigenes Wort gelöscht.');add.focus({preventScroll:true});}catch(error){say(error?.message||'Das eigene Wort konnte nicht gelöscht werden.');confirm.disabled=false;}});
    const cancel=button('Abbrechen',()=>openDetail(id),true);
    view.replaceChildren(el('h3',displayWord(item.word)),el('p','Dieses eigene Wort wirklich löschen?'),confirm,cancel);confirm.focus({preventScroll:true});
  }
  search.addEventListener('input',()=>{selectedId=null;view.replaceChildren();renderList();});
  try{const loaded=await ctx.store.get(PERSONAL_WORDS_KEY,empty());if(!validPersonalWords(loaded))throw new Error('invalid');data=loaded;}
  catch{readFailure=true;add.disabled=true;search.disabled=true;say('Eigene Wörter konnten nicht sicher gelesen werden. Die vorhandenen Daten werden nicht überschrieben.');}
  if(active)renderList();
  return()=>{active=false;selectedId=null;};
}
