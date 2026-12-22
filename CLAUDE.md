# netcore-landing

Sitio de Netcore en Next.js (App Router) con CSS propio, sin Tailwind. Sale del tablero «Sitio Netcore» de Design. Está en línea en netcoretec.com.py desde el 22/12/2026 (proyecto `netcore-landing` de Vercel; `www` redirige al dominio sin www). El proyecto viejo, `netcore-dev-soft`, no se borra: sirve para volver atrás.

- `lib/site.ts`: contacto, servicios, marcas, catálogo, clientes y cifras. Un cambio de datos se hace solo ahí.
- `app/`: `page.tsx` (la portada con sus secciones), `privacidad/`, `terminos/`, `globals.css` (todos los estilos) y `opengraph-image.tsx` (vista previa para WhatsApp y redes).
- `components/`: las partes con estado son chicas (`Malla`, `MenuCelular`, `Flotante`, `Cifras`, `PuntosReporte`); `dibujos/` tiene las ilustraciones en SVG. `lib/malla.ts` dibuja el fondo de triángulos y la red de la portada.
- Contenido: tono corporativo, de usted, «su empresa». Las marcas van siempre con su rubro, nunca mezcladas. De los clientes, solo el nombre. Lo inventado dice «Ejemplo». No se agregan servicios, marcas ni cifras que Pablo no confirmó.
- El fondo animado se detiene fuera de pantalla, «reducir movimiento» apaga toda animación y el sitio se lee completo sin JavaScript.
- Verificación: `npx tsc --noEmit` y `npm run build`, los mismos que corre `.github/workflows/verificar.yml` en cada PR. Vercel arma el preview de cada PR; un cambio visual se mira ahí en celular y en escritorio antes de mergear.
- Cómo entra el trabajo: el issue «Cambio en la landing» con criterios, y el PR con `.github/pull_request_template.md`.
- Diseño para dueños de PyME: la skill `landing-netcore-pymes` (en la cuenta de Pablo) tiene la marca y el tono.
- Lo que se publica en master sale a producción en Vercel: el merge lo decide Pablo.
