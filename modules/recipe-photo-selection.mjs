// No catalogue/backup fields are replaced. Restored or edited records must match
// the exact source/rights binding of the build-admitted variant, otherwise original.
export function renditionFor(record,map){
 const m=record?.media,e=map?.[record?.id+':'+m?.sha256];
 return e&&m?.type==='licensed-photo'&&e.id===record.id&&e.sourceId===record.sourceId&&JSON.stringify(e.media)===JSON.stringify(m)&&JSON.stringify(e.rights)===JSON.stringify(record.rights)?e:null;
}
