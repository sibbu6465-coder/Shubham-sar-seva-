import React,{useState,useEffect} from 'react'
import {motion} from 'framer-motion'
import {ArrowUpRight, ChevronDown, Menu, X, Languages, Settings2, BookOpen, MessagesSquare, Route, BadgeIndianRupee, ShieldCheck, Headphones, Monitor, CarFront, BatteryCharging, Truck, KeyRound, Fuel, CircleDot, Clock3, Share2, BookOpenCheck, Smartphone, UserRoundCheck, Heart, RefreshCcw, Signpost, Footprints, TrafficCone, Armchair} from 'lucide-react'
import {centre} from './config.js'
import {courses,money} from './model.js'
import {Brand,Modal,picture,useUI} from './shared.jsx'

export const sampleStates=['Texas','California','Ohio']
export function Rise({children,className=''}) {
 const {quiet}=useUI()
 return <motion.div className={className} initial={quiet?false:{opacity:.85,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.48}}>{children}</motion.div>
}
export function Header(){
 const {lang,language,t,show,preview,togglePreview,profile}=useUI()
 const [menu,setMenu]=useState(false)
 useEffect(()=>{
   const escape=e=>{if(e.key==='Escape')setMenu(false)}
   window.addEventListener('keydown',escape)
   return ()=>window.removeEventListener('keydown',escape)
 },[])
 const open=kind=>{setMenu(false);show(kind)}
 return <>
 {preview&&<div className="notice">{t('Design preview · Sample courses and offers only.','डिज़ाइन पूर्वावलोकन · कोर्स और ऑफ़र केवल उदाहरण हैं।')} <button onClick={togglePreview}>{t('Return to Barhuli','बरहुली पर लौटें')}</button></div>}
 <header className="site-header">
  <div className="wrap header-in flex items-center justify-between">
   <div onClick={()=>setMenu(false)}><Brand/></div>
   <nav id="main-nav" className={menu?'menu-open':''} aria-label={t('Main navigation','मुख्य मेन्यू')}>
    {[[ 'courses','Driving School','ड्राइविंग स्कूल'],['education','Drivers Ed','ड्राइवर शिक्षा'],['about','About Us','हमारे बारे में'],['gallery','Gallery','गैलरी'],['contact','Contact Us','संपर्क करें']].map(([id,en,hi])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{t(en,hi)}</a>)}
    <button className="mobile-only" onClick={()=>open('settings')}>{t('Accessibility','सुगम्यता')}</button>
    <button className="mobile-only" onClick={()=>open('admission')}>{t('Apply Now','आवेदन करें')}</button>
   </nav>
   <div className="header-actions flex items-center">
    <button className="language" onClick={()=>language(1-lang)} lang={lang?'en':'hi'}>{t('हिंदी','English')}</button>
    <button className="utility" aria-label={t('Accessibility and audio','सुगम्यता और ऑडियो')} onClick={()=>open('settings')}><Settings2 size={19}/></button>
    <button className="btn solid" onClick={()=>open('login')}>{profile?t('Saved','सेव'):t('Login','लॉगिन')}<ArrowUpRight/></button>
    <button className="hamburger" aria-controls="main-nav" aria-expanded={menu} onClick={()=>setMenu(!menu)} aria-label={t('Menu','मेन्यू')}>{menu?<X/>:<Menu/>}</button>
   </div>
  </div>
  {menu&&<div className="menu-backdrop" onClick={()=>setMenu(false)}/>}
 </header></>
}
function Picker({label,selected,items,choose}){
 return <label className="picker">
  <span className="sr-only">{label}</span>
  <select aria-label={label} value={selected} onChange={e=>choose(e.target.value)}>
   <option value="">{label}</option>{items.map(([id,name])=><option key={id} value={id}>{name}</option>)}
  </select>
  <span aria-hidden="true"><ChevronDown size={20}/></span>
 </label>
}
export function Hero(){
 const {t,lang,show,preview}=useUI()
 const [state,setState]=useState('')
 const [product,setProduct]=useState('')
 function pickProduct(id){
  setProduct(id)
  if(!id)return
  if(preview)setState(id)
  else setState('up')
  show(preview?'example':'detail',{course:id})
 }
 return <section className="hero wrap" id="home">
  <div className="hero-art">
   <img width="1122" height="1402" fetchPriority="high" src={picture('dzire-cabin')} alt={t('Illustrated view inside a right-hand-drive Maruti Suzuki Dzire','मारुति सुज़ुकी डिज़ायर के अंदर का चित्र')}/>
   <div className="promo">
    <h2>{preview?t('Limited-time offer','सीमित समय का ऑफ़र'):t('Learn to drive','कार चलाना सीखें')}</h2>
    <p>{preview?t('Sample offer · Save 10% on a driving course.','उदाहरण · ड्राइविंग कोर्स पर 10% की छूट।'):t('21 practical classes and 8 theory classes for ₹6,000.','₹6,000 में 21 प्रैक्टिकल और 8 थ्योरी कक्षाएँ।')}</p>
    <button className="btn white compact" onClick={()=>show(preview?'example':'admission',{course:'car'})}>{preview?t('View offer','ऑफ़र देखें'):t('Apply Now','आवेदन करें')}<ArrowUpRight/></button>
   </div>
  </div>
  <div className="hero-copy">
   <h1>{lang?<>ड्राइविंग<br/>कौशल विकास<br/>विद्यालय</>:<>Driving Skills<br/>Development<br/>School</>}</h1>
   <div className="finder">
    <p>{preview?t('Preview a sample state and course. These examples are unavailable for enrolment.','राज्य और कोर्स का नमूना देखें। इनका पंजीकरण उपलब्ध नहीं है।'):t('From your first turn to your next licence, find a driving course in Barhuli, Uttar Pradesh.','पहली बार स्टीयरिंग संभालने से लेकर कौशल सुधारने तक, बरहुली में अपना ड्राइविंग कोर्स चुनें।')}</p>
    <Picker label={t('Select your State','राज्य चुनें')} selected={state} items={preview?sampleStates.map(s=>[s,s]):[['up',t('Uttar Pradesh','उत्तर प्रदेश')]]} choose={s=>{setState(s);setProduct('')}}/>
    <Picker label={t('Select a Product','कोर्स चुनें')} selected={product} items={preview?sampleStates.filter(s=>!state||s===state).map(s=>[s,s+' Drivers Ed']):courses.map(c=>[c.id,c.name[lang]+' · '+money(c.fee)])} choose={pickProduct}/>
    {product&&<button className="link" onClick={()=>pickProduct(product)}>{t('View selected course','चुना हुआ कोर्स देखें')} <ArrowUpRight/></button>}
   </div>
  </div>
 </section>
}
const benefits=[
 [BookOpen,'Seven courses','सात कोर्स','Choose car, heavy vehicle, e-rickshaw or specialist training.','कार, भारी वाहन, ई-रिक्शा या विशेष प्रशिक्षण चुनें।'],
 [Route,'Practice tracks','अभ्यास ट्रैक','See where to practise turns, parking and hill starts.','मोड़, पार्किंग और चढ़ाई के अभ्यास के ट्रैक देखें।'],
 [BadgeIndianRupee,'Clear fees','स्पष्ट शुल्क','See the fee and number of classes before you apply.','आवेदन से पहले शुल्क और कक्षाओं की संख्या देखें।'],
 [Monitor,'Driving simulators','ड्राइविंग सिम्युलेटर','Explore the controls in a simulator at the Barhuli campus.','बरहुली परिसर के सिम्युलेटर पर नियंत्रण समझें।'],
 [Languages,'Hindi and English','हिंदी और अंग्रेज़ी','Read or listen to course details in either language.','अपनी भाषा में कोर्स की जानकारी पढ़ें या सुनें।'],
 [MessagesSquare,'Course enquiries','कोर्स की जानकारी','Ask the centre about classes or your preferred batch.','कक्षाओं या अपनी पसंद के बैच के बारे में पूछें।']
]
const previewBenefits=[
 [BookOpen,'Extensive course selection','कोर्स की विविधता','Compare options for different driving goals.','अलग-अलग कोर्स की तुलना करें।'],
 [UserRoundCheck,'Experienced instructors','अनुभवी प्रशिक्षक','Learn alongside an instructor at your own pace.','प्रशिक्षक के साथ अपनी गति से सीखें।'],
 [RefreshCcw,'Money-back guarantee','शुल्क वापसी की गारंटी','Example refund policy for the sample programme.','नमूना कार्यक्रम की शुल्क वापसी नीति।'],
 [Heart,'Customer satisfaction','संतुष्टि','Share feedback at the end of each lesson.','हर कक्षा के बाद अपनी राय दें।'],
 [ShieldCheck,'Trusted education','विश्वसनीय शिक्षा','Build good habits with guided exercises.','मार्गदर्शन के साथ अच्छी आदतें बनाएँ।'],
 [Headphones,'Friendly support','सहयोग','Get help choosing your next lesson.','अगला पाठ चुनने में मदद लें।']
]
export function Benefits(){
 const {t,preview}=useUI()
 return <Rise className="wrap space">
  <section className="why">
   <h2>{t('Convenient learning.','अपनी सुविधा से सीखें।')}<br/>{t('Effective driver education.','प्रभावी ड्राइविंग शिक्षा।')}</h2>
   <p className="muted">{preview?t('Design preview · These example benefits are unconfirmed.','डिज़ाइन पूर्वावलोकन · ये लाभ केवल उदाहरण हैं।'):t('Every course combines practical lessons with time for theory.','हर कोर्स में प्रैक्टिकल और थ्योरी दोनों शामिल हैं।')}</p>
   <div className="benefit-grid grid">{(preview?previewBenefits:benefits).map(([Icon,en,hi,a,b])=><div key={en}>
     <Icon size={44} strokeWidth={1.25}/><h3>{t(en,hi)}</h3><p className="muted">{t(a,b)}</p>
   </div>)}</div>
  </section>
 </Rise>
}
export function Lessons({practical=false}){
 const {t,show}=useUI()
 const Icon=practical?CarFront:BookOpenCheck
 return <Rise className="wrap space">
 <section id={practical?'lessons':'education'} className={'split grid '+(practical?'reverse':'')}>
  <div className="copy">
   <Icon size={40} strokeWidth={1.35}/>
   <h2>{practical?t('In-Car Lessons','कार में अभ्यास'):t('Online Drivers Education','ऑनलाइन ड्राइवर शिक्षा')}</h2>
   <p className="muted">{practical?t('Practise parking, turning and starting on a slope at Barhuli. The light motor vehicle course includes 21 practical classes and 8 theory classes.','बरहुली के ट्रैक पर पार्किंग, मोड़ और चढ़ाई का अभ्यास करें। हल्के वाहन के कोर्स में 21 प्रैक्टिकल और 8 थ्योरी कक्षाएँ हैं।'):t('Start with a short road safety quiz. Check your answers and see why seat belts, attention and pedestrian crossings matter.','सड़क सुरक्षा की छोटी क्विज़ से शुरुआत करें। उत्तर जाँचें और सीट बेल्ट, एकाग्रता तथा पैदल पारपथ का महत्व समझें।')}</p>
   <div className="flex items-center flex-wrap gap-4">
    <button className="btn outline" onClick={()=>practical?show('detail',{course:'car'}):show('quiz')}>{practical?t('View course','कोर्स देखें'):t('Take the quiz','क्विज़ खेलें')}<ArrowUpRight/></button>
    <button className="link" onClick={()=>show('factory',{course:practical?'car':'suv'})}>{t('Original interior','मूल इंटीरियर')}<ArrowUpRight size={17}/></button>
   </div>
  </div>
  <div className="media"><img loading="lazy" src={picture(practical?'factory-dzire':'factory-wagon')} alt={practical?t('Maruti Suzuki Dzire interior','डिज़ायर का आंतरिक चित्र'):t('Maruti Suzuki WagonR dashboard','वैगनआर के डैशबोर्ड का चित्र')}/></div>
 </section></Rise>
}
export function Factory({course}){
 const dz=course==='car',model=dz?'Dzire':'WagonR'
 const {t}=useUI()
 return <Modal wide title={'Maruti Suzuki '+model}>
  <img className="lightbox" alt={model+t(' factory interior',' का मूल इंटीरियर')} src={picture(dz?'factory-dzire':'factory-wagon')}/>
  <p className="muted fine">{t('Manufacturer image. Training vehicles may differ.','निर्माता का चित्र। प्रशिक्षण वाहन अलग हो सकते हैं।')}</p>
  <a className="link" target="_blank" rel="noreferrer" href={'https://www.marutisuzuki.com/arena/'+(dz?'dzire':'wagon-r')+'#car-detail-interior'}>Maruti Suzuki India <ArrowUpRight size={17}/></a>
 </Modal>
}
const assist=[[CircleDot,'Flat Tire Service','टायर सेवा'],[BatteryCharging,'Battery Service','बैटरी सेवा'],[Truck,'Towing','टोइंग'],[Fuel,'Fuel Delivery','ईंधन सेवा'],[KeyRound,'Lockout Service','लॉकआउट सेवा'],[Clock3,'24/7 Support','24 घंटे सहायता']]
const topics=[[Armchair,'Seat belts','सीट बेल्ट'],[Smartphone,'Distractions','एकाग्रता'],[Footprints,'Pedestrians','पैदल यात्री'],[TrafficCone,'Road safety','सड़क सुरक्षा'],[Signpost,'Crossings','पारपथ'],[CarFront,'Passengers','यात्री']]
export function Timer({seconds}){
 const [end]=useState(()=>Date.now()+seconds*1000)
 const [left,setLeft]=useState(seconds)
 useEffect(()=>{
  const tick=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));setLeft(n);if(!n)clearInterval(id)}
  const id=setInterval(tick,1000)
  return ()=>clearInterval(id)
 },[end])
 return <time className="clock" dateTime={'PT'+left+'S'}>{[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(n=>String(n).padStart(2,'0')).join(':')}</time>
}
export function Band(){
 const {t,show,preview}=useUI()
 const group=start=><div className="service-grid">{(preview?assist:topics).slice(start,start+3).map(([Icon,en,hi])=><div key={en}><Icon size={32} strokeWidth={1.3}/>{t(en,hi)}</div>)}</div>
 return <section className="band space"><div className="wrap">
  {group(0)}
  <div className="band-center">
   <h2>{preview?t('One free month of roadside assistance','एक महीने की निःशुल्क रोडसाइड सहायता'):t('How well do you know the road?','सड़क सुरक्षा की आपकी जानकारी कैसी है?')}</h2>
   <p>{preview?t('Design preview only · Sample offer expires in','केवल उदाहरण · शेष समय'):t('Three questions about everyday journeys.','रोज़ की यात्रा से जुड़े तीन सवाल।')}</p>
   {preview&&<Timer seconds={86399}/>}
   <button className="btn glass" onClick={()=>show(preview?'example':'quiz')}>{t('Start Now','शुरू करें')}<ArrowUpRight/></button>
  </div>{group(3)}
 </div></section>
}

