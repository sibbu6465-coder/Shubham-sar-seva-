import React, {useState} from 'react'
import {ArrowUpRight, Columns2, Bookmark, Check} from 'lucide-react'
import {courses,money,courseFor} from './model.js'
import {useUI,Modal,picture} from './shared.jsx'
import {sampleStates,Rise} from './Landing.jsx'

const featured=['car','suv','truck','rickshaw','engine','safety','fire'].map(courseFor)
export const coursePhoto=id=>({engine:'wagon-cabin',safety:'mirror',fire:'dzire-cabin'}[id]||id)
const vehicles={car:'Maruti Suzuki Dzire',suv:'Maruti Suzuki WagonR',truck:'Cargo truck',rickshaw:'E-rickshaw'}
export function Courses(){
 const {t,lang,show,preview}=useUI()
 const [all,toggle]=useState(false)
 return <section id="courses" className="wrap space">
  <div className="section-heading flex items-center justify-between gap-4">
   <h2>{t('Popular Courses','लोकप्रिय कोर्स')}</h2>
   <button className="btn outline" onClick={()=>preview?show('example'):toggle(!all)} aria-expanded={all}>{all?t('Show less','कम देखें'):t('Explore More','और देखें')}<ArrowUpRight/></button>
  </div>
  {preview&&<p className="note">{t('Design preview · US courses and prices are examples only.','डिज़ाइन पूर्वावलोकन · अमेरिकी कोर्स और शुल्क केवल उदाहरण हैं।')}</p>}
  <div className="card-grid grid">
   {featured.slice(0,all?7:3).map((c,i)=>{
    const name=preview?sampleStates[i]+' Driving Course':c.name[lang]
    return <article key={c.id}>
     <button className="editor-card" onClick={()=>show(preview?'example':'detail',{course:c.id})}>
      <span className="media"><img loading="lazy" src={picture(coursePhoto(c.id))} alt={vehicles[c.id]||''}/></span>
      <span className="card-bottom">
       <span><strong>{name}</strong><span className="price">{preview?['$45','$59','$39'][i]:money(c.fee)}</span></span><span className="round"><ArrowUpRight/></span>
      </span>
     </button>
     {!preview&&<div className="class-info">
      <span>{c.practical} {t('practical','प्रैक्टिकल')} · {c.theory} {t('theory classes','थ्योरी कक्षाएँ')}</span>
      <button className="link" onClick={()=>show('enquiry',{course:c.id})}>{t('Enquire','पूछताछ')}<ArrowUpRight size={16}/></button>
     </div>}
    </article>
   })}
  </div>
  {!preview&&<div className="course-foot flex justify-between items-center flex-wrap gap-3">
   <button className="link" onClick={()=>show('compare')}><Columns2 size={19}/>{t('Compare courses','कोर्स की तुलना')}</button>
   <button className="link" onClick={()=>show('admission')}>{t('Apply Now','आवेदन करें')}<ArrowUpRight size={18}/></button>
  </div>}
 </section>
}
export function Detail({course}){
 const {t,lang,show,saved,saveCourse,saving,saveError}=useUI()
 const c=courseFor(course)
 const marked=saved.includes(course)
 return <Modal title={c.name[lang]}>
  <img className="detail-image" src={picture(coursePhoto(course))} alt={vehicles[course]||''}/>
  <dl>{[[t('Course fee','कोर्स शुल्क'),money(c.fee)],[t('Practical classes','प्रैक्टिकल कक्षाएँ'),c.practical],[t('Theory classes','थ्योरी कक्षाएँ'),c.theory]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  <div className="flex gap-3 flex-wrap">
   <button className="btn solid" onClick={()=>show('admission',{course})}>{t('Apply Now','आवेदन करें')}<ArrowUpRight/></button>
   <button className="btn outline" onClick={()=>show('enquiry',{course})}>{t('Enquire','पूछताछ करें')}</button>
  </div>
  {saveError&&<p role="alert">{saveError}</p>}<div className="flex gap-4 flex-wrap fine">
   <button className="link" disabled={saving} aria-pressed={marked} onClick={()=>saveCourse(course)}>{marked?<Check size={17}/>:<Bookmark size={17}/>}{marked?t('Saved','सेव किया'):t('Save course','सेव करें')}</button>
   {['car','suv'].includes(course)&&<button className="link" onClick={()=>show('factory',{course})}>{t('Original interior','मूल इंटीरियर')}<ArrowUpRight size={16}/></button>}
  </div>
 </Modal>
}
export function Compare(){
 const {t,lang,show}=useUI()
 const [ids,set]=useState(['car','truck'])
 return <Modal title={t('Compare courses','कोर्स की तुलना')} wide>
  <p className="muted">{t('Choose any two courses to compare fees and classes.','शुल्क और कक्षाओं की तुलना करने के लिए दो कोर्स चुनें।')}</p>
  <div className="comparison grid grid-cols-2 gap-4">{ids.map((id,i)=>{
   const c=courseFor(id)
   return <div key={i}>
    <label>{t('Course ','कोर्स ')+(i+1)}<select value={id} onChange={e=>set(ids.map((k,j)=>i===j?e.target.value:k))}>
      {courses.map(k=><option key={k.id} value={k.id} disabled={ids[1-i]===k.id}>{k.name[lang]}</option>)}
    </select></label>
    <img src={picture(coursePhoto(c.id))} alt=""/><h3>{c.name[lang]}</h3>
    <dl>{[[t('Course fee','कोर्स शुल्क'),money(c.fee)],[t('Practical classes','प्रैक्टिकल कक्षाएँ'),c.practical],[t('Theory classes','थ्योरी कक्षाएँ'),c.theory],[t('Total classes','कुल कक्षाएँ'),c.practical+c.theory]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <button className="btn yellow w-full" onClick={()=>show('admission',{course:id})}>{t('Apply Now','आवेदन करें')}</button>
   </div>
  })}</div>
 </Modal>
}
