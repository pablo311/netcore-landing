const CARRILES = [
  { y: 62, pasa: false },
  { y: 112, pasa: true },
  { y: 162, pasa: false },
  { y: 212, pasa: true },
]
const LADO = 44
const ALTO = 38
const COLORES = ['#42ACE8', '#4DC38F', '#8CCB3E']
const OPACIDADES = [0.95, 0.6, 0.78, 0.5]

/** El tráfico llega de internet: el muro frena lo que no corresponde y deja pasar el resto. */
export default function Firewall() {
  return (
    <svg className="dibujo" viewBox="0 0 592 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Firewall que frena el tráfico malicioso y protege las computadoras">
      {CARRILES.map(({ y }) => (
        <path key={y} d={`M20 ${y}H572`} stroke="#26334D" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      ))}
      {Array.from({ length: 7 * 3 }, (_, n) => {
        const fila = Math.floor(n / 3)
        const i = n % 3
        const x = 236 + (i * LADO) / 2
        const y = 8 + fila * ALTO
        const d = (i + fila) % 2 === 0 ? `M${x} ${y + ALTO}h${LADO}l-${LADO / 2}-${ALTO}z` : `M${x} ${y}h${LADO}l-${LADO / 2} ${ALTO}z`
        return <path key={n} d={d} fill={COLORES[(fila + i) % 3]} fillOpacity={OPACIDADES[(fila * 2 + i) % 4]} stroke="#111A2E" strokeWidth="3" strokeLinejoin="round" />
      })}
      {CARRILES.flatMap(({ y, pasa }, n) =>
        [0, 1].map((k) => (
          <rect
            key={`${y}-${k}`}
            className={pasa ? 'pasa' : 'frena'}
            style={{ animationDelay: `-${(n * 0.9 + k * 2.4).toFixed(1)}s` }}
            x={60 + k * 78}
            y={y - 7}
            width="22"
            height="14"
            rx="4"
            fill={pasa ? '#4DC38F' : '#F2788A'}
          />
        )),
      )}
      {[87, 187].map((y) => (
        <g key={y} strokeLinecap="round" strokeLinejoin="round">
          <rect x="436" y={y - 38} width="96" height="62" rx="6" fill="#0B1222" stroke="#46587A" strokeWidth="3" />
          <path d={`M484 ${y + 24}v12M462 ${y + 38}h44`} stroke="#46587A" strokeWidth="4" />
          <path d={`M484 ${y - 25}l15 6v10c0 9-6 14-15 17-9-3-15-8-15-17v-10z`} fill="none" stroke="#4DC38F" strokeWidth="2.5" />
          <path d={`M477 ${y - 8}l5 5 9-10`} fill="none" stroke="#4DC38F" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  )
}
