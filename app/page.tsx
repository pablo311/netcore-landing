import BotonWhatsApp from '@/components/BotonWhatsApp'
import Cifras from '@/components/Cifras'
import Contacto from '@/components/Contacto'
import Flotante from '@/components/Flotante'
import Icono from '@/components/Icono'
import Malla from '@/components/Malla'
import PuntosReporte from '@/components/PuntosReporte'
import Servicios from '@/components/Servicios'
import { ACCION, CATALOGO, CLIENTES, MARCAS, PASOS, RAZONES, REPORTE, WHATSAPP } from '@/lib/site'

export default function Inicio() {
  const avance = Math.round((REPORTE.certificados / REPORTE.puntos) * 100)
  return (
    <>
      <main>
        <section id="inicio" className="portada">
          <Malla tipo="portada" />
          <div className="contenedor">
            <div className="portada-texto">
              <h1>
                Infraestructura tecnológica y seguridad, con <span className="degrade">un solo responsable</span>
              </h1>
              <p>Diseñamos, implementamos y mantenemos redes, servidores, videovigilancia y equipamiento para empresas de Paraguay.</p>
              <div className="acciones">
                <BotonWhatsApp />
                <a className="boton-borde" href="#servicios">
                  Ver servicios
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="marcas" aria-label="Marcas con las que trabajamos">
          <div className="contenedor">
            <dl>
              {MARCAS.map((m) => (
                <div key={m.nombre}>
                  <dt>{m.nombre}</dt>
                  <dd>{m.detalle}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Servicios />

        <section id="equipos" className="equipos">
          <Malla tipo="equipos" />
          <div className="contenedor">
            <div className="titular">
              <h2>Equipos e insumos informáticos</h2>
              <p>Stock local en Ciudad del Este e importación directa de lo que no está disponible en el país.</p>
            </div>
            <ul className="catalogo">
              {CATALOGO.map((c) => (
                <li key={c.titulo}>
                  <Icono className="catalogo-icono" d={c.icono} tamano={28} grosor={1.6} />
                  <h3>{c.titulo}</h3>
                  <p>{c.marcas}</p>
                </li>
              ))}
            </ul>
            <p className="catalogo-consulta">
              ¿No encuentra lo que busca? <a href={WHATSAPP}>{ACCION}</a>
            </p>
          </div>
        </section>

        <section id="nosotros" className="nosotros">
          <Malla tipo="nosotros" />
          <div className="contenedor">
            <div className="nosotros-titulo">
              <div className="titular">
                <h2>Un equipo que conoce su infraestructura y responde por ella</h2>
                <p>Más de 10 años implementando y manteniendo tecnología en empresas de Paraguay.</p>
              </div>
              <Cifras />
            </div>
            <div className="clientes">
              <div>
                <h3>Trabajan con nosotros</h3>
                <p>Empresas que ya nos contrataron.</p>
              </div>
              <ul>
                {CLIENTES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <ul className="razones">
              {RAZONES.map((r) => (
                <li key={r.titulo}>
                  <h3>{r.titulo}</h3>
                  <p>{r.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="como-trabajamos" className="proceso">
          <div className="contenedor">
            <div className="proceso-grilla">
              <div className="proceso-pasos">
                <h2>Cómo trabajamos</h2>
                <ol>
                  {PASOS.map((p, i) => (
                    <li key={p.titulo}>
                      <span className="paso-numero" aria-hidden="true">
                        <b>{i + 1}</b>
                      </span>
                      <div>
                        <h3>{p.titulo}</h3>
                        <p>{p.texto}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <figure className="reporte">
                <figcaption>Así se ve un reporte de avance de obra. Datos de ejemplo.</figcaption>
                <div className="reporte-hoja">
                  <div className="reporte-cabecera">
                    <span className="nombre-marca oscuro">
                      netcore<small>TECHNOLOGY</small>
                    </span>
                    <span className="ejemplo">Ejemplo</span>
                  </div>
                  <h3>{REPORTE.obra}</h3>
                  <PuntosReporte />
                  <div className="reporte-avance">
                    <b>{avance} %</b>
                    <span>
                      {REPORTE.certificados} de {REPORTE.puntos} puntos de red certificados. Cada triángulo es un punto.
                    </span>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <Contacto />
      </main>
      <Flotante />
    </>
  )
}
