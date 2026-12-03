function locationAt(text,index){
  const before=text.slice(0,index),lastBreak=before.lastIndexOf('\n');
  return {line:(before.match(/\n/g)?.length??0)+1,column:index-(lastBreak<0?-1:lastBreak)};
}

export function findTextCorrections(value){
  const text=String(value),suggestions=[],occupied=[];
  const add=(kind,index,length,replacement,message,locationIndex=index)=>{
    const end=index+length;
    if(occupied.some(range=>index<range.end&&end>range.start))return;
    occupied.push({start:index,end});
    const location=locationAt(text,locationIndex);
    suggestions.push({id:`${kind}:${index}:${length}`,kind,index,length,original:text.slice(index,end),replacement,message,...location});
  };
  for(const match of text.matchAll(/[ \t]+(?=[,.;:!?])/g))add('space-before-punctuation',match.index,match[0].length,'','Leerzeichen vor dem Satzzeichen entfernen.');
  for(const match of text.matchAll(/[ \t]{2,}/g))add('repeated-space',match.index,match[0].length,' ','Mehrere Leerzeichen durch ein Leerzeichen ersetzen.');
  for(const match of text.matchAll(/\n{3,}/g))add('blank-lines',match.index,match[0].length,'\n\n','Mehr als eine Leerzeile auf eine Leerzeile verkürzen.',match.index+1);
  return suggestions.sort((a,b)=>a.index-b.index||a.kind.localeCompare(b.kind));
}

export function applyTextCorrection(value,suggestion){
  const text=String(value);
  if(!suggestion||!Number.isInteger(suggestion.index)||!Number.isInteger(suggestion.length))return null;
  if(text.slice(suggestion.index,suggestion.index+suggestion.length)!==suggestion.original)return null;
  return text.slice(0,suggestion.index)+suggestion.replacement+text.slice(suggestion.index+suggestion.length);
}
