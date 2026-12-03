// Generated serving illustrations are separate from licensed photographs and recipe facts.
// This catalogue contains only actually generated, visually inspected local assets.
const illustrations=Object.freeze({
 'apfel-haferbrei':Object.freeze({
  src:'/media/generated/apfel-haferbrei-20261102.jpg',
  alt:'KI-Darstellung von warmem Apfel-Haferbrei mit kleinen Apfelwürfeln',
  model:'gpt-image-2-medium',
  generationRequestId:'c3542d31-f461-46c1-966b-dec52e3a56e4',
  ingredients:[
   {id:'i0',amount:100,unit:'g',name:'Haferflocken'},
   {id:'i1',amount:400,unit:'ml',name:'Haferdrink'},
   {id:'i2',amount:200,unit:'g',name:'Apfel, entkernt'},
   {id:'i3',amount:0.5,unit:'TL',name:'Zimt'}
  ]
 })
});
export function generatedRecipeImage(record){
 if(!record||record.sourceId!=='mein-alltag-original'||record.quantityMode==='source-literal'||record.media?.type!=='none')return null;
 const image=illustrations[record.id];
 if(!image||JSON.stringify(record.ingredients)!==JSON.stringify(image.ingredients))return null;
 return image;
}
