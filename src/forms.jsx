import React, {useRef,useState} from 'react'
import { CircleCheck, Download, MessageSquareText, Sunrise, Sun, Sunset, Clock3 } from 'lucide-react'
import { batches, courseFor, courses, money, validate, phoneDigits } from './model.js'
import {coursePhoto} from './Courses.jsx'
import { centre } from './config.js'
import { useUI, picture, Modal, waLink } from './shared.jsx'

function makeSummary(data, lang) {
 const course=courseFor(data.course)
 return [centre.name[lang],data.kind==='admission'?['Admission request','प्रवेश अनुरोध'][lang]:['Enquiry','पूछताछ'][lang],
   course?course.name[lang]+' • '+money(course.fee):'', data.name.trim(), '+91 '+phoneDigits(data.phone),
   data.kind==='admission'?batches[data.batch][lang]:data.message.trim()].filter(Boolean).join('\n')
}

function saveText(text,kind){
 const href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a')
 a.href=href; a.download='ADTC-'+kind+'.txt'; a.click()
 setTimeout(()=>URL.revokeObjectURL(href),1500)
}
function useRequest(kind,course){
 const {lang,t}=useUI()
 const [data,set]=useState({kind,course:course||'',name:'',phone:'',batch:null,message:''})
 const [errors,flag]=useState({})
 const [status,change]=useState('')
 const newId=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)
 const [id,setId]=useState(newId)
 function update(name,value){
   set(old=>({...old,[name]:value}));flag(old=>({...old,[name]:null}))
   if(status==='failed'){setId(newId());change('')}
 }
 function check(fields){
   const issues=validate(data)
   const keys=Object.keys(issues).filter(k=>!fields||fields.includes(k))
   flag(Object.fromEntries(keys.map(k=>[k,issues[k]])))
   return !keys.length
 }
 const localFile=location.protocol==='file:'&&!/^https:\/\//.test(centre.submissionUrl)
 async function send(){
   if(!check()||status==='sending')return
   if(localFile||!centre.submissionUrl){change('draft');return}
   change('sending')
   const ctl=new AbortController()
   const timer=setTimeout(()=>ctl.abort(),12000)
   try{
     const res=await fetch(centre.submissionUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,id,language:lang?'hi':'en'}),signal:ctl.signal})
     if(res.status===404||res.status===405){change('draft');return}
     if(!res.ok)throw Error()
     const result=await res.json()
     if(!result.accepted)throw Error()
     change('sent')
   }catch{change('failed')}finally{clearTimeout(timer)}
 }
 const done=status==='draft'||status==='sent'
 const summary=done||status==='failed'?makeSummary(data,lang):''
 const fallback=<div className="flex flex-wrap gap-3">
   <button type="button" className="btn outline" onClick={()=>saveText(summary,kind)}><Download size={18}/>{t('Save a copy','कॉपी सेव करें')}</button>
   {centre.whatsapp&&<a className="btn solid" target="_blank" rel="noreferrer" href={waLink(summary)}>WhatsApp</a>}
 </div>
 function reset(){setId(newId());set(old=>({...old,name:'',phone:'',message:''}));change('');flag({})}
 const result=done?<div className="result" role="status">
   {status==='sent'?<><CircleCheck size={46}/><h3>{t('Request received','अनुरोध मिल गया')}</h3><p>{kind==='admission'?t('Your preferred batch still needs confirmation from the centre.','आपके बैच की पुष्टि केंद्र से होना बाकी है।'):t('Your enquiry has been recorded.','आपका सवाल दर्ज हो गया है।')}</p></>:<><Download size={40}/><h3>{t('Your draft is ready','आपका ड्राफ़्ट तैयार है')}</h3><p>{t('This preview cannot send requests. Save your details to share with the centre. Nothing has been submitted.','इस पूर्वावलोकन से अनुरोध नहीं भेजा जा सकता। केंद्र को देने के लिए विवरण सेव करें। अभी कुछ भी जमा नहीं हुआ है।')}</p>{fallback}</>}
 </div>:null
 const problem=status==='failed'?<div role="alert" className="error-box"><p>{t('Delivery could not be confirmed. Retry or save a copy.','अनुरोध पहुँचने की पुष्टि नहीं हुई। दोबारा प्रयास करें या कॉपी सेव करें।')}</p>{fallback}</div>:null
 const FieldError=({name})=>errors[name]?<span className="error" role="alert" id={'err-'+kind+name}>{errors[name][lang]}</span>:null
 const input=name=>({name,value:data[name],onChange:e=>update(name,e.target.value),'aria-invalid':!!errors[name],'aria-describedby':errors[name]?'err-'+kind+name:undefined})
 return {data,update,check,send,busy:status==='sending',result,reset,problem,input,FieldError,localFile}
}

