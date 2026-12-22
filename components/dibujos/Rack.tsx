import type { ReactNode } from 'react'

const X = 60
const ANCHO = 520

function Bastidor({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <svg className="dibujo" viewBox="24 10 592 280" preserveAspectRatio="xMidYMin slice" role="img" aria-label={etiqueta}>
      <path d="M44 20v400M596 20v400" stroke="#33425E" strokeWidth="10" />
      <path d="M34 20h572" stroke="#33425E" strokeWidth="10" strokeLinecap="round" />
      {children}
    </svg>
  )
}

function Unidad({ y, alto }: { y: number; alto: number }) {
  return (
    <>
      <rect x={X} y={y} width={ANCHO} height={alto} rx="4" fill="#1F2B45" stroke="#33425E" />
      <circle cx={X + 10} cy={y + alto / 2} r="2.5" fill="#0F172A" />
      <circle cx={X + ANCHO - 10} cy={y + alto / 2} r="2.5" fill="#0F172A" />
    </>
  )
}

const PUERTOS = Array.from({ length: 24 }, (_, i) => i)
const puertoX = (i: number) => X + 34 + i * 19 + Math.floor(i / 6) * 4

// Cada par: patch panel arriba, switch abajo y los cables entre los dos.
const PARES = [
  { panel: 36, sw: 112, libres: [5, 11, 17, 22, 23], cables: ['#42ACE8', '#42ACE8', '#4DC38F', '#8CCB3E'] },
  { panel: 162, sw: 238, libres: [4, 5, 10, 16, 17, 23], cables: ['#4DC38F', '#42ACE8', '#42ACE8', '#4DC38F'] },
]

export function RackRedes() {
  return (
    <Bastidor etiqueta="Rack de red con patch panels y switches conectados">
      {PARES.map(({ panel, sw, libres, cables }, n) => {
        const usados = PUERTOS.filter((i) => !libres.includes(i))
        return (
          <g key={panel}>
            {[panel, sw].map((y) => (
              <g key={y}>
                <Unidad y={y} alto={34} />
                {PUERTOS.map((i) => (
                  <rect key={i} x={puertoX(i)} y={y + 13} width="13" height="11" rx="1.5" fill="#0B1222" stroke="#33425E" strokeWidth=".8" />
                ))}
              </g>
            ))}
            {usados.map((i) => (
              <circle key={i} className={`luz luz-${(i * 7 + n) % 5}`} cx={puertoX(i) + 6.5} cy={sw + 7} r="1.8" fill="#4DC38F" />
            ))}
            {usados.map((i) => {
              const x = puertoX(i) + 6.5
              const curva = i % 2 ? 7 : -7
              return (
                <path
                  key={i}
                  d={`M${x} ${panel + 21}C${x + curva} ${panel + 50} ${x - curva} ${sw - 12} ${x} ${sw + 16}`}
                  stroke={cables[Math.floor(i / 6)]}
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  opacity=".92"
                />
              )
            })}
          </g>
        )
      })}
    </Bastidor>
  )
}

export function RackServidores() {
  return (
    <Bastidor etiqueta="Rack con cuatro servidores">
      {[36, 106, 176, 246].map((y, n) => (
        <g key={y}>
          <Unidad y={y} alto={62} />
          {Array.from({ length: 8 }, (_, i) => {
            const x = X + 34 + i * 46
            return (
              <g key={i}>
                <rect x={x} y={y + 10} width="40" height="42" rx="3" fill="#172036" stroke="#33425E" />
                <path d={`M${x + 8} ${y + 20}h24M${x + 8} ${y + 26}h24M${x + 8} ${y + 32}h24`} stroke="#33425E" strokeWidth="2" />
                <circle className={`luz luz-${(i * 3 + n * 2) % 5}`} cx={x + 33} cy={y + 44} r="2.2" fill={(i + n) % 3 ? '#4DC38F' : '#42ACE8'} />
              </g>
            )
          })}
          <circle cx={X + 440} cy={y + 31} r="8" fill="none" stroke="#4DC38F" strokeWidth="2" />
          <path d={`M${X + 440} ${y + 26}v5`} stroke="#4DC38F" strokeWidth="2" strokeLinecap="round" />
          <path d={[18, 26, 34, 42].map((d) => `M${X + 462} ${y + d}h30`).join('')} stroke="#33425E" strokeWidth="2" />
        </g>
      ))}
    </Bastidor>
  )
}
