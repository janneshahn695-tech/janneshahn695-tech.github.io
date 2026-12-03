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
 }),
 "tomaten-pasta":Object.freeze({"src":"/media/generated/tomaten-pasta-20261203.jpg","alt":"KI-Darstellung von Nudeln mit roter Tomatensoße","model":"gpt-image-2-medium","generationRequestId":"967badf1-af5b-4e4b-abe0-43dd64aaf671","ingredients":[{"id":"i0","amount":180,"unit":"g","name":"Nudeln ohne Ei"},{"id":"i1","amount":400,"unit":"g","name":"Passierte Tomaten"},{"id":"i2","amount":60,"unit":"g","name":"Zwiebel, geschält"},{"id":"i3","amount":15,"unit":"ml","name":"Olivenöl"},{"id":"i4","amount":5,"unit":"g","name":"Basilikum"},{"id":"i5","amount":2000,"unit":"ml","name":"Wasser zum Nudelkochen"},{"id":"i6","amount":4,"unit":"g","name":"Salz"}]}),
 "kraeuter-quark":Object.freeze({"src":"/media/generated/kraeuter-quark-20261203.jpg","alt":"KI-Darstellung von Kräuterquark mit Radieschen und Brot","model":"gpt-image-2-medium","generationRequestId":"3f5bf287-1282-4d07-8f3e-e7db83acc0e9","ingredients":[{"id":"i0","amount":250,"unit":"g","name":"Quark"},{"id":"i1","amount":50,"unit":"ml","name":"Milch"},{"id":"i2","amount":10,"unit":"g","name":"Schnittlauch"},{"id":"i3","amount":100,"unit":"g","name":"Radieschen"},{"id":"i4","amount":160,"unit":"g","name":"Brot"},{"id":"i5","amount":1,"unit":"g","name":"Salz"}]}),
 "gemuese-reispfanne":Object.freeze({"src":"/media/generated/gemuese-reispfanne-20261203.jpg","alt":"KI-Darstellung von Reis mit Paprika und Erbsen","model":"gpt-image-2-medium","generationRequestId":"210645b1-a9ea-467d-85da-a1dc9e61be98","ingredients":[{"id":"i0","amount":150,"unit":"g","name":"Langkornreis"},{"id":"i1","amount":300,"unit":"ml","name":"Wasser"},{"id":"i2","amount":200,"unit":"g","name":"Paprika, geputzt"},{"id":"i3","amount":120,"unit":"g","name":"Tiefkühlerbsen"},{"id":"i4","amount":15,"unit":"ml","name":"Rapsöl"},{"id":"i5","amount":2,"unit":"g","name":"Salz"},{"id":"i6","amount":1,"unit":"TL","name":"Paprikapulver edelsüß"}]}),
 "beeren-quark":Object.freeze({"src":"/media/generated/beeren-quark-20261203.jpg","alt":"KI-Darstellung von Quark und Beeren in Gläsern mit Keksbröseln","model":"gpt-image-2-medium","generationRequestId":"0d774f41-b8e0-47d5-a656-0fde5bff8b46","ingredients":[{"id":"i0","amount":250,"unit":"g","name":"Quark"},{"id":"i1","amount":50,"unit":"ml","name":"Milch"},{"id":"i2","amount":150,"unit":"g","name":"Frische Beeren"},{"id":"i3","amount":20,"unit":"g","name":"Zucker"},{"id":"i4","amount":30,"unit":"g","name":"Butterkekse"}]})
});
export function generatedRecipeImage(record){
 if(!record||record.sourceId!=='mein-alltag-original'||record.quantityMode==='source-literal'||record.media?.type!=='none')return null;
 const image=illustrations[record.id];
 if(!image||JSON.stringify(record.ingredients)!==JSON.stringify(image.ingredients))return null;
 return image;
}
