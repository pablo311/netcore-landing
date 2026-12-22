import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Netcore Technology: infraestructura tecnológica y seguridad, con un solo responsable'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const COLORES = ['#42ACE8', '#4DC38F', '#8CCB3E']
const LADO = 105
const ALTO = 91

// Triángulos de la marca en el borde derecho, más densos hacia afuera.
const triangulos = Array.from({ length: 7 * 6 }, (_, n) => {
  const fila = Math.floor(n / 6)
  const i = n % 6
  const x = 840 + (i * LADO) / 2
  const y = fila * ALTO - 4
  const d = (i + fila) % 2 === 0 ? `M${x} ${y + ALTO}h${LADO}l-${LADO / 2}-${ALTO}z` : `M${x} ${y}h${LADO}l-${LADO / 2} ${ALTO}z`
  return { d, color: COLORES[(fila + i) % 3], opacidad: Math.max(0, (i - 0.6 + ((fila * 3 + i) % 4) * 0.25) / 7) }
})

// next/og no lee woff2: por eso estas dos tipografías están también en woff.
const fuente = (archivo: string) => readFile(join(process.cwd(), 'app/fonts', archivo))

// Vista previa para WhatsApp, Facebook y LinkedIn.
export default async function Image() {
  const [montserrat, inter] = await Promise.all([fuente('montserrat-latin-800-normal.woff'), fuente('inter-latin-500-normal.woff')])
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0F172A', color: '#FFFFFF', fontFamily: 'Montserrat' }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', top: 0, left: 0 }}>
          {triangulos.map((t) => (
            <path key={t.d} d={t.d} fill={t.color} fillOpacity={t.opacidad} />
          ))}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', width: 1100 }}>
          <div style={{ display: 'flex', fontSize: 40, letterSpacing: -1 }}>netcore</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 64, lineHeight: 1.12, letterSpacing: -2 }}>
            <span>Infraestructura</span>
            <span>tecnológica y seguridad,</span>
            <span style={{ color: '#4DC38F' }}>con un solo responsable</span>
          </div>
          <div style={{ display: 'flex', fontSize: 30, fontFamily: 'Inter', color: '#B9C5D6' }}>
            Redes, servidores, videovigilancia y ciberseguridad
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Montserrat', data: montserrat, weight: 800 },
        { name: 'Inter', data: inter, weight: 500 },
      ],
    },
  )
}
