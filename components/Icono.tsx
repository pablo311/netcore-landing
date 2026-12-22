type Props = { d: string; tamano?: number; grosor?: number; className?: string }

/** Icono de línea de 24 × 24 que toma el color del texto. */
export default function Icono({ d, tamano = 22, grosor = 1.8, className }: Props) {
  return (
    <svg className={className} aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}
