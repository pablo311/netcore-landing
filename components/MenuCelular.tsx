'use client'

import { useRef } from 'react'
import BotonWhatsApp from '@/components/BotonWhatsApp'
import Icono from '@/components/Icono'
import { MENU } from '@/lib/site'

export default function MenuCelular() {
  const ref = useRef<HTMLDetailsElement>(null)
  const cerrar = () => ref.current?.removeAttribute('open')

  return (
    <details
      ref={ref}
      className="menu-celular"
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return
        cerrar()
        ref.current?.querySelector('summary')?.focus()
      }}
    >
      <summary aria-label="Menú">
        <Icono className="icono-abrir" d="M4 7h16M4 12h16M4 17h16" grosor={2} />
        <Icono className="icono-cerrar" d="M6 6l12 12M18 6L6 18" grosor={2} />
      </summary>
      <nav aria-label="Menú" onClick={cerrar}>
        {MENU.map((m) => (
          <a key={m.href} href={m.href}>
            {m.texto}
          </a>
        ))}
        <BotonWhatsApp />
      </nav>
    </details>
  )
}
