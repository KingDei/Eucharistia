import {ArrowRight, Church, MapPin} from 'lucide-react'

const traditions = [
  ['Latina', 'Roma, Italia'],
  ['Bizantina', 'Constantinopla'],
  ['Alejandrina', 'Alejandría, Egipto'],
  ['Antioquena o siríaca occidental', 'Antioquía'],
  ['Armenia', 'Armenia'],
  ['Caldea o siríaca oriental', 'Mesopotamia'],
]

export function RomanOrigin() {
  return <div className="origin">
    <span>Tradición latina</span>
    <strong>Rito romano</strong>
    <span><MapPin size={15} aria-hidden="true"/>Roma, Italia</span>
  </div>
}

export function Traditions() {
  return <section className="wrap traditions" id="tradiciones" aria-labelledby="trad-title" tabIndex={-1}>
    <h2 id="trad-title">Tradiciones <em>litúrgicas</em></h2>
    <p>La guía y las 65 escenas presentan la Misa del rito romano, de la tradición latina.</p>
    <ol>{traditions.map(([name,origin],index)=>
      <li key={name}>
        <span className="numeral">0{index+1}</span>
        <div><h3>{name}</h3>{index===0&&<span className="roman"><Church size={15}/> Rito romano</span>}</div>
        <span className="place"><MapPin size={15}/>{origin}</span>
        {index===0?<a href="#escena-1" aria-label="Ver la Misa animada del rito romano">Ver animación <ArrowRight size={16}/></a>:<span className="pending">Próximamente</span>}
      </li>)}</ol>
  </section>
}
