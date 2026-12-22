import Icono from '@/components/Icono'
import { ACCION, WHATSAPP } from '@/lib/site'

const GLOBO = 'M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z'

export default function BotonWhatsApp({ className = '', corto = false }: { className?: string; corto?: boolean }) {
  return (
    <a className={`boton ${className}`.trim()} href={WHATSAPP} aria-label={corto ? ACCION : undefined}>
      <Icono d={GLOBO} tamano={20} grosor={2} />
      {corto ? 'WhatsApp' : ACCION}
    </a>
  )
}
