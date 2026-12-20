import React, {createContext, useContext, useEffect, useRef} from 'react'
import { X, Phone, MapPin } from 'lucide-react'
import { centre } from './config.js'
export const UI = createContext(null)
export const useUI = () => useContext(UI)
export const picture = id => './images/' + id + '.webp'
export function Brand(){
  const {t,lang}=useUI()
  return <a className="brand flex items-center" href="#home" aria-label={centre.name[lang]+t(' · Home',' · होम')}>
    <img width="61" height="52" alt="" src="./road.svg"/>
    <span>{centre.brand[lang]}<small>{t('ADTC · BARHULI','एडीटीसी · बरहुली')}</small></span>
  </a>
}
export function Modal({children,wide=false,title}) {
  const {close,t} = useUI()
  const ref = useRef()
  useEffect(()=>{
    const dialog=ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{dialog.close(); document.body.style.overflow=old}
  },[])
  return <dialog ref={ref} aria-labelledby="dialog-heading" className={wide?'wide':''}
    onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
    <div className="dialog-in">
      <div className="dialog-top flex items-center justify-between gap-3"><h2 id="dialog-heading">{title}</h2>
        <button className="round" onClick={close} aria-label={t('Close','बंद करें')}><X/></button>
      </div>
      {children}
    </div>
  </dialog>
}
export function WhatsApp(){
 return <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M5 23.5a13 13 0 1 1 4 4L3 29Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/><path fill="currentColor" d="M11 9q1-1 2 .5l1.4 3q.3.7-1 2.1-.5.5 0 1.2 2 3.2 5.1 4.2.7.2 1.7-1.5.6-.7 1.3-.4l3 1.5c.8.6-.2 3.4-2.1 3.9-3.5.9-11.4-3.3-13.1-9.4Q8.5 11 11 9Z"/></svg>
}
export const waLink = message => 'https://wa.me/'+centre.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(message)
export function ContactAction({wa=false, floating=false}) {
 const {t,show}=useUI()
 const number = wa?centre.whatsapp:centre.phone
 const label = wa?'WhatsApp':t('Call us','कॉल करें')
 const icon = wa?<WhatsApp/>:<Phone size={floating?24:21} fill={floating?'currentColor':'none'}/>
 const props = {className:(floating?'float-action ':'contact-action ')+(wa?'wa':'call'), title:label, 'aria-label':floating?label:undefined}
 const content = <>{icon}{!floating&&<span>{label}<b>{number||t('Number pending','नंबर अभी उपलब्ध नहीं है')}</b></span>}</>
 if(number) return <a {...props} href={wa?waLink(t('Hello Shubham ADTC, I’d like to know about driving courses.','नमस्ते, मुझे ड्राइविंग कोर्स की जानकारी चाहिए।')):'tel:'+number} target={wa?'_blank':undefined} rel="noreferrer">{content}</a>
 return <button {...props} onClick={()=>show('enquiry',{channel:label})}>{content}</button>
}
export function MiniLocation(){
 const {t}=useUI()
 return <div className="location flex items-center gap-2"><MapPin size={19} strokeWidth={2.4}/>{t('Barhuli, Uttar Pradesh','बरहुली, उत्तर प्रदेश')}</div>
}
