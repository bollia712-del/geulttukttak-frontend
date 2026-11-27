import axios from 'axios';
export type Choice={value:string;label:string};
export type Options={recipient:Choice[];purpose:Choice[];tone:Choice[];content_max_length:number};
export type RequestData={recipient:string;purpose:string;tone:string;content:string};
export type Result={title:string;greeting:string;main:string;closing:string;full_text:string;placeholders:string[];masking:{applied:boolean;count:number};profanity:{detected:boolean;words:string[]}};
export type ApiError={code:string;field?:string;message:string;retry:boolean};
const choices=(pairs:string[][])=>pairs.map(([value,label])=>({value,label}));
export const defaults:Options={recipient:choices([['professor','교수님'],['ta','조교'],['manager','상사'],['colleague','동료']]),purpose:choices([['attendance','출석 문의'],['grade','성적 문의'],['report','업무 보고'],['schedule','일정 조율'],['decline','정중한 거절'],['etc','기타']]),tone:choices([['formal','매우 정중함'],['friendly','부드럽고 친근함'],['concise','간결하고 명확함']]),content_max_length:1000};
export const mock=import.meta.env.VITE_MOCK !== 'false';
const client=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'http://localhost:8000/api/v1',timeout:35000});
const retryCodes=['AI_SERVICE_ERROR','AI_TIMEOUT','INTERNAL_ERROR'];
function failure(e:any):ApiError{const err=e?.response?.data?.error??e?.error;return err?{...err,retry:retryCodes.includes(err.code)||[500,502,504].includes(e?.response?.status)}:{code:'NETWORK_ERROR',message:'서버에 연결할 수 없거나 응답이 지연되었습니다. 다시 시도해 주세요.',retry:true};}
export async function getOptions():Promise<Options>{
 if(mock)return defaults;
 const {data}=await client.get('/options');
 if(data.success!==true||!data.data)throw Error('선택지 응답 오류');
 const raw=data.data;
 const parse=(list:any):Choice[]=>{if(!Array.isArray(list)||!list.length||list.some(x=>!x||typeof x.code!=='string'||typeof x.label!=='string'))throw Error('선택지 응답 형식 오류');return list.map(x=>({value:x.code,label:x.label}));};
 if(!Number.isInteger(raw.content_max_length)||raw.content_max_length<=0)throw Error('글자 수 제한 응답 오류');
 return {recipient:parse(raw.recipients),purpose:parse(raw.purposes),tone:parse(raw.tones),content_max_length:raw.content_max_length};
}
export async function generate(req:RequestData):Promise<Result>{if(mock){await new Promise(r=>setTimeout(r,850));const greeting='안녕하세요. [소속] [이름]입니다.';const masked=req.content.replace(/\b01[016789][- ]?\d{3,4}[- ]?\d{4}\b|\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/g,'[개인정보]');const count=(masked.match(/\[개인정보\]/g)||[]).length;const words=['씨발','시발','병신'].filter(w=>req.content.includes(w));const clean=words.reduce((s,w)=>s.split(w).join('[비속어]'),masked);const main=req.tone==='concise'?clean:req.tone==='friendly'?`${clean}\n확인해 주시면 감사하겠습니다.`:`${clean}\n바쁘시겠지만 확인 부탁드립니다.`;const closing=req.tone==='concise'?'감사합니다.':'감사합니다.\n[이름] 드림';return {title:(defaults.purpose.find(x=>x.value===req.purpose)?.label??'문의')+'드립니다',greeting,main,closing,full_text:[greeting,main,closing].join('\n\n'),placeholders:['[소속]','[이름]'],masking:{applied:count>0,count},profanity:{detected:words.length>0,words}};}try{const {data}=await client.post('/generate',req);if(!data.success)throw data;return data.data;}catch(e){throw failure(e);}}
