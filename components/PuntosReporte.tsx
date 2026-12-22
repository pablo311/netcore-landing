'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { alVer } from '@/lib/alVer'
import { REPORTE } from '@/lib/site'

const POR_FILA = 17

/** Un triángulo por punto de red: los certificados se pintan de a uno al llegar al reporte. */
export default function PuntosReporte() {
  const ref = useRef<SVGSVGElement>(null)
  const [espera, setEspera] = useState(false)

  useEffect(() => alVer(ref.current, () => setEspera(true), () => setEspera(false)), [])

  const { certificados, puntos } = REPORTE
  const filas = Math.ceil(puntos / POR_FILA)
  return (
    <svg
      ref={ref}
      className={espera ? 'puntos espera' : 'puntos'}
      viewBox={`-1 -1 236 ${filas * 27 - 2}`}
      role="img"
      aria-label={`${certificados} de ${puntos} puntos de red certificados`}
    >
      <defs>
        <linearGradient id="puntos" gradientUnits="userSpaceOnUse" x1="0" x2="234" y1="0" y2="0">
          <stop offset="0" stopColor="#42ACE8" />
          <stop offset="1" stopColor="#4DC38F" />
        </linearGradient>
      </defs>
      {Array.from({ length: puntos }, (_, n) => {
        const fila = Math.floor(n / POR_FILA)
        const i = n % POR_FILA
        const x = i * 13
        const y = fila * 27
        const d = (i + fila) % 2 === 0 ? `M${x} ${y + 22.5}h26l-13-22.5z` : `M${x} ${y}h26l-13 22.5z`
        if (n >= certificados) return <path key={n} className="pendiente" d={d} />
        return <path key={n} className="certificado" fill="url(#puntos)" style={{ '--i': n } as CSSProperties} d={d} />
      })}
    </svg>
  )
}
