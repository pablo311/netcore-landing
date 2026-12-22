import Malla from '@/components/Malla'
import EquiposDibujo from '@/components/dibujos/Equipos'
import Firewall from '@/components/dibujos/Firewall'
import Plano from '@/components/dibujos/Plano'
import { RackRedes, RackServidores } from '@/components/dibujos/Rack'
import { SERVICIOS, VENTA, type Rubro } from '@/lib/site'

const DIBUJOS = { redes: RackRedes, servidores: RackServidores, videovigilancia: Plano, ciberseguridad: Firewall }

function Texto({ titulo, texto, rubros }: { titulo: string; texto: string; rubros: Rubro[] }) {
  return (
    <div className="area-texto">
      <h3>{titulo}</h3>
      <p>{texto}</p>
      <dl className="rubros">
        {rubros.map((r) => (
          <div key={r.nombre}>
            <dt>{r.nombre}</dt>
            <dd>{r.detalle}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <Malla tipo="servicios" />
      <div className="contenedor">
        <div className="titular">
          <h2>Cuatro áreas de servicio, un mismo equipo</h2>
          <p>Diseño, implementación y soporte posterior a cada instalación.</p>
        </div>
        <div className="areas">
          {SERVICIOS.map(({ id, ...s }) => {
            const Dibujo = DIBUJOS[id]
            return (
              <article key={id}>
                <Dibujo />
                <Texto {...s} />
              </article>
            )
          })}
          <article className="area-ancha">
            <Texto {...VENTA} />
            <EquiposDibujo />
          </article>
        </div>
      </div>
    </section>
  )
}
