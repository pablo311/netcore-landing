import type { Metadata } from 'next'
import { EMPRESA } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Cómo usa Netcore Technology los datos que recibe por WhatsApp o por correo.',
  alternates: { canonical: '/privacidad' },
}

export default function Privacidad() {
  return (
    <main className="contenedor legal">
      <h1>Política de privacidad</h1>
      <p>
        Este sitio pertenece a {EMPRESA.razonSocial}, con RUC {EMPRESA.ruc}.
      </p>
      <h2>Qué datos recibimos</h2>
      <p>
        El sitio no tiene formularios ni cuentas de usuario, y no usa cookies de seguimiento. Los botones de WhatsApp y de
        correo abren su propia aplicación: recibimos sus datos recién cuando usted envía el mensaje.
      </p>
      <h2>Para qué los usamos</h2>
      <p>
        Usamos su nombre, su contacto y lo que nos cuenta para responderle, preparar presupuestos y coordinar trabajos. En
        WhatsApp, la primera respuesta puede darla un asistente automático de Netcore.
      </p>
      <h2>Con quién los compartimos</h2>
      <p>
        No vendemos sus datos. Los mensajes pasan por los servicios que usamos para responderle, como WhatsApp, el correo y
        el asistente automático. Fuera de eso, solo los compartimos cuando la ley lo exige, por ejemplo para facturar.
      </p>
      <h2>Sus derechos</h2>
      <p>
        Puede pedirnos ver, corregir o borrar sus datos escribiendo a{' '}
        <a href={`mailto:${EMPRESA.administracion}`}>{EMPRESA.administracion}</a>.
      </p>
    </main>
  )
}
