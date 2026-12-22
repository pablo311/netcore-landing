'use client'

import { useEffect, useState } from 'react'
import BotonWhatsApp from '@/components/BotonWhatsApp'

/** Botón fijo en celular. Aparece después de la portada y se va en Contacto, para no tapar lo que ya está ahí. */
export default function Flotante() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const contacto = document.getElementById('contacto')
    const alBajar = () => {
      const enContacto = !!contacto && contacto.getBoundingClientRect().top < window.innerHeight * 0.55
      setVisible(window.scrollY > 640 && !enContacto)
    }
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  return <BotonWhatsApp corto className={visible ? 'flotante' : 'flotante oculto'} />
}
