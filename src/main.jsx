import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'framer-motion'
import {Globe2, Moon, Volume2, Gauge} from 'lucide-react'
import {UI, useUI, ContactAction, Modal} from './shared.jsx'
import {courses} from './model.js'
import {centre} from './config.js'
import {Login,study} from './Account.jsx'
import {Header,Hero,Benefits,Lessons,Band,News,Footer,Story,Info,Factory} from './Landing.jsx'
import {Courses, Compare, Detail} from './Courses.jsx'
import {About, Quiz, Photo, Contact} from './Explore.jsx'
import {Admission,Enquiry} from './forms.jsx'
import {Vehicle} from './Vehicle.jsx'
import './style.css'
import './ui.css'

function preference(key,fallback){
 try{return JSON.parse(localStorage.getItem('adtc-'+key))??fallback}catch{return fallback}
}
function usePreference(key,initial){
 const [value,update]=useState(()=>preference(key,initial))
 useEffect(()=>{try{localStorage.setItem('adtc-'+key,JSON.stringify(value))}catch{}},[value,key])
 return [value,update]
}
function Settings(){
 const {quiet,setQuiet,t,lang,language,theme,dark,speak,speaking,voiceStatus}=useUI()
 return <Modal title={t('Accessibility','सुगम्यता')}>
   <div className="settings grid gap-3">
    <button onClick={()=>language(1-lang)}><Globe2/>{t('Switch to Hindi','अंग्रेज़ी में देखें')}</button>
    <button onClick={()=>theme(!dark)} role="switch" aria-checked={dark}><Moon/>{t('Dark mode','डार्क मोड')}<span/></button>
    <button onClick={()=>setQuiet(!quiet)} role="switch" aria-checked={quiet}><Gauge/>{t('Reduce motion','एनिमेशन कम करें')}<span/></button>
    <button onClick={speak}><Volume2/>{speaking?t('Stop listening','सुनना रोकें'):t('Read courses and fees aloud','कोर्स और शुल्क सुनें')}</button>
    {voiceStatus&&<p className="note" role="status">{voiceStatus}</p>}
   </div>
 </Modal>
}
function App(){
 const [lang,language]=usePreference('lang',0)
 const [dark,theme]=usePreference('dark',false)
 const [quiet,setQuiet]=usePreference('quiet',matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [modal,display]=useState(null)
 const [speaking,setSpeaking]=useState(false)
 const [voiceStatus,feedback]=useState('')
 const currentVoice=useRef()
 const t=(en,hi)=>lang?hi:en
 const show=(kind,props={})=>display({kind,...props})
 const close=()=>display(null)
 function stop(){
   currentVoice.current=null
   if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel()
   setSpeaking(false)
 }
 function speak(){
   if(speaking){stop();return}
   feedback('')
   function unavailable(){
    stop();feedback(t('An English voice is unavailable. Enable text-to-speech in your device settings.','हिंदी आवाज़ उपलब्ध नहीं है। अपने डिवाइस की सेटिंग्स में हिंदी आवाज़ चालू करें।'));show('settings')
   }
   if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return unavailable()
   const voices=speechSynthesis.getVoices()
   const locale=lang?'hi-IN':'en-IN'
   const voice=voices.find(v=>v.lang===locale)||voices.find(v=>v.lang.startsWith(locale.slice(0,2)))
   if(voices.length&&!voice)return unavailable()
   const lines=[t('Welcome to '+centre.name[lang]+' in Barhuli. Learn to drive with confidence. Here are our courses and fees.',centre.name[lang]+' बरहुली में आपका स्वागत है। आत्मविश्वास के साथ ड्राइविंग सीखें। ये हैं हमारे कोर्स और शुल्क।'),
    ...courses.map(c=>c.name[lang]+'. '+c.fee+t(' rupees. ',' रुपये। ')+c.practical+t(' practical classes and ',' प्रैक्टिकल और ')+c.theory+t(' theory classes.',' थ्योरी कक्षाएँ।')),
    t('Choose Enquire now to ask about a course, or Apply Now to start your application.','जानकारी के लिए पूछताछ करें या आवेदन के लिए आवेदन करें दबाएँ।')]
   function play(i){
    if(i===lines.length){stop();return}
    const u=new SpeechSynthesisUtterance(lines[i])
    u.lang=locale;u.rate=.92;if(voice)u.voice=voice
    currentVoice.current=u
    u.onend=()=>{if(currentVoice.current===u)play(i+1)}
    u.onerror=()=>{if(currentVoice.current===u)unavailable()}
    speechSynthesis.speak(u)
   }
   setSpeaking(true);play(0)
 }
 useEffect(()=>{document.documentElement.lang=lang?'hi-IN':'en-IN';document.title=centre.name[lang]+(lang?' | बरहुली':' | Barhuli');stop();feedback('')},[lang])
 useEffect(()=>{
   const root=document.documentElement
   root.classList.toggle('light',!dark)
   root.classList.toggle('dark',dark)
   root.classList.toggle('quiet',quiet)
 },[dark,quiet])
 useEffect(()=>()=>{window.speechSynthesis?.cancel()},[])
 const [preview,design]=useState(false)
 const [profile,setProfile]=useState(null)
 const [guest,setGuest]=usePreference('bookmarks',[])
 const [saving,setSaving]=useState(false)
 const [saveError,setSaveError]=useState('')
 const saved=profile?profile.ids:guest
 async function saveCourse(id){
   if(saving)return
   setSaveError('')
   const ids=saved.includes(id)?saved.filter(k=>k!==id):[...saved,id]
   if(!profile){setGuest(ids);return}
   setSaving(true)
   try{
     const updated=await study('save',profile.code,ids)
     setProfile(current=>current?.code===profile.code?{...current,ids:updated}:current)
   }catch{setSaveError(t('Could not save. Please retry.','सेव नहीं हुआ। फिर कोशिश करें।'))}
   finally{setSaving(false)}
 }
 function togglePreview(){
   close();stop();design(!preview)
   window.scrollTo({top:0,behavior:'instant'})
 }
 const ctx={preview,togglePreview,profile,setProfile,saved,saveCourse,saving,saveError,t,lang,language,theme,dark,show,close,quiet,setQuiet,speaking,speak,voiceStatus}
 return <UI.Provider value={ctx}><MotionConfig reducedMotion={quiet?'always':'user'}>
  <a className="skip" href="#courses">{t('Skip to courses','कोर्स पर जाएँ')}</a>
  <Header/>
  <main key={String(preview)}><Hero/><Courses/><Benefits/><Lessons/><Band/><Lessons practical/><News/><About/><Contact/></main>
  <Footer/>
  <div className="floating"><ContactAction floating wa/><ContactAction floating/></div>
  {modal?.kind==='login'&&<Login/>}
  {modal?.kind==='detail'&&<Detail course={modal.course}/>}
  {modal?.kind==='factory'&&<Factory course={modal.course}/>}
  {modal?.kind==='article'&&<Story index={modal.index}/>}
  {['privacy','terms','faq','example'].includes(modal?.kind)&&<Info kind={modal.kind}/>}
  {modal?.kind==='admission'&&<Admission course={modal.course}/>}
  {modal?.kind==='enquiry'&&<Modal title={t('Course enquiry','कोर्स की जानकारी')}><Enquiry {...modal}/></Modal>}
  {modal?.kind==='compare'&&<Compare/>}
  {modal?.kind==='settings'&&<Settings/>}
  {modal?.kind==='quiz'&&<Quiz/>}
  {modal?.kind==='photo'&&<Photo index={modal.index}/>}
  {modal?.kind==='vehicle'&&<Vehicle/>}
 </MotionConfig></UI.Provider>
}
createRoot(document.getElementById('root')).render(<App/>)
