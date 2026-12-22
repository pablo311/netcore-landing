/**
 * Anima algo una sola vez, cuando entra en pantalla. Si ya está a la vista, o si piden reducir
 * movimiento, no hace nada: queda como vino del servidor.
 */
export function alVer(el: Element | null, preparar: () => void, animar: () => void) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (el.getBoundingClientRect().top <= window.innerHeight) return
  preparar()
  const vista = new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return
      vista.disconnect()
      animar()
    },
    { threshold: 0.4 },
  )
  vista.observe(el)
  return () => vista.disconnect()
}
