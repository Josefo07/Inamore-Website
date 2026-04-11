# InAmore — Proyecto Página Web

## Contexto del negocio
- **Cliente:** InAmore — joyería fina en Monterrey, México
- **Ubicación:** Av Paseo de los Leones 2737, Local 7, Cumbres 3er Sector, 64610 Monterrey, N.L.
- **Horario:** Lun–Vie 10:30–18:00 · Sáb 11:00–16:00 · Dom cerrado
- **Contacto:** WhatsApp +52 811 678 7567
- **Google Maps:** https://share.google/GYIgenqF17Y4dJaUQ
- **GitHub:** https://github.com/Josefo07/Inamore-Website
- **Dominio destino:** inamore.com.mx (IONOS)

## Stack técnico
- **Framework:** Next.js 16.2.3 (App Router) + TypeScript
- **Estilos:** globals.css con CSS variables + inline `style={{}}` para layout
- **Imágenes:** `next/image` — productos en `/public/images/{categoria}/`
- **Deploy:** Vercel (pendiente conectar dominio)

## ⚠️ Regla crítica de estilos — Tailwind v4 bug
**Tailwind v4 + Turbopack NO genera CSS para clases de layout:**
- `mx-auto`, `py-*`, `px-*`, `grid`, `grid-cols-*`, `gap-*`, `flex`, `flex-col`, `max-w-*` → **NO funcionan**
- **Solución:** Usar siempre `style={{ display: "grid", gridTemplateColumns: "...", ... }}` para layout
- Sí funcionan: `fixed`, `absolute`, `relative`, `hidden`, `overflow-hidden`, `group`, `transition-*`, `hidden md:flex`

## Catálogo de productos (`lib/products.ts`)
- **Total:** 506 productos en 4 categorías
  - Solitarios: 220 productos (anillos de compromiso)
  - Argollas: 185 productos (argollas de matrimonio)
  - Churumbelas: 51 productos
  - Medallas y Dijes: 50 productos
- **Naming:** Nombres secuenciales (Solitario 001, Argolla 002…) — códigos de fábrica ocultos
- **Material detectado** desde sufijo del filename: `B` → Bicolor, `R` → Oro Rosa
- **Badge "Producto de Línea":** `inStock: true` para piezas disponibles inmediatamente

## Rutas del sitio
- `/` — Home con hero, categorías editoriales, grids de productos destacados
- `/solitarios` — Catálogo anillos de compromiso (220 piezas)
- `/argollas` — Catálogo argollas de matrimonio (185 piezas)
- `/churumbelas` — Catálogo churumbelas (51 piezas)
- `/medallas` — Catálogo medallas y dijes (50 piezas)
- `/nosotros` — Historia y valores de la marca
- `/contacto` — Info + mapa embebido + WhatsApp CTA

## Paleta de marca
- **Dark:** `#1A1A1A` (var --dark)
- **Gold:** `#C9A84C` (var --gold)
- **Warm Gray:** `#F5F0EB` (var --warm-gray)
- **Mid Gray:** `#6B6660` (var --mid-gray)

## Tipografía
- **Headings:** Cormorant Garamond (`var(--font-heading)`)
- **Body/Nav:** Montserrat (`var(--font-sans)`)

## WhatsApp CTA pattern
```typescript
const WHATSAPP_URL = "https://wa.me/528116787567"
const waLink = `${WHATSAPP_URL}?text=${buildWAMessage(product)}`
```

## Imágenes de categorías (hero cards en home)
- `/public/images/categories/solitario-hero.png`
- `/public/images/categories/argolla-hero.png`
- `/public/images/categories/churumbela-hero.png`
- `/public/images/categories/medalla-hero.png`

## Componentes principales
- `components/Header.tsx` — Nav sticky con WhatsApp CTA
- `components/Footer.tsx` — 3 columnas: brand + links + contacto
- `components/ProductCard.tsx` — Card con hover overlay WhatsApp

## Clases CSS personalizadas (globals.css)
- `.btn-whatsapp` — Botón verde WhatsApp con icono
- `.btn-outline-gold` — Botón outline dorado
- `.badge-stock` — Badge "Producto de Línea"
- `.divider-gold` — Separador decorativo dorado
- `.link-gold` — Link con hover dorado

## Estado del proyecto
- ✅ Build exitoso: 10 rutas estáticas
- ✅ 506 productos en catálogo
- ✅ 460 imágenes de productos
- ✅ Pusheado a GitHub
- ⏳ Deploy en Vercel (siguiente paso)
- ⏳ Conectar dominio inamore.com.mx
