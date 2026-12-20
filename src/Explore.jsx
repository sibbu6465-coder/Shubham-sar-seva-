import React, {useState} from 'react'
import { UserRoundCheck, CarFront, Route, Presentation, MonitorSmartphone, ShieldCheck, Maximize2, ChevronLeft, ChevronRight, Check, X, Box, Languages, BookOpen, MapPin, Clock3, MapPinned, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { centre } from './config.js'
import {quiz} from './model.js'
import { useUI, Modal, picture, WhatsApp, waLink } from './shared.jsx'
import {Enquiry} from './forms.jsx'

function Leadership(){
 const {t,lang}=useUI()
 return <section className="wrap leadership space" id="leadership" aria-labelledby="leadership-heading">
   <p className="kicker">{t('Our leadership','हमारा नेतृत्व')}</p>
   <h2 id="leadership-heading">{t('Director & Centre Manager','निदेशक और केन्द्र प्रबंधक')}</h2>
   <p className="muted">{t('Meet the people who lead Shubham Accredited Driver Training Centre, Barhuli.','बरहुली के शुभम् प्रत्यायन चालन प्रशिक्षण केन्द्र के नेतृत्व से मिलें।')}</p>
   <div className="leaders grid">
    {centre.leadership.map(({role,name,portrait})=>
     <div className="leader" key={role[0]}>
      <img src={picture(portrait)} width="900" height="945" loading="lazy" alt={name[lang]+', '+role[lang]}/>
      <div><p className="kicker">{role[lang]}</p>
       <h3>{name[lang]}</h3>
       <p className="muted" lang={lang?'en':'hi'}>{name[1-lang]} · {role[1-lang]}</p>
      </div>
     </div>
    )}
   </div>
 </section>
}

export function About(){
 const {t,show,lang}=useUI()
 const [expanded,setExpanded]=useState(false)
 const photos=expanded?centre.gallery:centre.gallery.slice(0,5)
 const features=[
   ['instructors',UserRoundCheck,'Instructors','प्रशिक्षक'],
   ['vehicles',CarFront,'Training vehicles','प्रशिक्षण वाहन'],
   ['tracks',Route,'Driving tracks','ड्राइविंग ट्रैक'],
   ['classrooms',Presentation,'Classroom learning','कक्षा में पढ़ाई'],
   ['simulators',MonitorSmartphone,'Driving simulators','ड्राइविंग सिम्युलेटर'],
   ['safety',ShieldCheck,'Road safety','सड़क सुरक्षा']
 ].filter(([key])=>centre.approvedFeatures.includes(key))
 return <>
  <section id="about" className="wrap block-space" aria-labelledby="about-name">
    <div className="about-grid grid items-center">
      <div className="about-photo"><img alt={t('Entrance to ','प्रवेश द्वार · ')+centre.name[lang]} width="911" height="666" loading="lazy" src={picture('campus')}/></div>
      <div>
       <p className="kicker">{t('About Us','हमारे बारे में')}</p>
       <h2 id="about-name">{centre.name[lang]}</h2>
       <p className="muted">{t(
        'At our Barhuli centre, you can practise turns, parking and hill starts on a dedicated track. Driving simulators let you get familiar with the controls before taking the wheel.',
        'बरहुली में हमारे ट्रैक पर आप मोड़ लेने, पार्किंग करने और चढ़ाई पर गाड़ी बढ़ाने का अभ्यास कर सकते हैं। गाड़ी चलाने से पहले सिम्युलेटर पर उसके नियंत्रणों को समझ सकते हैं।'
       )}</p>
       <a className="link" href="#leadership">{t('Meet our leadership','हमारे नेतृत्व से मिलें')}<ArrowUpRight size={17}/></a>
       <h3>{t('Why choose us?','हमें क्यों चुनें?')}</h3>
       <ul className="benefits"><li><BookOpen/>{t('Practical and theory classes in all seven courses','सभी सात कोर्स में प्रैक्टिकल और थ्योरी')}</li><li><Languages/>{t('Applications in Hindi and English','हिंदी और अंग्रेज़ी में आवेदन')}</li></ul>
       <div className="flex flex-wrap gap-4"><button className="btn solid" onClick={()=>show('admission')}>{t('Apply Now','आवेदन करें')}</button><button className="btn outline" onClick={()=>show('vehicle')}><Box size={18}/>{t('3D training car','3D प्रशिक्षण कार')}</button></div>
      </div>
    </div>
  </section>
  <Leadership/>
  <section id="facilities" className="wrap block-space">
   <div>
    <h2><i className="accent"/>{t('Facilities & Gallery','सुविधाएँ और गैलरी')}</h2>
    <p className="muted gallery-intro">{t('Explore the practice tracks and simulators at our Barhuli campus.','हमारे बरहुली परिसर के अभ्यास ट्रैक और सिम्युलेटर देखें।')}</p>
    {features.length>0&&<div className="facilities grid">{features.map(([key,Icon,en,hi])=><div key={key}><Icon/>{t(en,hi)}</div>)}</div>}
    <div id="gallery" className="gallery grid gap-4">{photos.map(([id,en,hi],i)=>
     <button key={id} aria-label={t(en,hi)} onClick={()=>show('photo',{index:i})}>
       <img alt="" loading="lazy" src={picture(id)}/><span>{t(en,hi)}<Maximize2 size={19}/></span>
     </button>)}</div>
    {centre.gallery.length>5&&<div className="gallery-toggle flex justify-center">
     <button type="button" className="btn outline" aria-controls="gallery" aria-expanded={expanded}
      onClick={()=>{
       setExpanded(!expanded)
       requestAnimationFrame(()=>{
        const target=document.getElementById('gallery').children[expanded?0:5]
        target.focus({preventScroll:true})
        target.scrollIntoView({block:'start'})
       })
      }}>
      {expanded?t('Show fewer photos','कम तस्वीरें देखें'):t('View all '+centre.gallery.length+' photos','सभी '+centre.gallery.length+' तस्वीरें देखें')}
     </button>
    </div>}
   </div>
  </section>
 </>
}
export function Photo({index}){
 const {t,lang}=useUI()
 const [i,choose]=useState(index)
 const item=centre.gallery[i], n=centre.gallery.length
 return <Modal wide title={item[1+lang]}>
   <img className="lightbox" src={picture(item[0])} alt={item[1+lang]}/>
   <div className="photo-nav flex items-center justify-between gap-3">
    <button className="round" aria-label={t('Previous','पिछला')} onClick={()=>choose((i+n-1)%n)}><ChevronLeft/></button>
    <span aria-live="polite">{i+1} / {n}</span>
    <button className="round" aria-label={t('Next','अगला')} onClick={()=>choose((i+1)%n)}><ChevronRight/></button>
   </div>
 </Modal>
}
export function Quiz(){
 const {t,lang}=useUI()
 const [answers,set]=useState([])
 const [i,go]=useState(0)
 const q=quiz[i], answered=answers.length>i
 const score=answers.filter((a,j)=>a===quiz[j].correct).length
 return <Modal title={t('Road safety quiz','सड़क सुरक्षा क्विज़')}>
  {q?<div className="quiz">
   <p className="kicker">{t('Question ','सवाल ')}{i+1} / {quiz.length}</p>
   <h3>{q.q[lang]}</h3>
   {q.options.map((o,j)=><button key={j} className={'choice w-full '+(answered?j===q.correct?'right':j===answers[i]?'wrong':'':'')} disabled={answered} onClick={()=>set([...answers,j])}>{o[lang]}{answered&&(j===q.correct?<Check/>:j===answers[i]?<X/>:null)}</button>)}
   {answered&&<><p role="status" className="note"><b>{answers[i]===q.correct?t('Correct! ','सही! '):t('Not quite. ','सही नहीं है। ')}</b>{q.reason[lang]}</p><button className="btn solid w-full" onClick={()=>go(i+1)}>{i<quiz.length-1?t('Next question','अगला सवाल'):t('Show results','परिणाम देखें')}</button></>}
  </div>:<div className="result"><ShieldCheck size={48}/><h3>{t('Your score','आपका स्कोर')} · {score} / {quiz.length}</h3><button className="btn yellow" onClick={()=>{set([]);go(0)}}>{t('Try again','फिर खेलें')}</button></div>}
  <a className="small quiz-source" href="https://www.traffic.delhipolice.gov.in/en/general-safety-guidelines" target="_blank" rel="noreferrer">{t('Safety guidance from Delhi Traffic Police','दिल्ली यातायात पुलिस के सुरक्षा निर्देश')}</a>
 </Modal>
}
export function Contact(){
 const {t,lang}=useUI()
 const place=encodeURIComponent(centre.mapQuery)
 const [map,setMap]=useState(false)
 return <section id="contact" className="contact block-space">
  <div className="wrap">
   <h2><i className="accent"/>{t('Contact Us','संपर्क करें')}</h2>
   <div className="contact-grid grid gap-6">
    <div className="details">
     <div className="contact-name">
      <h3>{centre.name[lang]}</h3>
      <p className="muted">{lang?centre.operator[lang]+' द्वारा संचालित':'Operated by '+centre.operator[lang]}</p>
     </div>
     <div className="contact-line"><MapPin/><span>{t('Location','स्थान')}<b>{centre.address[lang]}</b></span></div>
     <div className="contact-line"><Clock3/><span>{t('Opening hours','खुलने का समय')}<b>{centre.hours[lang]||t('To be confirmed','पुष्टि बाकी है')}</b></span></div>
     <div className="contact-line"><Mail/><span>{t('Admissions and enquiries','प्रवेश और पूछताछ')}<b><a href={'mailto:'+centre.email}>{centre.email}</a></b></span></div>
     <div className="phone-list">
      {centre.numbers.map((number,i)=><div key={number} className="phone-row">
       <a href={'tel:'+number} aria-label={t('Call ','कॉल करें ')+number}>
        <Phone size={19}/><span>{i===0?t('Official mobile','आधिकारिक मोबाइल'):t('Call us','कॉल करें')}<b dir="ltr">{number.slice(3)}</b></span>
       </a>
       <a className="whatsapp-link" aria-label={t('Chat on WhatsApp at ','WhatsApp पर चैट करें ')+number}
          target="_blank" rel="noreferrer" href={waLink(t('Hello, I would like to ask about driving courses at Shubham.','नमस्ते, मुझे शुभम् के ड्राइविंग कोर्स के बारे में जानकारी चाहिए।'),number)}><WhatsApp/>WhatsApp</a>
      </div>)}
     </div>
     {map&&<iframe loading="lazy" className="map" id="centre-map" title={t('Shubham training centre in Barhuli','बरहुली में शुभम् प्रशिक्षण केन्द्र')} src={'https://www.google.com/maps?q='+place+'&z=17&output=embed'} referrerPolicy="no-referrer-when-downgrade"/>}
     <div className="map-links flex items-center flex-wrap gap-4">
      <button className="btn outline compact" aria-expanded={map} onClick={()=>setMap(!map)}><MapPinned size={19}/>{map?t('Hide map','नक्शा छिपाएँ'):t('Show map','नक्शा देखें')}</button>
      <a className="link" href={'https://maps.google.com/?q='+centre.mapQuery} target="_blank" rel="noreferrer">Google Maps<ArrowUpRight size={16}/></a>
      <a className="link" href={'https://www.google.com/maps/dir/?api=1&destination='+place} target="_blank" rel="noreferrer">{t('Get directions','रास्ता देखें')}<ArrowUpRight size={16}/></a>
     </div>
    </div>
    <Enquiry inline/>
   </div>
  </div>
 </section>
}
