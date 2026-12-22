import BotonWhatsApp from '@/components/BotonWhatsApp'
import Icono from '@/components/Icono'
import Malla from '@/components/Malla'
import { EMPRESA, WHATSAPP } from '@/lib/site'

const TELEFONO = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'
const SOBRE = 'M3 6h18v12H3zM3 7l9 6 9-6'
const LUGAR = 'M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'

const DATOS = [
  { icono: TELEFONO, nombre: 'WhatsApp, agente IA', valor: EMPRESA.whatsappLegible, href: WHATSAPP },
  { icono: SOBRE, nombre: 'Ventas y presupuestos', valor: EMPRESA.ventas, href: `mailto:${EMPRESA.ventas}` },
  { icono: SOBRE, nombre: 'Administración', valor: EMPRESA.administracion, href: `mailto:${EMPRESA.administracion}` },
  { icono: LUGAR, nombre: 'Cobertura', valor: EMPRESA.cobertura },
]

export default function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <Malla tipo="contacto" />
      <div className="contenedor contacto-grilla">
        <div className="contacto-texto">
          <h2>Hablemos de la infraestructura de su empresa</h2>
          <p>Escríbanos por WhatsApp y le enviamos un presupuesto detallado, sin compromiso.</p>
          <BotonWhatsApp />
        </div>
        <ul className="datos">
          {DATOS.map((d) => {
            const fila = (
              <>
                <span className="dato-icono">
                  <Icono d={d.icono} />
                </span>
                <span>
                  <small>{d.nombre}</small>
                  <strong>{d.valor}</strong>
                </span>
              </>
            )
            return <li key={d.nombre}>{d.href ? <a href={d.href}>{fila}</a> : <div>{fila}</div>}</li>
          })}
        </ul>
      </div>
    </section>
  )
}
