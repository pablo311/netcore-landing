import Marca from '@/components/Marca'

export default function Pie() {
  return (
    <footer>
      <div className="contenedor">
        <span className="marca">
          <Marca icono={36} letra={20} />
        </span>
        <span>© {new Date().getFullYear()} Netcore Technology EAS, Paraguay</span>
        <span className="legales">
          <a href="/privacidad">Política de privacidad</a>
          <a href="/terminos">Términos de uso</a>
        </span>
      </div>
    </footer>
  )
}
