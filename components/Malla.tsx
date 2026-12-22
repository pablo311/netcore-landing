'use client'

import { useEffect, useRef } from 'react'
import { MALLAS, Malla as Dibujo } from '@/lib/malla'

/** Fondo animado de una sección. Se detiene fuera de pantalla y con «reducir movimiento». */
export default function Malla({ tipo }: { tipo: keyof typeof MALLAS }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const cfg = MALLAS[tipo]
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)')
    const conRed = 'red' in cfg
    const logo = conRed ? new Image() : null
    const malla = new Dibujo(canvas, cfg, logo, getComputedStyle(canvas).fontFamily)

    let cuadro = 0
    let visible = false
    let t = 0
    let antes = 0
    const pintar = () => malla.dibujar(t, quieto.matches)
    const paso = (ahora: number) => {
      cuadro = requestAnimationFrame(paso)
      // En pantallas chicas alcanzan unos 30 cuadros por segundo y se cuida la batería.
      if (window.innerWidth < 700 && ahora - antes < 32) return
      // Al volver de una pausa, la animación sigue donde estaba.
      t += Math.min(0.1, (ahora - antes) / 1000)
      antes = ahora
      pintar()
    }
    const seguir = () => {
      cancelAnimationFrame(cuadro)
      if (visible && !document.hidden && !quieto.matches) {
        antes = performance.now()
        cuadro = requestAnimationFrame(paso)
      } else pintar()
    }

    if (logo) {
      logo.onload = pintar
      logo.src = '/netcore-icon.svg'
    }
    document.fonts.ready.then(pintar)

    const vista = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      seguir()
    })
    const tamano = new ResizeObserver(() => {
      malla.medir()
      pintar()
    })
    vista.observe(canvas)
    tamano.observe(canvas)

    let espera: ReturnType<typeof setTimeout> | undefined
    const mover = (e: PointerEvent) => malla.puntero(e.clientX, e.clientY)
    const soltar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') espera = setTimeout(() => malla.soltar(), 700)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    window.addEventListener('pointerdown', mover, { passive: true })
    window.addEventListener('pointerup', soltar, { passive: true })
    document.addEventListener('visibilitychange', seguir)
    quieto.addEventListener('change', seguir)

    return () => {
      cancelAnimationFrame(cuadro)
      clearTimeout(espera)
      vista.disconnect()
      tamano.disconnect()
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerdown', mover)
      window.removeEventListener('pointerup', soltar)
      document.removeEventListener('visibilitychange', seguir)
      quieto.removeEventListener('change', seguir)
    }
  }, [tipo])

  return <canvas ref={ref} aria-hidden="true" />
}
