// Explicit single-text download only. Never reads or writes app storage.
export function requestTextDownload(text,env=globalThis){
  // Blob/TextEncoder replace unpaired UTF-16 surrogates. Reject instead of
  // silently exporting a different body; valid surrogate pairs remain intact.
  if(typeof text!=='string')return {ok:false,reason:'invalid-unicode'};
  for(let i=0;i<text.length;i++){
    const code=text.charCodeAt(i);
    if(code>=0xd800&&code<=0xdbff){
      const next=text.charCodeAt(++i);
      if(!(next>=0xdc00&&next<=0xdfff))return {ok:false,reason:'invalid-unicode'};
    }else if(code>=0xdc00&&code<=0xdfff)return {ok:false,reason:'invalid-unicode'};
  }
  let anchor,url,timer,requested=false;
  const revoke=()=>{if(url){const value=url;url=null;try{env.URL.revokeObjectURL(value);}catch{}}};
  try{
    if(typeof env.Blob!=='function'||typeof env.TextEncoder!=='function'||
       typeof env.URL?.createObjectURL!=='function'||typeof env.URL?.revokeObjectURL!=='function'||
       typeof env.setTimeout!=='function'||typeof env.clearTimeout!=='function')throw Error('unsupported');
    anchor=env.document.createElement('a');
    if(!('download' in anchor)||!env.document.body)throw Error('unsupported');
    // Bytes avoid Blob's optional native newline conversion; no BOM or suffix.
    const blob=new env.Blob([new env.TextEncoder().encode(text)],{type:'text/plain;charset=utf-8'});
    url=env.URL.createObjectURL(blob);anchor.href=url;anchor.download='mein-text.txt';
    env.document.body.append(anchor);
    // Leave the object URL alive for the browser's asynchronous handoff. Set up
    // cleanup before click so scheduling failure cannot claim a requested file.
    timer=env.setTimeout(revoke,60000);
    anchor.click();requested=true;
    return {ok:true};
  }catch{return {ok:false,reason:'handoff'};}
  finally{
    try{anchor?.remove();}catch{}
    if(!requested){if(timer!==undefined)try{env.clearTimeout(timer);}catch{}revoke();}
  }
}