function Details({form}) {
 const {t}=useUI()
 const {input,FieldError}=form
 return <div className="field-row grid gap-4">
   <label>{t('Full name','पूरा नाम')}<input {...input('name')} placeholder={t('Your full name','अपना पूरा नाम')} autoComplete="name" maxLength={80}/><FieldError name="name"/></label>
   <label>{t('Phone number','फ़ोन नंबर')}<input type="tel" {...input('phone')} placeholder={t('10-digit number','10 अंकों का नंबर')} inputMode="tel" maxLength={18} autoComplete="tel"/><FieldError name="phone"/></label>
 </div>
}
export function Enquiry({course,channel,inline=false}){
 const {t,lang,close}=useUI()
 const form=useRequest('enquiry',course)
 const {busy,input,result,problem,FieldError,send,reset,localFile}=form
 return <div className="enquiry">
   {inline&&<h3>{t('Send an enquiry','पूछताछ करें')}</h3>}
   {channel&&<p className="note">{channel} · {t('The centre hasn’t listed this number yet. You can leave an enquiry here.','इसका नंबर अभी उपलब्ध नहीं है। यहाँ अपना सवाल लिख सकते हैं।')}</p>}
   {result?<>{result}<button className="btn solid" onClick={inline?reset:close}>{inline?t('New enquiry','नया सवाल'):t('Done','बंद करें')}</button></>:
   <form noValidate onSubmit={e=>{e.preventDefault();send()}}>
     <fieldset disabled={busy} className="grid gap-4">
      <Details form={form}/>
      <label>{t('Course','कोर्स')}<select {...input('course')}><option value="">{t('General enquiry','सामान्य जानकारी')}</option>{courses.map(c=><option key={c.id} value={c.id}>{c.name[lang]}</option>)}</select><FieldError name="course"/></label>
      <label>{t('Your question','आपका सवाल')}<textarea rows="3" maxLength={1000} {...input('message')} placeholder={t('What would you like to know?','आप क्या जानना चाहते हैं?')}/><FieldError name="message"/></label>
      <p className="muted small">{localFile?t('Preview only. You can save a draft on this device.','पूर्वावलोकन में आप इस डिवाइस पर ड्राफ़्ट सेव कर सकते हैं।'):t('Your details will be used to respond to this enquiry.','आपकी जानकारी का उपयोग इस सवाल का उत्तर देने के लिए होगा।')}</p>
      {problem}
      <button className="btn solid"><MessageSquareText size={19}/>{busy?t('Sending…','भेज रहे हैं…'):localFile?t('Prepare enquiry','सवाल तैयार करें'):t('Send enquiry','सवाल भेजें')}</button>
     </fieldset>
   </form>}
 </div>
}

export function Admission({course}){
 const {t,lang,close}=useUI()
 const [step,setStep]=useState(0)
 const title=useRef(null)
 const form=useRequest('admission',course)
 const {data,update,check,send,FieldError,result,busy,problem,localFile}=form
 const selected=courseFor(data.course)
 const steps=[t('Choose course','कोर्स चुनें'),t('Personal details','व्यक्तिगत जानकारी'),t('Select preferred batch','पसंदीदा बैच चुनें'),t('Review and submit','जाँचें और जमा करें')]
 function move(next){
   setStep(next)
   requestAnimationFrame(()=>{title.current?.focus({preventScroll:true});title.current?.closest('dialog')?.scrollTo(0,0)})
 }
 function next(e){
   e.preventDefault()
   if(step===3)send()
   else if(check([['course'],['name','phone'],['batch']][step]))move(step+1)
 }
 return <Modal title={t('Online admission','ऑनलाइन प्रवेश')}>
 {result?<>{result}<button className="btn solid w-full" onClick={close}>{t('Done','बंद करें')}</button></>:
 <form noValidate onSubmit={next}>
   <div className="steps flex gap-2" role="progressbar" aria-valuemin="1" aria-valuenow={step+1} aria-valuemax="4" aria-label={t('Admission step','प्रवेश का चरण')}>{steps.map((s,i)=><i key={s} className={i<=step?'on':''}/>)}</div>
   <h3 className="step-title" ref={title} tabIndex="-1"><span>{step+1}/4</span>{steps[step]}</h3>
   {step===0&&<div className="choices grid gap-2">
     {courses.map(c=><label key={c.id} className={'choice '+(data.course===c.id?'selected':'')}><input type="radio" name="course" checked={data.course===c.id} onChange={()=>update('course',c.id)}/><img src={picture(coursePhoto(c.id))} alt=""/><span>{c.name[lang]}</span><b>{money(c.fee)}</b></label>)}
     <FieldError name="course"/>
   </div>}
   {step===1&&<Details form={form}/>}
   {step===2&&<>
    <p className="muted">{t('Choose a time that suits you. The centre will need to confirm availability.','अपनी सुविधा के अनुसार समय चुनें। उपलब्धता की पुष्टि केंद्र करेगा।')}</p>
    <div className="batch-grid grid grid-cols-2 gap-3">{batches.map((b,i)=>{
      const Icon=[Sunrise,Sun,Sunset,Clock3][i]
      return <label className={'choice '+(data.batch===i?'selected':'')} key={i}><input type="radio" name="batch" checked={data.batch===i} onChange={()=>update('batch',i)}/><Icon size={22}/>{b[lang]}</label>
    })}</div><FieldError name="batch"/>
   </>}
   {step===3&&<><dl className="summary">
    {[[t('Course','कोर्स'),selected.name[lang]],[t('Fee','शुल्क'),money(selected.fee)],[t('Name','नाम'),data.name],[t('Phone','फ़ोन'),data.phone],[t('Preference','पसंद'),batches[data.batch][lang]]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
   </dl>
   <p className="muted small">{localFile?t('Preview only. Prepare a copy on your device. No information will be sent.','पूर्वावलोकन में अपनी कॉपी बनाएँ। कोई जानकारी नहीं भेजी जाएगी।'):t('By submitting, you ask the centre to contact you about admission. Your batch is subject to confirmation.','जमा करने पर केंद्र प्रवेश के लिए आपसे संपर्क कर सकता है। बैच की पुष्टि अलग से होगी।')}</p>
   {problem}</>}
   <div className="form-actions flex gap-3">
    {step>0&&<button type="button" className="btn outline" disabled={busy} onClick={()=>move(step-1)}>{t('Back','पीछे')}</button>}
    <button className="btn yellow flex-1" disabled={busy}>{step===3?(busy?t('Submitting…','जमा हो रहा है…'):localFile?t('Prepare application','आवेदन तैयार करें'):t('Submit application','आवेदन जमा करें')):t('Continue','आगे बढ़ें')}</button>
   </div>
 </form>}
 </Modal>
}
