import React,{useRef,useState,useEffect} from 'react'
import {RotateCcw} from 'lucide-react'
import {useUI,Modal,picture} from './shared.jsx'

// Body panels are lofted through transverse profiles along the length of the car.
export function buildCar(T,host) {
  const scene=new T.Scene(),car=new T.Group()
  scene.add(car)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1))
  host.appendChild(renderer.domElement)
  const camera=new T.OrthographicCamera(-3,3,2,-2,.1,100)
  camera.position.set(0,3.1,10);camera.lookAt(0,.81,0)
  const mat=(color,metalness=.12,roughness=.42)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
  const paint=mat(0xfafaff,.16,.21),dark=mat(0x171923),rubber=mat(0x191720,0,.86),chrome=mat(0xb8c5db,.45,.28)
  const glass=mat(0x22354d,.4,.14),gold=mat(0xffbd00),purple=mat(0x511495),red=mat(0xe82329),light=mat(0xeaf7ff)
  const mesh=(geo,material,x=0,y=0,z=0)=>{
    const m=new T.Mesh(geo,material);m.position.set(x,y,z);car.add(m);return m
  }
  function box(x,y,z,w,h,d,m){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z)}
  function panel(points,material){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
    geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
    return mesh(geo,material)
  }
  const hull=[[-2.16,.69,.54,.33],[-2.08,.84,.85,.24],[-1.85,.90,.94,.22],[-1.08,.94,1.01,.22],[.5,.94,1.03,.22],[1.84,.92,1.08,.22],[2.09,.85,1,.24],[2.17,.73,.75,.31]]
  function profile([x,w,h,b]){
    return [[x,b,-w*.9],[x,.46,-w],[x,h-.08,-w],[x,h,-w*.84],[x,h+.015,0],[x,h,w*.84],[x,h-.08,w],[x,.46,w],[x,b,w*.9]]
  }
  function skin(rows,material){
    rows.slice(1).forEach((row,i)=>row.slice(1).forEach((p,j)=>panel([rows[i][j],row[j],p,rows[i][j+1]],material)))
  }
  skin(hull.map(profile),paint)
  const roof=[[-1.12,1,.82],[-.43,1.50,.675],[-.29,1.55,.675],[1.20,1.55,.669],[1.43,1.49,.68],[1.95,1.06,.804]]
  skin(roof.map(([x,h,w])=>[[x,h,-w],[x,h+.055,0],[x,h,w]]),paint)
  panel([[-1.117,1.024,-.814],[-.426,1.533,-.67],[-.426,1.533,.67],[-1.117,1.024,.814]],glass).position.y=.035
  panel([[1.43,1.56,-.676],[1.95,1.125,-.77],[1.95,1.125,.77],[1.43,1.56,.676]],glass)
  for(const s of [-1,1]){
    const at=(x,y)=>[x,y,s*(.826-.27*(y-1))]
    panel([at(-1.14,1),at(-.43,1.5),at(1.43,1.5),at(1.95,1.02)],dark)
    panel([at(-.43,1.5),at(-.29,1.55),at(1.2,1.55),at(1.43,1.49)],paint)
    for(const coords of [[[-1,1.041],[-.405,1.46],[.33,1.46],[.33,1.046]],[[.416,1.046],[.416,1.46],[1.34,1.46],[1.78,1.07]]])
      panel(coords.map(([x,y])=>at(x,y)),glass).position.z=s*.012
    box(-.78,1.045,.949*s,.24,.12,.16,paint)
    box(-.78,1.045,.878*s,.10,.068,.18,dark)
    for(const x of [.13,1.14])box(x,.833,.946*s,.185,.036,.032,chrome)
    box(.12,.441,.945*s,2.18,.076,.012,purple)
    box(.12,.385,.945*s,2.18,.032,.012,gold)
    for(const x of [-1.39,1.39]){
      function disk(r,depth,offset,material){
        const m=mesh(new T.CylinderGeometry(r,r,depth,48),material,x,.413,s*offset)
        m.rotation.x=Math.PI/2
      }
      disk(.43,.055,.947,dark);disk(.406,.259,.894,rubber);disk(.282,.024,1.026,chrome);disk(.248,.031,1.03,dark)
      for(let a=0;a<Math.PI*2;a+=Math.PI/5){
        box(x+.145*Math.sin(a),.413+.145*Math.cos(a),1.054*s,.041,.213,.021,chrome).rotation.z=-a
      }
      disk(.091,.026,1.064,chrome);disk(.049,.02,1.079,dark)
    }
    box(-2.113,.735,.591*s,.094,.112,.405,light).rotation.z=.12
    box(-2.128,.664,.677*s,.064,.047,.23,gold)
    box(2.119,.827,.597*s,.087,.156,.403,red)
    box(2.121,.711,.6*s,.08,.046,.36,light)
  }
  box(-2.119,.529,0,.114,.42,.918,dark)
  for(let y=.38;y<.721;y+=.078)box(-2.18,y,0,.018,.011,.84,chrome)
  box(-2.21,.503,0,.036,.13,.5,light)
  box(2.13,.53,0,.082,.404,1.49,paint)
  box(2.18,.59,0,.01,.147,.52,light)
  box(.26,1.709,0,.29,.227,.53,light)
  box(.109,1.709,.035,.012,.154,.046,red);box(.109,1.652,-.013,.012,.04,.134,red)
  scene.add(new T.HemisphereLight(0xffffff,0xd4c4e7,1.85))
  for(const [x,y,z,p] of [[-4,7,4,2.5],[4,3,-3,1.7],[0,4,6,.7]]){
    const sun=new T.DirectionalLight(0xffffff,p);sun.position.set(x,y,z);scene.add(sun)
  }
  const render=()=>renderer.render(scene,camera)
  function resize(){
    const w=host.clientWidth||600,h=host.clientHeight||320
    renderer.setSize(w,h,false)
    camera.right=Math.max(2.72,1.32*w/h)
    camera.left=-camera.right;camera.top=camera.right*h/w;camera.bottom=-camera.top
    camera.updateProjectionMatrix();render()
  }
  const watcher=new ResizeObserver(resize);watcher.observe(host);resize()
  return {
    draw(angle,color){car.rotation.y=angle*Math.PI/180;paint.color.set(color);render()},
    dispose(){
      watcher.disconnect()
      car.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
      renderer.dispose();renderer.domElement.remove()
    }
  }
}
export function Vehicle(){
 const {t,show}=useUI()
 const host=useRef(),instance=useRef(),pointer=useRef()
 const [angle,turn]=useState(38),[color,paint]=useState('#fafaff'),[state,ready]=useState('loading')
 useEffect(()=>{
  let active=true
  import('three').then(T=>{
    if(!active)return
    instance.current=buildCar(T,host.current)
    ready('ready')
  }).catch(()=>{if(active)ready('fallback')})
  return ()=>{active=false;instance.current?.dispose()}
 },[])
 useEffect(()=>{instance.current?.draw(angle,color)},[angle,color,state])
 return <Modal title={t('Training car in 3D','3D में प्रशिक्षण कार')} wide>
  <div className="viewer" ref={host} onPointerDown={e=>{pointer.current={x:e.clientX,angle};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{
    if(pointer.current) turn(Math.round((pointer.current.angle+(e.clientX-pointer.current.x)*.72+3600)%360))
  }} onLostPointerCapture={()=>{pointer.current=null}}>
   {state==='fallback'&&<img src={picture('car')} alt={t('Illustrative training car','प्रतीकात्मक कार')}/>}
  </div>
  <div className="viewer-meta">
   {state==='fallback'?<p>{t('3D is unavailable on this device. Showing a sample car.','इस डिवाइस पर 3D उपलब्ध नहीं है। एक उदाहरण दिखाया गया है।')}</p>:state==='loading'?<p role="status">{t('Loading 3D…','3D लोड हो रहा है…')}</p>:<>
    <label>{t('Drag to rotate the sample car','उदाहरण कार को घुमाने के लिए खींचें')} · {angle}°<input type="range" min="0" max="360" value={angle} onChange={e=>turn(Number(e.target.value))}/></label>
    <div className="flex items-center justify-between gap-3">
     <div className="swatches">{[['#fafaff','Pearl','सफ़ेद'],['#6927c5','Violet','बैंगनी'],['#ffbb12','Gold','सुनहरा'],['#d82829','Red','लाल']].map(([c,en,hi])=><button key={c} style={{background:c}} aria-pressed={c===color} aria-label={t(en,hi)} onClick={()=>paint(c)}/>)}</div>
     <button className="link" onClick={()=>{turn(38);paint('#fafaff')}}><RotateCcw size={17}/>{t('Reset','रीसेट')}</button>
    </div>
   </>}
  </div>
  <button className="btn yellow w-full" onClick={()=>show('admission',{course:'car'})}>{t('Apply for LMV','LMV के लिए आवेदन करें')}</button>
 </Modal>
}
