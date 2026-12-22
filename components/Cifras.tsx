'use client'

import { useEffect, useRef, useState } from 'react'
import { alVer } from '@/lib/alVer'
import { CIFRAS } from '@/lib/site'

const DURACION = 1400

/** Las cifras cuentan desde cero una vez, al llegar a ellas. */
export default function Cifras() {
  const ref = useRef<HTMLDListElement>(null)
  const [avance, setAvance] = useState(1)

  useEffect(() => {
    let cuadro = 0
    const contar = () => {
      const inicio = performance.now()
      const paso = (ahora: number) => {
        const f = Math.max(0, Math.min(1, (ahora - inicio) / DURACION))
        setAvance(1 - (1 - f) ** 3)
        if (f < 1) cuadro = requestAnimationFrame(paso)
      }
      cuadro = requestAnimationFrame(paso)
    }
    const dejar = alVer(ref.current, () => setAvance(0), contar)
    return () => {
      dejar?.()
      cancelAnimationFrame(cuadro)
    }
  }, [])

  return (
    <dl className="cifras" ref={ref}>
      <div>
        <dt>años</dt>
        <dd>{Math.round(CIFRAS.anos * avance)}+</dd>
      </div>
      <div>
        <dt>proyectos</dt>
        <dd>{Math.round(CIFRAS.proyectos * avance)}+</dd>
      </div>
      <div>
        <dt>soporte</dt>
        <dd>{CIFRAS.soporte}</dd>
      </div>
    </dl>
  )
}
