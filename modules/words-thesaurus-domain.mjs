// Pure staging prototype: no imports, storage, DOM, network or module-level corpus.
const BAD = /[\p{Cc}\p{Cf}\p{Cs}]/u;
export function normalizeQuery(value) {
  if (typeof value !== 'string' || value.length > 100 || BAD.test(value)) return null;
  const key = value.normalize('NFKC').trim().toLocaleLowerCase('de');
  return key && key.length <= 100 && !BAD.test(key) ? key : null;
}
const normalizeLabel = value => value.normalize('NFKC').trim().toLocaleLowerCase('de');
export function createLookup(dataset, {terminalAliases = false} = {}) {
  if (!dataset || dataset.schemaVersion !== 1 || typeof dataset.header !== 'string' || !Array.isArray(dataset.groups)) throw new TypeError('Unsupported staging dataset');
  const ids = new Set();
  const groups = Object.freeze(dataset.groups.map((g,i) => {
    if (!g || g.id !== `OT:L${g.lineNumber}` || !Number.isSafeInteger(g.lineNumber) || g.lineNumber < 1 || ids.has(g.id) || (i && dataset.groups[i-1].lineNumber >= g.lineNumber) || !Array.isArray(g.entries) || g.entries.length < 2 || !['','\n','\r\n'].includes(g.eol) || g.entries.some(s => typeof s !== 'string' || !s.trim() || BAD.test(s) || s.includes(';'))) throw new TypeError('Invalid source group');
    ids.add(g.id);
    return Object.freeze({id:g.id,lineNumber:g.lineNumber,entries:Object.freeze([...g.entries]),eol:g.eol});
  }));
  let index = null, indexBuilds = 0;
  function ensureIndex() {
    if (index) return;
    index = new Map(); indexBuilds++;
    for (let i=0;i<groups.length;i++) {
      const keys = new Set(groups[i].entries.map(normalizeLabel));
      if (terminalAliases === true) for (const label of groups[i].entries) {
        // One terminal, ASCII-space-separated, non-nested parenthesis suffix only.
        // This is a search key, never an asserted sense, morphology or new entry.
        const alias=label.trim().replace(/ +\([^()]*\)$/u,'');
        if (alias.trim()) keys.add(normalizeLabel(alias));
      }
      for (const key of keys) {
        if (!index.has(key)) index.set(key,[]);
        index.get(key).push(i);
      }
    }
  }
  return Object.freeze({
    stats: () => Object.freeze({sourceGroups:groups.length,indexBuilds,indexKeys:index?.size ?? 0}),
    lookup(query, options) {
      const key=normalizeQuery(query);
      if (key === null) return {status:'invalid-query',normalizedQuery:null,groups:[],totalGroups:0,truncated:false};
      const limit = Number.isInteger(options?.limit) && options.limit >= 1 && options.limit <= 100 ? options.limit : 20;
      ensureIndex();
      const positions=index.get(key) || [];
      return {status:positions.length?'ok':'not-found',normalizedQuery:key,groups:positions.slice(0,limit).map(i=>groups[i]),totalGroups:positions.length,truncated:positions.length>limit};
    },
  });
}
