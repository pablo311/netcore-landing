import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import Cabecera from '@/components/Cabecera'
import Pie from '@/components/Pie'
import { EMPRESA, SITE_URL } from '@/lib/site'
import './globals.css'

// Las tipografías van en el repo (licencia OFL): el build no depende de Google Fonts.
const montserrat = localFont({
  src: './fonts/montserrat-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-montserrat',
  display: 'swap',
})
const inter = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
})

const TITULO = 'Netcore Technology | Infraestructura tecnológica y seguridad para empresas en Paraguay'
const DESCRIPCION =
  'Redes, servidores, videovigilancia, ciberseguridad y venta de equipos para empresas de Paraguay. Diseño, implementación y soporte con un solo responsable.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITULO, template: '%s | Netcore Technology' },
  description: DESCRIPCION,
  alternates: { canonical: '/' },
  authors: [{ name: EMPRESA.nombre }],
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: SITE_URL,
    siteName: EMPRESA.nombre,
    locale: 'es_PY',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION },
}

export const viewport: Viewport = { themeColor: '#0F172A' }

const datosEstructurados = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#empresa`,
  name: EMPRESA.nombre,
  legalName: EMPRESA.razonSocial,
  taxID: EMPRESA.ruc,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: EMPRESA.ventas,
  telephone: `+${EMPRESA.whatsapp}`,
  description: DESCRIPCION,
  areaServed: { '@type': 'Country', name: 'Paraguay' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PY" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="sitio">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
        <Cabecera />
        {children}
        <Pie />
      </body>
    </html>
  )
}
