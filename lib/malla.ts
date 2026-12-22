// La malla de triángulos de la marca, dibujada en un canvas, y la red de la portada que corre por sus lados.

export type ConfigMalla = {
  /** Hacia dónde crece la malla, en cada eje. */
  ux: number
  uy: number
  /** Dónde empieza, de 0 a 1. */
  borde: number
  /** Qué tan rápido se llena desde el borde. */
  k: number
  /** Lado de cada triángulo, en píxeles. */
  lado: number
  /** Corrimiento del color sobre la paleta. */
  tono: number
  semilla: number
  /** Dibuja encima la red de la portada. */
  red?: boolean
}

export const MALLAS = {
  portada: { ux: 1, uy: 0.12, borde: 0.7, k: 2.2, lado: 46, tono: 0, semilla: 9, red: true },
  servicios: { ux: 1, uy: -1.5, borde: 0.72, k: 2.6, lado: 40, tono: 0.1, semilla: 5 },
  equipos: { ux: 1, uy: -1.1, borde: 0.7, k: 2.6, lado: 38, tono: 0.05, semilla: 13 },
  nosotros: { ux: -1, uy: 0.9, borde: 0.76, k: 3, lado: 40, tono: -0.1, semilla: 17 },
  contacto: { ux: 1, uy: 0.17, borde: 0.75, k: 2.3, lado: 44, tono: 0, semilla: 11 },
} satisfies Record<string, ConfigMalla>

// Netcore va en el centro y las áreas alrededor (x, y dentro de la zona libre de la portada).
const NODOS = [
  { texto: 'Firewall', x: 0.55, y: 0.03, icono: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4' },
  { texto: 'Servidores', x: 0.96, y: 0.27, icono: 'M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h5M12 16.5h5' },
  { texto: 'Equipos', x: 0.93, y: 0.75, icono: 'M4 5h16v10H4zM2 19h20' },
  { texto: 'Telefonía IP', x: 0.55, y: 0.97, icono: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2' },
  { texto: 'Cámaras', x: 0.16, y: 0.72, icono: 'M3 7l13-3 2 6-13 3zM9 12.5l1 3.5H4M4 13v6M18 7.5l3 .5' },
  { texto: 'Wi-Fi', x: 0.16, y: 0.24, icono: 'M2 9a15 15 0 0 1 20 0M5.5 12.8a10 10 0 0 1 13 0M9 16.4a5 5 0 0 1 6 0M12 20h.01' },
]

const PALETA: [number, number, number, number][] = [
  [0, 47, 127, 208],
  [0.33, 66, 172, 232],
  [0.66, 77, 195, 143],
  [1, 140, 203, 62],
]

const NAVY = '#0F172A'
const CABLE = '#8FD0F2'
const VUELTA = Math.PI * 2
const LEJOS = -9999

type Par = [number, number]
type Triangulo = { p: [Par, Par, Par]; cx: number; cy: number; ruido: number; brillo: number; fase: number; tono: number }
type Vertice = { i: number; x: number; y: number }
type Ruta = { texto: string; fin: Vertice; puntos: Vertice[]; largo: number; icono: Path2D }

const entre = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v))

function color(t: number): [number, number, number] {
  const v = entre(t)
  const k = Math.max(1, PALETA.findIndex((c) => v <= c[0]))
  const a = PALETA[k - 1]
  const b = PALETA[k]
  const f = (v - a[0]) / (b[0] - a[0])
  return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f]
}

export class Malla {
  private ctx: CanvasRenderingContext2D | null
  private triangulos: Triangulo[] = []
  private rutas: Ruta[] = []
  private centro: Vertice = { i: 0, x: 0, y: 0 }
  private w = 0
  private h = 0
  private celular = false
  /** La red va debajo del texto en vez de a su derecha. */
  private abajo = false
  private px = LEJOS
  private py = LEJOS

  constructor(
    private canvas: HTMLCanvasElement,
    private cfg: ConfigMalla,
    private logo: HTMLImageElement | null,
    private fuente: string,
  ) {
    this.ctx = canvas.getContext('2d')
  }

  puntero(x: number, y: number) {
    const r = this.canvas.getBoundingClientRect()
    this.px = x - r.left
    this.py = y - r.top
  }

  soltar() {
    this.px = LEJOS
    this.py = LEJOS
  }

