// Bounded provenance metadata, not native-menu or installed-version certification.
// Archived search excerpts were editorially reviewed on 2026-10-26; no new retrieval is claimed.
export const recordingEvidence = {
 lessonId:'wa-record',
 sources:{
  'iphone-record':{
   sourceId:'wa-record',kind:'official-search-excerpt',platform:'iphone',appVersion:null,
   reviewedOn:'2026-10-26',nativeDeviceChecked:false,
   url:'https://faq.whatsapp.com/657157755756612?cms_platform=iphone&helpref=platform_switcher',
   archiveSha256:'acf1196a0ad90ee14883d9e0a5fd787f1be155fc285721476141327b69b498d3',
   recordPointer:'/0/result/data/web/0'
  },
  'web-preview':{
   sourceId:'wa-preview',kind:'official-search-excerpt',platform:'web',appVersion:null,
   reviewedOn:'2026-10-26',nativeDeviceChecked:false,
   url:'https://faq.whatsapp.com/1044960269529733/?cms_platform=web',
   archiveSha256:'acf1196a0ad90ee14883d9e0a5fd787f1be155fc285721476141327b69b498d3',
   recordPointer:'/1/result/data/web/0'
  }
 },
 steps:[
  {step:1,label:'Chat und Aufnahme öffnen',evidence:['iphone-record']},
  {step:2,label:'Erste Aufnahme persönlich zeigen lassen',ownSafety:true,evidence:[]},
  {step:3,label:'Aufnehmen und mögliches sofortiges Versenden',evidence:['iphone-record']},
  {step:4,label:'Aufnahme verriegeln',evidence:[]},
  {step:5,label:'Vor dem Senden anhören',evidence:['web-preview']},
  {step:6,label:'Verwerfen und Senden unterscheiden',evidence:['web-preview']}
 ]
};
