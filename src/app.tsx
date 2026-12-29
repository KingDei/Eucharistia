import {RomanOrigin,Traditions} from "./Traditions"
import {Player,firstScene,sceneURL} from "./Player"
import {CirclePlay} from "lucide-react"
import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight,ArrowLeft,Bookmark,Church,BookOpen,Sun,Wine,ChevronRight,Check,ExternalLink,Menu,X,List,BookOpenText} from 'lucide-react'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './style.css'
import misa from './misa.json'

const misal='https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_sp.html'
const catecismo='https://www.vatican.va/archive/catechism_sp/p2s2c1a3_sp.html'
const sections=['Ritos iniciales','Liturgia de la Palabra','Liturgia eucarística','Ritos de conclusión']
const starts=[0,5,12,23,25]
const groups=[Church,BookOpen,Wine,Sun]
const group=(n:number)=>starts.findIndex(x=>x>n)-1
const number=(n:number)=>String(n+1).padStart(2,'0')
const step=(n:number)=>'#paso-'+(n+1)
function useLocal<T,>(key:string,initial:T){
 const [value,set]=useState<T>(()=>{try{return JSON.parse(localStorage.getItem(key)??'null')??initial}catch{return initial}})
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}},[value])
 return [value,set] as const
}
function App(){
 const [hash,route]=useState(location.hash)
 const [open,menu]=useState(false)
 const [saved,save]=useLocal<number[]>('eucharistia.saved',[])
 const [last,remember]=useLocal('eucharistia.last',-1)
 const [large,resize]=useLocal('eucharistia.large',false)
 const i=misa.findIndex((_,j)=>step(j)===hash)
 const k=sections.findIndex((_,j)=>hash==='#parte-'+j)
 const [recent,setRecent]=useLocal('eucharistia.scene',1)
 const scene=Number(hash.match(/^#escena-(\d+)$/)?.[1]||0)
 const watching=scene>=1&&scene<=65
 const movie=sceneURL(recent)
 const catalog=hash==='#tradiciones'
 const home=catalog||!hash||hash==='#inicio'
 const fav=hash==='#guardados'
 const sources=hash==='#fuentes'
 const [name,ref,meaning,action]=misa[i]||[]
 const toggle=(j:number)=>save(saved.includes(j)?saved.filter(x=>x!==j):[...saved,j])
 useEffect(()=>{
  const change=()=>{route(location.hash);menu(false);window.scrollTo(0,0)}
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])
 useEffect(()=>{
  if(catalog){const list=document.getElementById('tradiciones');list?.focus({preventScroll:true});list?.scrollIntoView()}
 },[catalog])
 useEffect(()=>{if(i>=0)remember(i);document.title=((catalog?'Tradiciones litúrgicas':'')||(watching?'Misa animada':'')||name||sections[k]||(home?'El misterio de la fe':fav?'Guardados':sources?'Fuentes':'La Santa Misa'))+' · Eucharistia'},[hash])
 const mark=(j:number)=><button className="mark" aria-pressed={saved.includes(j)} aria-label={saved.includes(j)?'Quitar de guardados':'Guardar '+misa[j][0]} onClick={()=>toggle(j)}><Bookmark fill={saved.includes(j)?'currentColor':'none'}/></button>
 const rows=(part:number)=>misa.map(([title],j)=>group(j)===part&&(!fav||saved.includes(j))&&<div className="row" key={j}><a href={step(j)}><small>{number(j)}</small>{title}<ChevronRight size={17}/></a>{mark(j)}</div>)
 return <>
 <header><div className="wrap bar"><a className="brand" href="#inicio"><img src="sello.svg" alt=""/>Eucharistia</a>
 <nav className={open?'open':''} onClick={()=>menu(false)}><a className={home&&!catalog?'on':''} href="#inicio">Inicio</a><a className={!home&&!fav&&!sources&&!watching?'on':''} href="#misa">La Santa Misa</a><a className={watching?"on":""} href={movie}>Misa animada</a><a className={catalog?'on':''} href="#tradiciones">Tradiciones</a><a className={sources?'on':''} href="#fuentes">Fuentes</a></nav>
 <a className="saved" href="#guardados" aria-label="Guardados"><Bookmark size={18}/> <span>Guardados</span>{saved.length||''}</a>
 <button className="menu" aria-expanded={open} aria-label="Menú" onClick={()=>menu(!open)}>{open?<X/>:<Menu/>}</button></div></header>
 {home?<main><section className="hero"><div className="wrap"><RomanOrigin/>
 <h1>El misterio <em>de la fe</em></h1>
 <p>Descubre el sentido de cada gesto, palabra y silencio de la Santa Misa.</p>
 <div className="choices"><a className="cta" href={step(Math.max(last,0))}>{last<0?'Leer la guía':'Seguir leyendo'}<ArrowRight size={19}/></a><a className="watch" href={movie}><CirclePlay size={21}/>{recent>1?'Continuar animación':'Ver Misa animada'}</a></div>
 </div></section>
 <section className="wrap overview"><div className="title"><h2>La Santa Misa <em>paso a paso</em></h2><a href="#misa"><List size={18}/> Ver índice completo</a></div>
 <div className="cards">{groups.map((Icon,j)=><a key={j} href={'#parte-'+j}><div><Icon size={39} strokeWidth={1.25}/><small>{['I','II','III','IV'][j]}</small></div><h3>{sections[j]}</h3><div>{starts[j+1]-starts[j]} momentos <ArrowRight size={18}/></div></a>)}</div></section><Traditions/></main>:
 watching?<Player initial={scene} remember={setRecent} bookmark={mark} />:
 <main className="paper"><RomanOrigin/><a className="back" href={i>=0?'#parte-'+group(i):k>=0?'#misa':'#inicio'}><ArrowLeft size={16}/>{i>=0?sections[group(i)]:k>=0?'Índice completo':'Inicio'}</a>
 {i>=0?<article className={large?'large':''}><div className="tools"><small>Momento {number(i)} de 25</small><button aria-label="Letra grande" aria-pressed={large} onClick={()=>resize(!large)}>Aa</button>{mark(i)}</div>
 <progress value={i+1} max="25"/><h1>{name}</h1><a className="watch inline" href={sceneURL(recent>=firstScene[i]&&recent<(firstScene[i+1]??66)?recent:firstScene[i])}><CirclePlay/> Ver en la Misa animada</a><p>{meaning}</p>
 <aside><small>Cómo participar</small><p>{action}</p></aside>
 <a className="ref" href={misal} target="_blank" rel="noreferrer">Instrucción General del Misal Romano, nn. {ref} <ExternalLink size={14}/></a>
 <div className="actions">{i>0&&<a href={step(i-1)}><ArrowLeft size={16}/> Anterior</a>}<a className="cta" onClick={()=>{if(i===24)remember(-1)}} href={i===24?'#fin':step(i+1)}>{i===24?'Finalizar':'Siguiente'} <ArrowRight size={17}/></a></div></article>
 :sources?<><small>Biblioteca</small><h1>Fuentes</h1><p>Esta guía catequética explica la Misa del rito romano. Las meditaciones son originales. Para consultar los textos oficiales, visita la Santa Sede.</p>{[[misal,'Instrucción General del Misal Romano · 46–90'],[catecismo,'Catecismo de la Iglesia Católica · 1322–1419']].map(([url,title])=><div className="row" key={url}><a href={url} target="_blank" rel="noreferrer">{title}<ExternalLink/></a></div>)}</>
 :hash==='#fin'?<><Check/><h1>Id en paz</h1><p>Has llegado al final de la guía. ¿Qué gesto de la Misa quieres vivir con más atención el próximo domingo?</p><a className="cta" href="#misa">Repasar la Misa <BookOpenText/></a></>
 :<><small>{fav?'Mi lectura':k>=0?'Parte '+(k+1):'25 momentos'}</small><h1>{fav?'Guardados':sections[k]||'La Santa Misa'}</h1>
 {!fav&&<a className="watch inline" href={k<0?movie:sceneURL(firstScene[starts[k]])}><CirclePlay/> {k<0?'Misa animada · 65 escenas':'Ver esta parte animada'}</a>}
 {fav&&!saved.length&&<><p>Usa el marcador junto a cada momento para volver a encontrarlo en este dispositivo.</p><a className="cta" href="#misa">Explorar la guía <ArrowRight/></a></>}
 {sections.map((t,j)=>(k<0||k===j)&&(!fav||saved.some(n=>group(n)===j))&&<section key={t}>{k<0&&<h3>{t}</h3>}{rows(j)}</section>)}</>}
 </main>}
 <footer>✧　 Eucharistia　 ·　 Mysterium Fidei</footer></>
}
createRoot(document.getElementById('root')!).render(<App/>)
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Modo sin conexión no disponible'))
