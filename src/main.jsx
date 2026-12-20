import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {motion, MotionConfig} from 'framer-motion'
import {Menu, X, Globe2, Moon, Sun, Volume2, Square, Accessibility, ClipboardPenLine, BookOpen, Gauge, Settings2} from 'lucide-react'
import {UI, useUI, Brand, MiniLocation, ContactAction, Modal, picture} from './shared.jsx'
import {courses} from './model.js'
import {centre} from './config.js'
import {Courses, Compare} from './Courses.jsx'
import {About, Quiz, Photo, Contact} from './Explore.jsx'
import {Admission,Enquiry} from './forms.jsx'
import {Vehicle} from './Vehicle.jsx'
import './style.css'
import './ui.css'

const nav=[
 ['home','Home','होम'],['about','About Us','हमारे बारे में'],['courses','Courses & Fees','कोर्स और शुल्क'],
 ['facilities','Facilities','सुविधाएँ'],['gallery','Gallery','गैलरी'],['contact','Contact Us','संपर्क करें']
]
function preference(key,fallback){
 try{return JSON.parse(localStorage.getItem('adtc-'+key))??fallback}catch{return fallback}
}
function usePreference(key,initial){
 const [value,update]=useState(()=>preference(key,initial))
 useEffect(()=>{try{localStorage.setItem('adtc-'+key,JSON.stringify(value))}catch{}},[value,key])
 return [value,update]
}
function Header(){
 const {t,lang,language,dark,theme,show}=useUI()
 const [menu,open]=useState(false)
 const [active,choose]=useState(location.hash.slice(1)||'home')
 useEffect(()=>{
   const sections=nav.map(([id])=>document.getElementById(id))
   function onScroll(){
     let id='home'
     for(const section of sections){
       if(!section)continue
       const rect=section.getBoundingClientRect()
       if(rect.top<=155&&rect.bottom>155)id=section.id
     }
     if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)id='contact'
     if(id==='gallery'&&location.hash==='#facilities'&&document.getElementById('facilities').getBoundingClientRect().top>0)id='facilities'
     if(id==='home'&&scrollY>innerHeight*.75&&document.getElementById('home').getBoundingClientRect().bottom<=155)id='about'
     choose(id)
   }
   const escape=e=>{if(e.key==='Escape')open(false)}
   window.addEventListener('scroll',onScroll,{passive:true})
   window.addEventListener('keydown',escape)
   return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',escape)}
 },[])
 return <header className="site-header">
   <div className="wrap header-in flex items-center justify-between">
    <div onClick={()=>{open(false);choose('home')}}><Brand/></div>
    <nav id="main-nav" className={menu?'menu-open':''} aria-label={t('Main navigation','मुख्य मेन्यू')}>
      {nav.map(([id,en,hi])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>{open(false);choose(id)}}>{t(en,hi)}</a>)}
      <button className="nav-a11y" onClick={()=>{open(false);show('settings')}}><Accessibility/>{t('Accessibility','सुगम्यता')}</button>
    </nav>
    <div className="header-actions flex items-center">
     <button className="language" onClick={()=>language(1-lang)} lang={lang?'en':'hi'} aria-label={t('Switch to Hindi','अंग्रेज़ी में देखें')}><Globe2 size={19}/>{t('हिंदी','English')}</button>
     <button className="theme" aria-label={dark?t('Light mode','लाइट मोड'):t('Dark mode','डार्क मोड')} onClick={()=>theme(!dark)}>{dark?<Sun/>:<Moon/>}</button>
     <button className="btn yellow" onClick={()=>{open(false);show('admission')}}>{t('Apply Now','आवेदन करें')}</button>
     <button className="hamburger" aria-controls="main-nav" aria-expanded={menu} onClick={()=>open(!menu)} aria-label={t('Menu','मेन्यू')}>{menu?<X/>:<Menu/>}</button>
    </div>
   </div>
   {menu&&<div className="menu-backdrop" onClick={()=>open(false)}/>}
 </header>
}
function Road(){
 return <svg className="hero-road" aria-hidden="true" viewBox="0 0 1440 580" preserveAspectRatio="none">
 <defs>
  <linearGradient id="lane"><stop stopColor="#935ae1" stopOpacity=".1"/><stop offset=".52" stopColor="#8850da" stopOpacity=".65"/><stop offset="1" stopColor="#be97f6" stopOpacity=".5"/></linearGradient>
  <linearGradient id="gold"><stop stopColor="#ffcc00" stopOpacity="0"/><stop offset=".48" stopColor="#ffcc00"/><stop offset="1" stopColor="#ffe566"/></linearGradient>
  <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#fff" fillOpacity=".25"/></pattern>
 </defs>
 <path fill="url(#dots)" d="M705 20h191v114H705zM5 350h125v127H5z" opacity=".38"/>
 <path d="M0 483C475 640 690 444 848 164Q937 5 1122-90" stroke="url(#lane)" strokeWidth="195" fill="none" opacity=".3"/>
 <path d="M-20 474C448 636 665 485 857 150Q944 5 1137-90" stroke="url(#gold)" strokeWidth="4" fill="none"/>
 <path d="M10 519C480 675 749 412 883 162Q980 5 1180-90" stroke="url(#lane)" strokeWidth="2" fill="none"/>
 <path className="moving-line" d="M10 499C480 650 704 440 870 156Q970 0 1160-90" stroke="#e4d5ff" strokeDasharray="34 25" strokeWidth="3" opacity=".48" fill="none"/>
 <path d="M490 620Q690 570 953 290T1490 40" stroke="url(#lane)" strokeWidth="75" fill="none" opacity=".38"/>
 <path d="M530 625Q732 558 969 308T1490 90" stroke="url(#gold)" strokeWidth="6" fill="none"/>
 </svg>
}
function Hero(){
 const {t,lang,show,speaking,speak,quiet}=useUI()
 return <section className="hero" id="home">
  <Road/>
  <div className="glow"/>
  <picture className="hero-image"><source media="(max-width:760px)" srcSet={picture('learner-sm')}/><img width="1536" height="1024" fetchPriority="high" src={picture('learner')} alt={t('A smiling learner holding her car keys beside an instructor and training car','ड्राइविंग प्रशिक्षक और ट्रेनिंग कार के साथ चाबी दिखाती शिक्षार्थी')}/></picture>
  <div className="wrap hero-wrap">
   <motion.div initial={quiet?false:{opacity:.7,y:9}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="hero-copy">
    <MiniLocation/>
    {lang===0?<><h1>Learn to Drive<br/>with <em>Confidence.</em></h1><p lang="hi" className="translation">आत्मविश्वास के साथ ड्राइविंग सीखें।</p></>:
    <><h1><em>आत्मविश्वास</em> के साथ<br/>ड्राइविंग सीखें।</h1><p lang="en" className="translation">Learn to Drive with Confidence.</p></>}
    <div className="hero-actions flex gap-4">
     <a className="btn yellow" href="#courses"><BookOpen/>{t('Explore Courses','कोर्स देखें')}</a>
     <button className="btn glass" onClick={()=>show('admission')}><ClipboardPenLine/>{t('Apply Now','आवेदन करें')}</button>
    </div>
    <div className="assist flex items-center gap-3">
     <button onClick={speak} aria-pressed={speaking}>{speaking?<Square size={16} fill="currentColor"/>:<Volume2 size={20}/>} {speaking?t('Stop listening','सुनना रोकें'):t('Listen to this page','यह पेज सुनें')}</button>
     <span/>
     <button className="assist-settings" onClick={()=>show('settings')} aria-label={t('Accessibility settings','सुगम्यता सेटिंग्स')} title={t('Accessibility settings','सुगम्यता सेटिंग्स')}><Settings2 size={19}/></button>
    </div>
   </motion.div>
  </div>
  <svg className="hero-edge" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
   <path fill="#ffcc00" d="M565 100Q990 117 1440 2V100Z"/>
   <path fill="var(--surface)" d="M0 57Q785 153 1440 13V100H0Z"/>
  </svg>
 </section>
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
 const [dark,theme]=usePreference('dark',matchMedia('(prefers-color-scheme: dark)').matches)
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
 const ctx={t,lang,language,theme,dark,show,close,quiet,setQuiet,speaking,speak,voiceStatus}
 return <UI.Provider value={ctx}><MotionConfig reducedMotion={quiet?'always':'user'}>
  <a className="skip" href="#courses">{t('Skip to courses','कोर्स पर जाएँ')}</a>
  <Header/>
  <main><Hero/><Courses/><About/><Contact/></main>
  <footer><div className="wrap flex gap-4 flex-wrap items-center justify-between"><Brand/><MiniLocation/><button className="link" onClick={()=>show('settings')}><Accessibility/>{t('Accessibility','सुगम्यता')}</button></div></footer>
  <div className="floating grid gap-3"><ContactAction floating wa/><ContactAction floating/></div>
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
