export default function Equipos() {
  return (
    <svg className="dibujo-equipos" viewBox="-6 46 632 176" role="img" aria-label="Notebook, monitor, servidor, UPS y una caja de importación">
      <defs>
        <linearGradient id="pantalla" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#42ACE8" />
          <stop offset="1" stopColor="#4DC38F" />
        </linearGradient>
      </defs>
      <path d="M0 214H620" stroke="#33425E" strokeWidth="2" />

      {/* caja */}
      <g stroke="#46587A" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M436 128H560V214H436Z" fill="#22304D" />
        <path d="M436 128L456 104H580L560 128Z" fill="#2B3B5C" />
        <path d="M560 128L580 104V190L560 214Z" fill="#1A2540" />
        <path d="M490 128V152H506V128L520 104" fill="none" />
      </g>
      <path d="M452 200v-18M445 189l7-7 7 7M474 200v-18M467 189l7-7 7 7" fill="none" stroke="#42ACE8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* UPS */}
      <rect x="346" y="116" width="58" height="98" rx="6" fill="#1F2B45" stroke="#33425E" strokeWidth="2" />
      <rect x="357" y="128" width="36" height="22" rx="3" fill="#0B1222" />
      <path d="M377 131l-6 9h6l-3 8" stroke="#8CCB3E" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M358 176h34M358 184h34M358 192h34M358 200h34" stroke="#33425E" strokeWidth="2.5" />

      {/* servidor */}
      <rect x="262" y="60" width="70" height="154" rx="6" fill="#1F2B45" stroke="#33425E" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="272" y={72 + i * 18} width="50" height="13" rx="2" fill="#0B1222" />
          <circle className={`luz luz-${i}`} cx="315" cy={78.5 + i * 18} r="1.9" fill="#4DC38F" />
        </g>
      ))}
      <path d="M274 176h46M274 184h46M274 192h46M274 200h46" stroke="#33425E" strokeWidth="2.5" />

      {/* monitor */}
      <path d="M150 186v26M124 213h52" stroke="#33425E" strokeWidth="8" strokeLinecap="round" />
      <rect x="58" y="62" width="184" height="124" rx="8" fill="#0B1222" stroke="#33425E" strokeWidth="5" />
      <g fill="url(#pantalla)">
        <path d="M66 178L110 102 154 178Z" opacity=".55" />
        <path d="M110 102H198L154 178Z" opacity=".9" />
        <path d="M154 178L198 102 234 164V178Z" opacity=".4" />
      </g>

      {/* notebook */}
      <rect x="8" y="136" width="112" height="72" rx="6" fill="#172036" stroke="#46587A" strokeWidth="3" />
      <path d="M22 194h42M22 184h62M22 174h52" stroke="#42ACE8" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <path d="M0 214h128" stroke="#7C8CA8" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
