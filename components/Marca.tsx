/** Isotipo y nombre de Netcore. */
export default function Marca({ icono, letra }: { icono: number; letra: number }) {
  return (
    <>
      <img src="/netcore-icon.svg" alt="" width={icono} height={icono} />
      <span className="nombre-marca" style={{ fontSize: letra }}>
        netcore<small>TECHNOLOGY</small>
      </span>
    </>
  )
}
