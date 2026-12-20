import React, {useState,useRef,useEffect} from 'react'
import { motion } from 'framer-motion'
import { CarFront, BookOpen, ChevronLeft, ChevronRight, Columns2, Box, LayoutGrid } from 'lucide-react'
import { courses, money, courseFor } from './model.js'
import { useUI,Modal,picture } from './shared.jsx'

export function Courses(){
 const {t,lang,show,quiet}=useUI()
 const [all,toggle]=useState(false)
 const strip=useRef()
 const [pos,setPos]=useState(0)
 const [end,setEnd]=useState(4)
 function measure(){
   const row=strip.current
   if(!row||!row.children[1])return
   const width=row.children[1].offsetLeft-row.children[0].offsetLeft
   if(width<=0)return
   setPos(row.scrollWidth-row.clientWidth-row.scrollLeft<2?Math.ceil((row.scrollWidth-row.clientWidth-2)/width):Math.round(row.scrollLeft/width))
   setEnd(Math.max(0,Math.ceil((row.scrollWidth-row.clientWidth-2)/width)))
 }
 useEffect(()=>{measure(); window.addEventListener('resize',measure);return()=>window.removeEventListener('resize',measure)},[all])
 function go(i){
   const row=strip.current
   const x=row.children[i<0?end:i>end?0:i]
   row.scrollTo({left:x.offsetLeft-row.children[0].offsetLeft,behavior:quiet?'instant':'smooth'})
 }
 return <section id="courses" className="courses">
   <div className="wrap">
    <div className="section-heading flex items-center justify-between gap-4">
      <h2><i className="accent"/>{t('Courses & Fees','कोर्स और शुल्क')}</h2>
      <div className="course-actions flex items-center">
       <button className="btn outline compact" onClick={()=>show('compare')}><Columns2 size={19}/>{t('Compare','तुलना करें')}<span className="more-label">{t('Courses','')}</span></button>
       {!all&&<><button className="round" aria-label={t('Previous course','पिछला कोर्स')} onClick={()=>go(pos-1)}><ChevronLeft/></button><button className="round" aria-label={t('Next course','अगला कोर्स')} onClick={()=>go(pos+1)}><ChevronRight/></button></>}
      </div>
    </div>
    <div ref={strip} onScroll={measure} className={'course-strip '+(all?'expanded':'')} aria-label={t('Courses','कोर्स')}>
     {courses.map((c,i)=><article key={c.id} className={'course-card tone-'+i}>
      <div className="car-stage">
       <img alt="" src={picture(c.id)} loading={i>2?'lazy':'eager'} draggable="false"/>
       {i===0&&<button className="view3d" onClick={()=>show('vehicle')}><Box size={16}/>3D</button>}
      </div>
      <div className="course-info">
       <h3>{c.name[lang]}</h3>
       <div className="lessons flex items-center">
        <span><CarFront/><b>{c.practical}</b> {t('Practical','प्रैक्टिकल')}<span className="sr-only">{t(' classes',' कक्षाएँ')}</span></span><span><BookOpen/><b>{c.theory}</b> {t('Theory','थ्योरी')}<span className="sr-only">{t(' classes',' कक्षाएँ')}</span></span>
       </div>
       <div className="fee-row flex items-center justify-between">
        <strong>{money(c.fee)}</strong>
        <motion.button whileTap={{scale:quiet?1:.97}} className="btn solid compact" onClick={()=>show('enquiry',{course:c.id})}>{t('Enquire now','पूछताछ करें')}</motion.button>
       </div>
      </div>
     </article>)}
    </div>
    <div className="course-foot flex flex-wrap justify-between items-center gap-3">
      {!all&&<div className="dots flex items-center" aria-label={t('Course pages','कोर्स के पन्ने')}>{Array.from({length:end+1},(_,i)=><button key={i} aria-current={pos===i?'true':undefined} aria-label={t('Go to course ','कोर्स देखें ')+(i+1)} onClick={()=>go(i)}/>)}</div>}
      <button className="link" onClick={()=>{toggle(!all);if(all)document.getElementById('courses').scrollIntoView()}}><LayoutGrid size={18}/>{all?t('Show carousel','कम दिखाएँ'):t('View all 7 courses','सभी 7 कोर्स देखें')}</button>
    </div>
   </div>
 </section>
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
    <img src={picture(c.id)} alt=""/><h3>{c.name[lang]}</h3>
    <dl>{[[t('Course fee','कोर्स शुल्क'),money(c.fee)],[t('Practical classes','प्रैक्टिकल कक्षाएँ'),c.practical],[t('Theory classes','थ्योरी कक्षाएँ'),c.theory],[t('Total classes','कुल कक्षाएँ'),c.practical+c.theory]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <button className="btn yellow w-full" onClick={()=>show('admission',{course:id})}>{t('Apply Now','आवेदन करें')}</button>
   </div>
  })}</div>
 </Modal>
}
