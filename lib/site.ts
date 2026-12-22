// Datos de contacto y textos del sitio, en un solo lugar.
// Si cambia el WhatsApp, un correo, una marca o un cliente, se cambia solo acá.

export const SITE_URL = 'https://netcoretec.com.py'

export const EMPRESA = {
  nombre: 'Netcore Technology',
  razonSocial: 'Netcore Technology E.A.S. Unipersonal',
  ruc: '80166711-9',
  whatsapp: '595987155379',
  whatsappLegible: '+595 987 155 379',
  ventas: 'ventas@netcoretec.com.py',
  administracion: 'administracion@netcoretec.com.py',
  cobertura: 'San Lorenzo, Ciudad del Este y toda la región',
}

export const WHATSAPP = `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(
  'Hola, me contacto desde la página web de Netcore Technology.',
)}`

// La única acción del sitio: se llama igual en todas partes.
export const ACCION = 'Contactar por WhatsApp'

export const MENU = [
  { href: '/#servicios', texto: 'Servicios' },
  { href: '/#equipos', texto: 'Equipos' },
  { href: '/#nosotros', texto: 'Nosotros' },
  { href: '/#contacto', texto: 'Contacto' },
]

export type Rubro = { nombre: string; detalle: string }

// Las marcas van siempre con su rubro, nunca mezcladas.
export const MARCAS: Rubro[] = [
  { nombre: 'Redes', detalle: 'Ubiquiti, Mikrotik' },
  { nombre: 'Servidores', detalle: 'Dell' },
  { nombre: 'Videovigilancia', detalle: 'Hikvision' },
  { nombre: 'Ciberseguridad', detalle: 'Fortinet, Sophos' },
]

export const SERVICIOS: { id: 'redes' | 'servidores' | 'videovigilancia' | 'ciberseguridad'; titulo: string; texto: string; rubros: Rubro[] }[] = [
  {
    id: 'redes',
    titulo: 'Redes y conectividad',
    texto: 'Instalamos la red de su empresa: el cableado, los equipos que la administran y el Wi-Fi.',
    rubros: [
      { nombre: 'Cableado estructurado', detalle: 'Cat6A certificado' },
      { nombre: 'Routers, switches y Wi-Fi', detalle: 'Ubiquiti, Mikrotik' },
      { nombre: 'Enlaces entre sedes', detalle: 'Inalámbricos, hasta 20 km' },
      { nombre: 'Telefonía IP', detalle: 'Grandstream' },
    ],
  },
  {
    id: 'servidores',
    titulo: 'Servidores',
    texto: 'Instalamos y configuramos los servidores donde funcionan los sistemas y los archivos de su empresa.',
    rubros: [
      { nombre: 'Equipos', detalle: 'Dell PowerEdge, HP ProLiant' },
      { nombre: 'Sistema operativo', detalle: 'Windows Server' },
    ],
  },
  {
    id: 'videovigilancia',
    titulo: 'Videovigilancia y control de acceso',
    texto: 'Instalamos cámaras con grabación y controlamos el ingreso a cada área.',
    rubros: [
      { nombre: 'Cámaras y grabadores', detalle: 'Hikvision' },
      { nombre: 'Control de acceso', detalle: 'Lectores biométricos' },
    ],
  },
  {
    id: 'ciberseguridad',
    titulo: 'Ciberseguridad',
    texto: 'Protegemos la red y las computadoras frente a ataques, y auditamos su nivel de seguridad.',
    rubros: [
      { nombre: 'Firewall', detalle: 'Fortinet, Sophos' },
      { nombre: 'Antivirus administrado', detalle: 'Sophos' },
    ],
  },
]

export const VENTA = {
  titulo: 'Venta e importación de equipos',
  texto: 'Entregamos equipos en stock local o los importamos a pedido.',
  rubros: [
    { nombre: 'Notebooks y PCs', detalle: 'Dell, HP, Lenovo' },
    { nombre: 'Servidores', detalle: 'Dell, HP' },
    { nombre: 'UPS', detalle: 'APC' },
  ] satisfies Rubro[],
}

