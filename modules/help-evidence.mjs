import {recordingEvidence} from '../data/help-recording-evidence.js';
import {validDevice} from './help-domain.js';
const platforms={handy:'iphone',tablet:'ipad'};
function devicePlatform(device){if(!validDevice(device))throw new Error('Unbekanntes Gerät');return platforms[device];}
// No currently retained excerpt establishes an installed-device/version action path.
// In particular, a claimed native flag cannot promote a search excerpt to that proof.
export function assessRecordingEvidence(record,device){
 const platform=devicePlatform(device);
 if(!record||typeof record!=='object'||record.kind!=='official-search-excerpt'||!['iphone','ipad','web'].includes(record.platform)||!/^https:\/\/faq\.whatsapp\.com\//.test(record.url||'')||!/^[0-9a-f]{64}$/.test(record.archiveSha256||''))return {status:'unconfirmed',nativeVerified:false};
 return {status:record.platform===platform?'text-excerpt-only':'different-platform',nativeVerified:false};
}
export function lessonSupportForDevice(lesson,device){
 const platform=devicePlatform(device);
 if(lesson?.id!==recordingEvidence.lessonId)return null;
 const steps=(Array.isArray(lesson.steps)?lesson.steps:[]).map((text,index)=>{
  const phase=recordingEvidence.steps.find(x=>x.step===index+1),refs=phase?.evidence||[];
  const evidence=refs.map(id=>({id,...assessRecordingEvidence(recordingEvidence.sources[id],device)}));
  const status=phase?.ownSafety?'own-safety-note':evidence.some(x=>x.status==='text-excerpt-only')?'text-excerpt-only':evidence.some(x=>x.status==='different-platform')?'different-platform':'unconfirmed';
  return {step:index+1,label:phase?.label||`Schritt ${index+1}`,status,nativeVerified:false,evidence};
 });
 return {mode:'support-needed',device,platform,appVersion:null,canShowActionInstructions:false,steps};
}
export function recordingEvidenceLabel(status,device){
 const name=devicePlatform(device)==='iphone'?'iPhone':'iPad';
 return {'own-safety-note':'Eigener Sicherheitshinweis, keine bestätigte Gerätebedienung.','text-excerpt-only':'Nur in einem Textauszug beschrieben. Oberfläche und App-Version sind nicht bestätigt.','different-platform':`Der vorhandene Textauszug beschreibt eine andere Plattform, nicht diesen Ablauf auf deinem ${name}.`,'unconfirmed':`Für diesen Schritt auf deinem ${name} liegt hier kein passender Nachweis vor.`}[status]||'Dieser Ablauf ist hier nicht bestätigt.';
}
