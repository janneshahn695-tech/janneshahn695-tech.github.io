// Local, bounded technical diagnostics. Never record messages or user values.
export class UserFacingError extends Error { constructor(message){super(message);this.name='UserFacingError';} }
const KEY='mein-alltag.diagnostics.v1',LIMIT=40;
const kinds=new Set(['Error','TypeError','RangeError','SyntaxError','ReferenceError','QuotaExceededError','AbortError','SecurityError','InvalidStateError','NotFoundError','UserFacingError']);
let memory=[],loaded=false;
function valid(row){return row&&typeof row.at==='string'&&Number.isFinite(Date.parse(row.at))&&typeof row.operation==='string'&&/^[a-z][a-z.]{0,63}$/.test(row.operation)&&kinds.has(row.kind)&&typeof row.frame==='string'&&/^(|(?:app|store|backup|feedback|modules\/[a-z-]+)\.(?:js|mjs):\d{1,8}:\d{1,8})$/.test(row.frame);}
export function readDiagnostics(){if(!loaded){loaded=true;try{const raw=JSON.parse(globalThis.sessionStorage?.getItem(KEY)||'[]');if(Array.isArray(raw))memory=raw.filter(valid).map(({at,operation,kind,frame})=>({at,operation,kind,frame})).slice(-LIMIT);}catch{}}return memory.map(row=>({...row}));}
export function reportError(error,operation='app.action'){
 try{const rawName=error?.name,kind=kinds.has(rawName)?rawName:'Error';let frame='';try{const stack=typeof error?.stack==='string'?error.stack.split('\n').slice(1).join('\n'):'';frame=stack.match(/\/(app|store|backup|feedback|modules\/[a-z-]+)\.(js|mjs):(\d{1,8}):(\d{1,8})/)?.slice(1).reduce((s,v,i)=>s+(i===1?'.':i>1?':':'')+v,'')||'';}catch{}
 const safeOperation=typeof operation==='string'&&/^[a-z][a-z.]{0,63}$/.test(operation)?operation:'app.action';memory=[...readDiagnostics(),{at:new Date().toISOString(),operation:safeOperation,kind,frame}].slice(-LIMIT);try{globalThis.sessionStorage?.setItem(KEY,JSON.stringify(memory));}catch{}
 }catch{} // Error reporting must never interrupt the user's task.
}
export function friendlyMessage(error,fallback='Das hat gerade nicht geklappt. Bitte versuchen Sie es noch einmal.'){
 return error instanceof UserFacingError ? error.message : fallback;
}
