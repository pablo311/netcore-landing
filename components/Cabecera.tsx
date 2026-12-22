import BotonWhatsApp from '@/components/BotonWhatsApp'
import Marca from '@/components/Marca'
import MenuCelular from '@/components/MenuCelular'
import { EMPRESA, MENU } from '@/lib/site'

export default function Cabecera() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-fila">
        <a className="marca" href="/" aria-label={`${EMPRESA.nombre}, inicio`}>
          <Marca icono={44} letra={24} />
        </a>
        <nav aria-label="Principal" className="menu">
          {MENU.map((m) => (
            <a key={m.href} href={m.href}>
              {m.texto}
            </a>
          ))}
        </nav>
        <div className="cabecera-acciones">
          <BotonWhatsApp className="boton-cabecera" />
          <MenuCelular />
        </div>
      </div>
    </header>
  )
}
