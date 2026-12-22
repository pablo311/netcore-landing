import type { Metadata } from 'next'
import { EMPRESA } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Términos de uso',
  description: 'Condiciones de uso del sitio de Netcore Technology.',
  alternates: { canonical: '/terminos' },
}

export default function Terminos() {
  return (
    <main className="contenedor legal">
      <h1>Términos de uso</h1>
      <p>
        Este sitio pertenece a {EMPRESA.razonSocial}, con RUC {EMPRESA.ruc}, y presenta sus servicios y los equipos que
        comercializa.
      </p>
      <h2>Información del sitio</h2>
      <p>
        La información es orientativa y no constituye una oferta. Los alcances, precios y plazos de cada trabajo son los que
        figuran en el presupuesto que enviamos por escrito. La disponibilidad de equipos se confirma en cada consulta.
      </p>
      <h2>Marcas de terceros</h2>
      <p>Las marcas mencionadas pertenecen a sus dueños y se nombran para indicar los equipos con los que trabajamos.</p>
      <h2>Contenido propio</h2>
      <p>Los textos, los dibujos y la marca Netcore son de la empresa. Para usarlos, consúltenos antes.</p>
      <h2>Consultas</h2>
      <p>
        Escríbanos a <a href={`mailto:${EMPRESA.administracion}`}>{EMPRESA.administracion}</a>.
      </p>
    </main>
  )
}