export const CATALOGO = [
  { icono: 'M3 5h18v11H3zM8 20h8M12 16v4', titulo: 'PCs, notebooks y estaciones de trabajo', marcas: 'Dell, HP, Lenovo, Asus, Apple y Acer' },
  { icono: 'M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h5M12 16.5h5', titulo: 'Servidores y almacenamiento', marcas: 'Dell PowerEdge, HP ProLiant e IBM' },
  { icono: 'M12 4v5M5 15v-3h14v3M12 9v3M3 15h4v4H3zM10 15h4v4h-4zM17 15h4v4h-4zM10 2h4v3h-4z', titulo: 'Equipos de red y telefonía IP', marcas: 'Mikrotik, Ubiquiti, HP y Grandstream' },
  { icono: 'M3 7l13-3 2 6-13 3zM9 12.5l1 3.5H4M4 13v6M18 7.5l3 .5', titulo: 'Cámaras, DVR y NVR', marcas: 'Hikvision, Dahua y Ubiquiti' },
  { icono: 'M13 2L5 13h6l-1 9 9-12h-6z', titulo: 'UPS y respaldo de energía', marcas: 'APC y VCP' },
  { icono: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', titulo: 'Firewall y antivirus', marcas: 'Fortinet, Sophos y pfSense' },
  { icono: 'M3 11l9-7 9 7M5 10v10h14V10M9 15a4 4 0 0 1 6 0M12 18h.01', titulo: 'Automatización de edificios', marcas: 'Fibaro' },
  { icono: 'M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4', titulo: 'Cables, conversores y accesorios', marcas: 'Cat6, HDMI, USB y fibra óptica' },
  { icono: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8', titulo: 'Importación a pedido', marcas: 'Cualquier marca, con presupuesto a medida' },
]

// Falta que Pablo confirme estas tres cifras antes de publicar.
export const CIFRAS = { anos: 10, proyectos: 100, soporte: '24/7' }

// Solo el nombre: nunca datos de sus obras.
export const CLIENTES = ['Fuelpar', 'El Germano', 'Paseo La Galería', 'Blue Tower', 'Daylic']

export const RAZONES = [
  { titulo: 'Equipo certificado', texto: 'Técnicos con certificaciones vigentes de Fortinet y Sophos y experiencia en redes y centros de datos corporativos.' },
  { titulo: 'Llave en mano', texto: 'Venta, instalación, configuración y soporte: un solo responsable para todo el ciclo.' },
  { titulo: 'Respuesta prioritaria', texto: 'Los clientes con contrato de soporte tienen atención prioritaria: asistencia remota inmediata y visitas técnicas cuando se requieren.' },
  { titulo: 'Importación directa', texto: 'Acceso a equipos e insumos que no están en el mercado local.' },
  { titulo: 'Transparencia', texto: 'Presupuesto detallado antes de comenzar, reportes de avance durante la obra y documentación técnica al finalizar.' },
  { titulo: 'Atención directa', texto: 'Sin intermediarios: un equipo técnico asignado acompaña a cada cliente de principio a fin.' },
]

export const PASOS = [
  { titulo: 'Diagnóstico', texto: 'Relevamos la infraestructura actual e identificamos las necesidades de su empresa.' },
  { titulo: 'Propuesta', texto: 'Presentamos el diseño propuesto y un presupuesto detallado, sin compromiso.' },
  { titulo: 'Implementación', texto: 'Instalamos, verificamos el funcionamiento y entregamos la documentación técnica.' },
  { titulo: 'Soporte', texto: 'Acompañamiento posterior y monitoreo continuo.' },
]

// Obra inventada para mostrar cómo es un reporte: siempre dice «Ejemplo».
export const REPORTE = { obra: 'Cableado Cat6A en edificio corporativo', certificados: 48, puntos: 68 }