const stories=[
 ['mirror','How to keep your attention on the road','सड़क पर ध्यान कैसे बनाए रखें','Set your route while parked. Put your phone out of reach and turn off nonessential alerts. If you need to take a call or check directions, find a safe place to park first.','गाड़ी खड़ी होने पर रास्ता तय करें। फ़ोन को दूर रखें और अनावश्यक सूचनाएँ बंद करें। कॉल करने या रास्ता देखने से पहले सुरक्षित जगह पर गाड़ी खड़ी करें।'],
 ['belt','Why every seat needs a seat belt','हर सीट पर बेल्ट क्यों ज़रूरी है','Before setting off, check that everyone in the front and back has fastened their seat belt. Make that check a habit on short trips too. Children need an appropriate child restraint.','चलने से पहले जाँचें कि आगे और पीछे बैठे सभी लोगों ने सीट बेल्ट लगाई है। छोटी यात्राओं में भी यह ज़रूरी है। बच्चों के लिए उपयुक्त सुरक्षा सीट का उपयोग करें।'],
 ['practice','Reading the signs on a practice track','ट्रैक के संकेत समझें','At Barhuli, the start line, arrows and parking signs mark different parts of the circuit. Explore the gallery to see how a hill ramp differs from the figure-eight track.','बरहुली में शुरुआत की रेखा, तीर और पार्किंग के संकेत ट्रैक के हिस्से बताते हैं। गैलरी में चढ़ाई और आठ के आकार वाले ट्रैक का अंतर देखें।'],
 ['figure-eight','Planning for your first class','पहली कक्षा की तैयारी','Choose a course and compare its practical and theory class counts. Ask the centre about the batch, documents and vehicle before visiting. A requested time still needs confirmation.','कोर्स चुनें और प्रैक्टिकल व थ्योरी की कक्षाओं को देखें। आने से पहले बैच, दस्तावेज़ और वाहन की जानकारी लें। समय की पुष्टि केन्द्र से करें।']
]
export function News(){
 const {show,t}=useUI()
 const [all,expand]=useState(false)
 return <Rise className="wrap space"><section id="news">
  <div className="section-heading flex justify-between items-center gap-4"><h2>{t('Driving and','ड्राइविंग और')}<br/>{t('Safety News','सुरक्षा समाचार')}</h2>
  <button className="btn outline" aria-expanded={all} onClick={()=>expand(!all)}>{all?t('Show less','कम देखें'):t('Explore More','और देखें')}<ArrowUpRight/></button></div>
  <div className="news-grid grid">{stories.slice(0,all?4:2).map(([img,en,hi],i)=><article key={img}>
    <button className="editor-card" onClick={()=>show('article',{index:i})}><span className="media"><img loading="lazy" alt="" src={picture(img)}/></span>
     <span className="card-bottom"><strong>{t(en,hi)}</strong><span className="round"><ArrowUpRight/></span></span></button>
  </article>)}</div>
 </section></Rise>
}
export function Story({index}){
 const {t,show}=useUI()
 const [img,en,hi,a,b]=stories[index]
 return <Modal title={t(en,hi)}>
  <img className="detail-image" src={picture(img)} alt=""/><p className="reading">{t(a,b)}</p>
  {index<2?<a className="link" href={index?'https://www.traffic.delhipolice.gov.in/en/be-safe':'https://www.traffic.delhipolice.gov.in/en/general-safety-guidelines'} target="_blank" rel="noreferrer">{t('Delhi Traffic Police guidance','दिल्ली यातायात पुलिस के निर्देश')} <ArrowUpRight/></a>:<button className="link" onClick={()=>show(index===2?'photo':'enquiry',{index:0})}>{index===2?t('See photos','तस्वीरें देखें'):t('Ask the centre','पूछताछ करें')}<ArrowUpRight/></button>}
 </Modal>
}
export function Footer(){
 const {t,show,lang,preview,togglePreview}=useUI()
 const [feedback,setFeedback]=useState('')
 async function share(){
  const url=location.protocol==='file:'?'':location.href.split('#')[0]
  try{
    if(navigator.share)await navigator.share({title:centre.name[lang],text:centre.name[lang],...(url?{url}:{})})
    else {await navigator.clipboard.writeText(url||centre.name[lang]);setFeedback(t('Copied','कॉपी किया'))}
  }catch(e){if(e.name!=='AbortError')setFeedback(url||centre.name[lang])}
 }
 return <footer>
  <div className="panorama">
   <img loading="lazy" src={picture('forest-road')} alt=""/>
   <div className="wordmark"><span>{lang?'शुभम्':'SHUBHAM'}</span> <small>{lang?'प्रत्यायन चालन प्रशिक्षण केन्द्र':'Accredited Driver Training Centre'}</small></div>
   <a href="#home" aria-label={t('Back to top','ऊपर जाएँ')}><ArrowUpRight strokeWidth={1.25}/></a>
  </div>
  <div className="wrap">
   <div className="footer-grid">
    <div><Brand/><p>{t('Practical and theory classes in Barhuli, Chandauli, Uttar Pradesh.','बरहुली, चन्दौली, उत्तर प्रदेश में प्रैक्टिकल और थ्योरी कक्षाएँ।')}</p></div>
    <div><a href="#courses">{t('Driving School','ड्राइविंग स्कूल')}</a><a href="#education">{t('Drivers Ed','ड्राइवर शिक्षा')}</a><a href="#about">{t('About Us','हमारे बारे में')}</a><a href="#leadership">{t('Leadership','नेतृत्व')}</a><a href="#contact">{t('Contact Us','संपर्क करें')}</a></div>
    <div>{[['privacy','Privacy Policy','गोपनीयता नीति'],['terms','Terms and Conditions','नियम और शर्तें'],['faq','FAQ','सामान्य सवाल'],['settings','Accessibility','सुगम्यता']].map(([kind,en,hi])=><button key={kind} onClick={()=>show(kind)}>{t(en,hi)}</button>)}</div>
    <div><button className="share" onClick={share}><Share2 size={17}/>{t('Share','साझा करें')}</button>
    <div className="flex gap-3">
     {location.protocol!=='file:'&&<a aria-label="Share on Facebook" target="_blank" rel="noreferrer" href={'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href.split('#')[0])}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 23V13h3.5l.65-4H13V6.8c0-1.15.42-2 2.2-2H17V1.2C16 1 15 1 14 1 10.8 1 9 3 9 6.4V9H6v4h3v10Z"/></svg></a>}
     <a target="_blank" rel="noreferrer" aria-label="Share on WhatsApp" href={'https://wa.me/?text='+encodeURIComponent(centre.name[lang]+(location.protocol==='file:'?'':' '+location.href.split('#')[0]))}><MessagesSquare size={20}/></a>
    </div><small role="status">{feedback}</small></div>
   </div>
   <div className="legal flex gap-4 flex-wrap justify-between"><small>© {new Date().getFullYear()} {centre.name[lang]}</small><button onClick={togglePreview}>{preview?t('Return to Barhuli','बरहुली पर लौटें'):t('Design preview','डिज़ाइन पूर्वावलोकन')}</button></div>
  </div>
 </footer>
}
export function Info({kind}){
 const {t,togglePreview}=useUI()
 const data={
  example:['Design preview','डिज़ाइन पूर्वावलोकन','The US courses, prices, guarantee, discount and roadside services are examples only. Enrolment is available only for the Barhuli courses.','अमेरिकी कोर्स, कीमतें, गारंटी, छूट और रोडसाइड सेवाएँ केवल उदाहरण हैं। प्रवेश केवल बरहुली के कोर्स में उपलब्ध है।'],
  privacy:['Privacy Policy','गोपनीयता नीति','Applications and enquiries send your name, phone and course details to the centre’s server for follow-up. A local draft stays on your device. Preferences and guest course selections are stored in your browser. Signed-in users save course choices on the server. Maps load only on request. Contact the centre to ask about your information.','आवेदन और पूछताछ में नाम, फ़ोन और कोर्स की जानकारी केन्द्र के सर्वर पर जाती है। स्थानीय ड्राफ़्ट आपके डिवाइस पर रहता है। प्राथमिकताएँ ब्राउज़र में और लॉगिन के बाद कोर्स सर्वर पर सेव होते हैं। नक्शा केवल अनुरोध पर खुलता है। अपने डेटा के बारे में केन्द्र से संपर्क करें।'],
  terms:['Terms and Conditions','नियम और शर्तें','Submitting a request does not reserve a seat or confirm a batch. Confirm the schedule and vehicle with the centre. The campus gallery shows Barhuli. Other vehicle images illustrate the courses and may differ from the training fleet.','आवेदन से सीट या बैच पक्का नहीं होता। समय और वाहन की पुष्टि केन्द्र से करें। परिसर की तस्वीरें बरहुली की हैं। अन्य वाहन चित्र उदाहरण हैं।'],
  faq:['Frequently asked questions','सामान्य सवाल','How do I apply? Choose a course and select Apply Now. Enter your details, choose a preferred batch and review your request.','आवेदन कैसे करें? कोर्स चुनकर आवेदन करें दबाएँ। विवरण भरें, बैच चुनें और आवेदन की जाँच करें।']
 }
 const [en,hi,a,b]=data[kind]
 return <Modal title={t(en,hi)}><p className="reading">{t(a,b)}</p>
 {kind==='faq'&&<><p className="reading">{t('What does LMV cost? The fee is ₹6,000 for 21 practical and 8 theory classes.','LMV का शुल्क कितना है? 21 प्रैक्टिकल और 8 थ्योरी कक्षाओं का शुल्क ₹6,000 है।')}</p><p>{t('Where is the centre? Barhuli, Chandauli, Uttar Pradesh.','केन्द्र कहाँ है? बरहुली, चन्दौली, उत्तर प्रदेश।')}</p></>}
 {kind==='example'&&<button className="btn solid" onClick={togglePreview}>{t('Return to Barhuli','बरहुली पर लौटें')}</button>}</Modal>
}