  medir() {
    const { canvas, cfg } = this
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!this.ctx || !w || !h) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    this.w = w
    this.h = h
    this.celular = w < 700
    this.abajo = !!cfg.red && w < 1000
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Azar con semilla: la malla sale siempre igual.
    let s = cfg.semilla
    const azar = () => (s = (s * 16807) % 2147483647) / 2147483647
    const L = cfg.lado
    const A = L * 0.866
    this.triangulos = []
    for (let i = -1; i * A < w + A; i++) {
      for (let j = -1; j * L < h + L; j++) {
        const x0 = i * A
        const x1 = x0 + A
        const y = j * L + (i % 2 ? L / 2 : 0)
        const pares: [Par, Par, Par][] = [
          [[x0, y], [x0, y + L], [x1, y + L / 2]],
          [[x1, y - L / 2], [x1, y + L / 2], [x0, y]],
        ]
        for (const p of pares) {
          this.triangulos.push({
            p,
            cx: (p[0][0] + p[1][0] + p[2][0]) / 3,
            cy: (p[0][1] + p[1][1] + p[2][1]) / 3,
            ruido: azar() * 0.28 - 0.14,
            brillo: azar(),
            fase: azar() * 6.28,
            tono: azar() * 0.12 - 0.06,
          })
        }
      }
    }
    if (cfg.red) this.trazar(L, A)
  }

  // Los cables corren por los lados de los triángulos: cada equipo cae en un vértice de la malla.
  private trazar(L: number, A: number) {
    const { w, h } = this
    const margen = Math.max(32, (w - 1200) / 2 + 32)
    const zona = this.abajo
      ? { x: Math.max(48, w / 2 - 260), y: h - 345, w: Math.min(w - 96, 520), h: 275 }
      : { x: margen + 660, y: 96, w: w - margen - 660 - Math.max(64, margen - 24), h: h - 216 }
    const vertice = (fx: number, fy: number): Vertice => {
      const i = Math.round((zona.x + zona.w * fx) / A)
      const corrida = i % 2 ? L / 2 : 0
      const j = Math.round((zona.y + zona.h * fy - corrida) / L)
      return { i, x: i * A, y: j * L + corrida }
    }
    const pasos = (a: Vertice, b: Vertice) => {
      const dx = Math.abs(a.i - b.i)
      return Math.max(dx, dx / 2 + Math.abs(a.y - b.y) / L)
    }
    const DIRECCIONES: Par[] = [[0, 1], [0, -1], [1, 0.5], [1, -0.5], [-1, 0.5], [-1, -0.5]]
    this.centro = vertice(0.55, 0.5)
    this.rutas = NODOS.map((n) => {
      const fin = vertice(n.x, n.y)
      const puntos = [this.centro]
      let a = this.centro
      let ultima: Par | null = null
      while (pasos(a, fin) > 0.01) {
        const desde = a
        const opciones = DIRECCIONES.map((d) => ({ d, v: { i: desde.i + d[0], x: (desde.i + d[0]) * A, y: desde.y + d[1] * L } }))
          .filter((o) => pasos(o.v, fin) < pasos(desde, fin) - 0.4)
          .sort((p, q) => Math.hypot(p.v.x - fin.x, p.v.y - fin.y) - Math.hypot(q.v.x - fin.x, q.v.y - fin.y))
        // Sigue derecho mientras pueda, para que el cable doble una sola vez.
        const sigue = opciones.find((o) => o.d === ultima) ?? opciones[0]
        if (!sigue) break
        ultima = sigue.d
        a = sigue.v
        puntos.push(a)
      }
      return { texto: n.texto, fin, puntos, largo: (puntos.length - 1) * L, icono: new Path2D(n.icono) }
    })
  }

  /** Dibuja el cuadro del segundo `t`. Con `quieto`, sale completa y sin movimiento. */
  dibujar(t: number, quieto: boolean) {
    const c = this.ctx
    if (!c || !this.w) return
    const { w, h, cfg } = this
    // Al cargar, la malla entra de a poco desde el borde durante 1,4 s.
    const entrada = quieto ? 0 : Math.max(0, 1 - t / 1.4) ** 2
    let { ux, uy, borde, k } = cfg
    if (this.abajo) {
      ux = 0.25
      uy = 1
      borde = 1 - 330 / h
      k = 2.6
    } else if (this.celular) {
      borde = Math.min(0.9, borde + 0.08)
    }
    c.clearRect(0, 0, w, h)
    for (const q of this.triangulos) {
      const x = q.cx / w
      const y = q.cy / h
      // El borde avanza y retrocede despacio, como una ola.
      const ola = 0.035 * Math.sin(t * 0.45 + (x + y) * 4 + q.fase * 0.15)
      const d = Math.min(1, (x * ux + y * uy - borde - entrada * 0.45 - ola) * k + q.ruido)
      if (d <= 0.04) continue
      // Cerca del puntero, los triángulos se encienden.
      const cerca = Math.max(0, 1 - Math.hypot(q.cx - this.px, q.cy - this.py) / 190)
      const pulso = d * (0.55 + 0.45 * q.brillo) * (0.78 + 0.22 * Math.sin(t * 1.3 + q.fase + q.cx * 0.01))
      const alfa = Math.min(1, pulso + cerca * 0.5) * (this.celular ? 0.85 : 1)
      // Del lado hacia el que crece, la malla termina en verde.
      const avance = ux < 0 ? 1 - x : this.abajo ? 0.35 + x * 0.6 : x
      const [r, g, b] = color(0.15 + cfg.tono + avance * 0.9 + q.tono + cerca * 0.15)
      c.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${alfa.toFixed(3)})`
      c.beginPath()
      c.moveTo(...q.p[0])
      c.lineTo(...q.p[1])
      c.lineTo(...q.p[2])
      c.closePath()
      c.fill()
    }
    if (cfg.red) this.dibujarRed(c, t, quieto)
  }

  private enRuta(r: Ruta, s: number): Par {
    const L = this.cfg.lado
    const k = Math.min(r.puntos.length - 2, Math.floor(s / L))
    const f = Math.min(1, s / L - k)
    const a = r.puntos[k]
    const b = r.puntos[k + 1]
    return [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f]
  }

  private dibujarRed(c: CanvasRenderingContext2D, t: number, quieto: boolean) {
    const L = this.cfg.lado
    const R = this.celular ? 22 : 27
    c.save()
    c.lineCap = 'round'
    c.lineJoin = 'round'
    this.rutas.forEach((r, n) => {
      const { x, y } = r.fin
      const cerca = Math.hypot(x - this.px, y - this.py) < 70
      // Al cargar, cada cable sale del centro y llega a su equipo.
      const sale = quieto ? 1 : entre((t - 0.5 - n * 0.12) / 0.9)
      const hasta = r.largo * (1 - (1 - sale) ** 3)
      if (hasta > 0) {
        c.beginPath()
        c.moveTo(r.puntos[0].x, r.puntos[0].y)
        for (let k = 1; k * L <= hasta && k < r.puntos.length; k++) c.lineTo(r.puntos[k].x, r.puntos[k].y)
        if (hasta < r.largo) c.lineTo(...this.enRuta(r, hasta))
        c.strokeStyle = 'rgba(15,23,42,.85)'
        c.lineWidth = 7
        c.stroke()
        c.strokeStyle = cerca ? '#FFFFFF' : CABLE
        c.lineWidth = 2.5
        c.stroke()
      }
      // El dato: un pulso que va y vuelve. Con el puntero sobre el equipo, va más seguido.
      let luz = 0
      if (!quieto && sale === 1) {
        const f = cerca ? ((t + n * 0.87) % 1.6) / 1.6 : ((t + n * 0.87) % 5.2) / 2.4
        if (f < 1) {
          const ida = f < 0.5
          const s = r.largo * (ida ? f * 2 : 2 - f * 2)
          for (let k = 0; k < 9; k++) {
            const cola = s + (ida ? -k : k) * 5
            if (cola < 0 || cola > r.largo) continue
            const [cx, cy] = this.enRuta(r, cola)
            c.fillStyle = `rgba(255,255,255,${(1 - k / 9).toFixed(2)})`
            c.beginPath()
            c.arc(cx, cy, 4.5 - k * 0.35, 0, VUELTA)
            c.fill()
          }
          luz = Math.max(0, 1 - Math.abs(f - 0.5) * 7)
        }
      }
      const aparece = quieto ? 1 : entre((t - 1.1 - n * 0.12) / 0.35)
      if (!aparece) return
      c.globalAlpha = aparece
      if (luz) {
        c.fillStyle = `rgba(143,208,242,${(luz * 0.35).toFixed(2)})`
        c.beginPath()
        c.arc(x, y, R + 9, 0, VUELTA)
        c.fill()
      }
      c.fillStyle = NAVY
      c.strokeStyle = cerca ? '#FFFFFF' : CABLE
      c.lineWidth = 2.5
      c.beginPath()
      c.arc(x, y, R * (0.8 + 0.2 * aparece), 0, VUELTA)
      c.fill()
      c.stroke()

      const escala = R / 21
      c.save()
      c.translate(x - 12 * escala, y - 12 * escala)
      c.scale(escala, escala)
      c.lineWidth = 1.7
      c.strokeStyle = '#FFFFFF'
      c.stroke(r.icono)
      c.restore()

      c.font = `600 ${this.celular ? 13 : 15}px ${this.fuente}`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      const ancho = c.measureText(r.texto).width + 18
      const ty = y + R + 19
      c.fillStyle = 'rgba(15,23,42,.92)'
      c.beginPath()
      c.roundRect(x - ancho / 2, ty - 13, ancho, 26, 7)
      c.fill()
      c.fillStyle = '#FFFFFF'
      c.fillText(r.texto, x, ty + 1)
      c.globalAlpha = 1
    })

    const { x, y } = this.centro
    const C = this.celular ? 40 : 54
    const anillo = c.createLinearGradient(x - C, y, x + C, y)
    anillo.addColorStop(0, '#42ACE8')
    anillo.addColorStop(1, '#8CCB3E')
    c.fillStyle = NAVY
    c.strokeStyle = anillo
    c.lineWidth = 4
    c.beginPath()
    c.arc(x, y, C, 0, VUELTA)
    c.fill()
    c.stroke()
    if (this.logo?.complete && this.logo.naturalWidth) c.drawImage(this.logo, x - C * 0.75, y - C * 0.75, C * 1.5, C * 1.5)
    c.restore()
  }
}
