import React,{useState} from 'react'
import {ArrowUpRight, X} from 'lucide-react'
import {courseFor} from './model.js'
import {Modal,useUI} from './shared.jsx'

// Only course IDs are stored. A private study code is the key to a saved list.
export async function study(action,code,ids){
 if(location.protocol==='file:'){
  const key='shubham-study-'+code
  if(action!=='create'&&!localStorage.getItem(key))throw Error()
  if(action!=='login')localStorage.setItem(key,JSON.stringify(ids))
  return JSON.parse(localStorage.getItem(key))
 }
 const response=await fetch('./api/study',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,code,ids})})
 if(!response.ok)throw Error(response.status===404?'missing':'unavailable')
 const data=await response.json()
 if(!Array.isArray(data.ids))throw Error()
 return data.ids
}
export function Login(){
 const {t,lang,saved,show,profile,setProfile,saveCourse,saving,saveError}=useUI()
 const [code,enter]=useState(''),[error,report]=useState(''),[busy,wait]=useState(false)
 async function login(create){
   wait(true);report('')
   try{
    const key=create?crypto.randomUUID():code.trim()
    const ids=await study(create?'create':'login',key,saved)
    setProfile({code:key,ids})
   }catch{report(t('Check your study code and try again. Online accounts require the centre’s server.','कोड जाँचकर फिर कोशिश करें। ऑनलाइन लॉगिन के लिए केन्द्र का सर्वर ज़रूरी है।'))}
   finally{wait(false)}
 }
 return <Modal title={profile?t('My courses','मेरे कोर्स'):t('Student login','विद्यार्थी लॉगिन')}>
  <p className="muted reading">{location.protocol==='file:'?t('Local preview. Study codes work only in this browser.','स्थानीय पूर्वावलोकन। कोड सिर्फ़ इसी ब्राउज़र में काम करता है।'):t('Your private study code opens your saved course list. Keep a copy for your next visit.','आपके निजी कोड से सेव किए गए कोर्स खुलते हैं। अगली बार के लिए इसे सँभालकर रखें।')}</p>
  {profile?<><details className="note" open><summary>{t('Show my private study code','मेरा निजी कोड देखें')}</summary><code>{profile.code}</code></details>
   <button className="link" onClick={()=>setProfile(null)}>{t('Log out','लॉग आउट')}</button></>:
   <form className="grid gap-3" onSubmit={e=>{e.preventDefault();login(false)}}>
    <label>{t('Study code','स्टडी कोड')}<input required type="password" autoComplete="off" value={code} onChange={e=>enter(e.target.value)}/></label>
    {error&&<p className="error" role="alert">{error}</p>}
    <button disabled={busy} className="btn solid">{t('Login','लॉगिन')}<ArrowUpRight/></button>
    <button type="button" disabled={busy} className="link" onClick={()=>login(true)}>{t('New here? Create a study code','नए हैं? स्टडी कोड बनाएँ')}</button>
   </form>}
  <h3 className="fine">{t('Saved courses','सेव किए गए कोर्स')}</h3>
  {saved.map(id=><div key={id} className="flex justify-between items-center gap-2"><button className="link" onClick={()=>show('detail',{course:id})}>{courseFor(id)?.name[lang]}</button><button className="round" disabled={saving} onClick={()=>saveCourse(id)} aria-label={t('Remove ','हटाएँ ')+courseFor(id)?.name[lang]}><X/></button></div>)}
  {saveError&&<p role="alert">{saveError}</p>}
  {!saved.length&&<p className="muted fine">{t('Open a course and select Save course to add it here.','कोर्स खोलकर सेव करें दबाएँ।')}</p>}
 </Modal>
}
