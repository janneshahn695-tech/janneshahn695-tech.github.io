// Pure asynchronous consumer: no request occurs until lookup(). No DOM/storage writes.
export const normalize = s => s.trim().normalize('NFC').toLowerCase();
const near = (a,b) => {
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0,j=0,n=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++n>1)return false;
  if(a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2;continue;}
  if(a.length>=b.length)i++;if(b.length>=a.length)j++;
 }
 return n+(i<a.length||j<b.length?1:0)<=1;
};
export function createDictionary({load,indexPin,maxCachedShards=4}) {
 if(typeof load!=='function'||!indexPin||!Number.isInteger(indexPin.bytes)||indexPin.bytes>2*1024*1024||!/^[a-f0-9]{64}$/.test(indexPin.sha256))throw new TypeError('pinned bounded index required');
 maxCachedShards=Math.min(4,Math.max(1,maxCachedShards));
 let indexPromise;const cache=new Map();const metrics={bodyBytes:0,requests:0};
 async function read(path,pin,max){
  const b=await load(path,max);if(!(b instanceof Uint8Array)||b.byteLength!==pin.bytes||b.byteLength>max)throw new Error('body length');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==pin.sha256)throw new Error('body integrity');
  metrics.bodyBytes+=b.byteLength;metrics.requests++;return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));
 }
 async function index(){
  if(!indexPromise)indexPromise=read('index.json',indexPin,2*1024*1024).then(x=>{
   if(x.schemaVersion!==2||x.count!==Object.keys(x.locations).length||x.count>10000||!Array.isArray(x.shards))throw new Error('index schema');
   for(const s of x.shards)if(!/^shards\/\d{4}\.json$/.test(s.path)||s.bytes>65536||!/^[a-f0-9]{64}$/.test(s.sha256))throw new Error('shard schema');
   return x;
  }).catch(e=>{indexPromise=undefined;throw e;});return indexPromise;
 }
 async function shard(idx,path){
  if(cache.has(path)){const x=cache.get(path);cache.delete(path);cache.set(path,x);return x;}
  const pin=idx.shards.find(s=>s.path===path);if(!pin)throw new Error('unadmitted shard');
  const x=await read(path,pin,65536);cache.set(path,x);while(cache.size>maxCachedShards)cache.delete(cache.keys().next().value);return x;
 }
 return Object.freeze({metrics,async lookup(query,{limit=5,fuzzy=true,preferNormalizedLemma=false}={}){
  if(typeof query!=='string'||query.length>100||/[\u0000-\u001f\u007f]/.test(query))return {matches:[],total:0,mode:'invalid'};
  const q=normalize(query);if(!q)return {matches:[],total:0,mode:'empty'};
  limit=Math.min(5,Math.max(1,Number.isInteger(limit)?limit:5));const idx=await index();
  let words=Object.hasOwn(idx.aliases,q)?idx.aliases[q]:[];if(!Array.isArray(words))throw new Error('alias schema');let mode='exact-or-declared-form';
  if(!words.length&&fuzzy&&q.length>=3){words=Object.keys(idx.locations).filter(w=>near(q,normalize(w)));mode='typo-suggestion';}
  const historical=(a,b)=>(a===query?-1:b===query?1:a<b?-1:a>b?1:0);
  const lemmaRank=w=>w===query?0:normalize(w)===q?1:2;
  const compare=preferNormalizedLemma&&mode==='exact-or-declared-form'?(a,b)=>lemmaRank(a)-lemmaRank(b)||historical(a,b):historical;
  words=[...new Set(words)].sort(compare);const total=words.length;const matches=[];
  for(const w of words.slice(0,limit)){const body=await shard(idx,idx.locations[w]);if(!Object.hasOwn(body,w)||!body[w].entries?.length)throw new Error('missing headword');matches.push(body[w]);}
  return {matches,total,mode,datasetId:idx.datasetId};
 },clear(){cache.clear();indexPromise=undefined;}});
}
