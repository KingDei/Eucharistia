import {RomanOrigin} from "./Traditions"
import {useEffect,useRef,useState,ReactNode} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,Play,Pause,RotateCcw,SkipBack,SkipForward,Volume2,VolumeX} from 'lucide-react'
import {illustrator} from './illustration'
import scenes from './escenas.json'
import misa from './misa.json'

// First scene (one-based) of each of the 25 reading entries, in liturgical order.
export const firstScene=[1,5,7,9,10,11,12,13,14,16,18,19,20,29,30,33,34,40,43,45,50,53,57,60,63]
export const sceneURL=(n:number)=>'#escena-'+n
const sections=['Ritos iniciales','Liturgia de la Palabra','Preparación de los dones','Plegaria eucarística','Rito de la comunión','Ritos de conclusión']
const boundaries=[1,11,20,30,45,60,66]
type Props={initial:number,remember:(id:number)=>void,bookmark:(index:number)=>ReactNode}
export function Player({initial,remember,bookmark}:Props){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [id,setId]=useState(initial)
 const [playing,play]=useState(false)
 const [done,finish]=useState(false)
 const [speed,rate]=useState(1)
 const [voice,narrate]=useState(false)
 const [error,notice]=useState('')
 const [revision,restart]=useState(0)
 const clock=useRef(0)
 const frame=useRef<ReturnType<typeof illustrator>|null>(null)
 const speech=window.speechSynthesis
 const talk=useRef<SpeechSynthesisUtterance|null>(null)
 const article=firstScene.filter(x=>x<=id).length-1
 const chapter=boundaries.filter(x=>x<=id).length-1
 const [title,script]=scenes[id-1]
 const duration=(Math.ceil(script.split(' ').length/2.6)+1)*1000
 function silence(){
  if(talk.current){talk.current=null;speech.cancel();if(speech.paused)speech.resume()}
 }
 function jump(to:number){
  silence();clock.current=0;finish(false);setId(to);restart(r=>r+1)
  history.replaceState(null,'',sceneURL(to))
 }
 useEffect(()=>{frame.current=illustrator(canvas.current!);return silence},[])
 useEffect(()=>{if(initial!==id)jump(initial)},[initial])
 useEffect(()=>{remember(id);frame.current?.(id,0)},[id,revision])
 useEffect(()=>{
  if(!playing){if(talk.current)speech.pause();return}
  if(voice&&speech){
   if(talk.current)speech.resume()
   else{
    const msg=new SpeechSynthesisUtterance(title+'. '+script)
    const voices=speech.getVoices()
    msg.voice=voices.find(v=>v.lang==='es-CO')||voices.find(v=>v.lang.startsWith('es'))||null
    msg.lang=msg.voice?.lang||'es-CO';msg.rate=speed
    talk.current=msg
    msg.onend=()=>{if(talk.current===msg)talk.current=null}
    msg.onerror=()=>{if(talk.current===msg){talk.current=null;narrate(false);notice('No se pudo iniciar la voz. Puedes continuar con el texto en pantalla.')}}
    speech.speak(msg)
   }
  }
  let last=performance.now(),raf=0
  function tick(now:number){
   clock.current+=Math.min(180,Math.max(0,now-last))*speed;last=now
   frame.current?.(id,Math.min(1,clock.current/duration))
   if(clock.current>=duration&&(!talk.current||clock.current>duration*2+4000)){
    if(id===65){silence();play(false);finish(true)}else jump(id+1)
   }else raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
  return ()=>cancelAnimationFrame(raf)
 },[playing,id,speed,voice,revision])
 function toggle(){if(done)jump(1);play(!playing)}
 return <main className="theater">
 <RomanOrigin/>
 <div className="filmHead"><a href="#misa"><ArrowLeft size={16}/> Índice de la Misa</a><small>Escena {id} de 65</small></div>
 <section className="screen">
 <canvas ref={canvas} width="1280" height="478" aria-label={'Misa animada · '+title} onClick={toggle}/>
 <div className="caption"><small>{sections[chapter]}</small><h1>{title}</h1><p>{script}</p></div>
 <input aria-label="Ir a la escena" type="range" min={1} max={65} value={id} onChange={e=>jump(+e.target.value)}/>
 <div className="controls">
 <button disabled={id===1} aria-label="Escena anterior" onClick={()=>jump(id-1)}><SkipBack/></button>
 <button className="cta" onClick={toggle}>{playing?<Pause/>:<Play/>}{playing?'Pausar':done?'Reiniciar':clock.current?'Continuar':'Reproducir'}</button>
 <button disabled={id===65} aria-label="Escena siguiente" onClick={()=>jump(id+1)}><SkipForward/></button>
 <button aria-label="Repetir escena" title="Repetir escena" onClick={()=>{jump(id);play(true)}}><RotateCcw/></button>
 <button className="voice" disabled={!speech} aria-pressed={voice} aria-label="Narración" onClick={()=>{silence();notice('');narrate(!voice);if(!voice){jump(id);play(true)}}}>{voice?<Volume2/>:<VolumeX/>} Voz</button>
 <select aria-label="Velocidad" value={speed} onChange={e=>{rate(+e.target.value);if(voice)jump(id)}}>{[.8,1,1.25,1.5].map(v=><option key={v} value={v}>{v}×</option>)}</select>
 </div></section>
 {(!speech||error)&&<p role="status">{error||'Este navegador no dispone de narración de voz.'}</p>}
 <div className="filmNav"><select aria-label="Elegir escena" value={id} onChange={e=>jump(+e.target.value)}>{sections.map((section,j)=><optgroup label={section} key={section}>{scenes.slice(boundaries[j]-1,boundaries[j+1]-1).map(([t],a)=><option key={t} value={boundaries[j]+a}>{boundaries[j]+a}. {t}</option>)}</optgroup>)}</select>
 <a href={'#paso-'+(article+1)}><BookOpen size={20}/><span>Leer en la guía <strong>{misa[article][0]}</strong></span><ArrowRight size={16}/></a>{bookmark(article)}</div>
 <p className="note">Misa dominical del Tiempo Ordinario. Algunos gestos son opcionales o se realizan a la vez. La voz depende del dispositivo.</p>
 </main>
}
