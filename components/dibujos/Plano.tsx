const CAMARAS = [
  { id: 'camara-1', x: 52, y: 52, angulo: 45, apertura: 56, alcance: 190, color: '#42ACE8', className: 'barrido' },
  { id: 'camara-2', x: 408, y: 52, angulo: 128, apertura: 54, alcance: 190, color: '#4DC38F', className: 'barrido barrido-inverso' },
  { id: 'camara-3', x: 232, y: 196, angulo: 28, apertura: 50, alcance: 170, color: '#8CCB3E', className: undefined },
]

function cono({ x, y, angulo, apertura, alcance }: (typeof CAMARAS)[number]) {
  const punta = (grados: number) => {
    const r = (grados * Math.PI) / 180
    return `${(x + alcance * Math.cos(r)).toFixed(1)} ${(y + alcance * Math.sin(r)).toFixed(1)}`
  }
  return `M${x} ${y}L${punta(angulo - apertura / 2)}L${punta(angulo + apertura / 2)}Z`
}

/** Plano de una oficina visto desde arriba, con lo que cubre cada cámara. */
export default function Plano() {
  return (
    <svg className="dibujo" viewBox="30 30 400 189" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Plano de una oficina con el alcance de tres cámaras y un control de acceso">
      <defs>
        {CAMARAS.map((c) => (
          <radialGradient key={c.id} id={c.id} gradientUnits="userSpaceOnUse" cx={c.x} cy={c.y} r={c.alcance}>
            <stop offset="0" stopColor={c.color} stopOpacity=".75" />
            <stop offset="1" stopColor={c.color} stopOpacity=".06" />
          </radialGradient>
        ))}
      </defs>
      <rect x="40" y="40" width="380" height="330" fill="#121B30" />
      <g fill="none" stroke="#33425E" strokeWidth="1.5">
        <rect x="104" y="96" width="46" height="22" rx="3" />
        <rect x="104" y="130" width="46" height="22" rx="3" />
        <rect x="166" y="96" width="46" height="22" rx="3" />
        <rect x="166" y="130" width="46" height="22" rx="3" />
        <rect x="300" y="104" width="76" height="34" rx="17" />
      </g>
      {CAMARAS.map((c) => (
        <path key={c.id} className={c.className} style={{ transformOrigin: `${c.x}px ${c.y}px` }} d={cono(c)} fill={`url(#${c.id})`} />
      ))}
      <path d="M40 372V40H420V372M40 188H150M196 188H264M310 188H420M232 40V92M232 134V188M220 188V238" fill="none" stroke="#7C8CA8" strokeWidth="6" strokeLinecap="square" />
      <path d="M150 188A46 46 0 0 1 196 234M310 188A46 46 0 0 0 264 234" fill="none" stroke="#46587A" strokeWidth="1.5" strokeDasharray="3 4" />
      {CAMARAS.map((c) => (
        <g key={c.id}>
          <circle cx={c.x} cy={c.y} r="9" fill="#0F172A" stroke={c.color} strokeWidth="2.5" />
          <circle cx={c.x} cy={c.y} r="3" fill={c.color} />
        </g>
      ))}
      <rect x="201" y="196" width="10" height="16" rx="3" fill="#0F172A" stroke="#4DC38F" strokeWidth="2" />
      <circle className="luz luz-2" cx="206" cy="204" r="2" fill="#4DC38F" />
    </svg>
  )
}
