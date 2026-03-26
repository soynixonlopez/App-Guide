# Hackathon 2026 - Micrositio educativo interactivo

Sitio web premium, juvenil y educativo en espanol para secundaria/freshmen IT sobre como crear una app en equipo y convertirla en emprendimiento rentable.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Componentes estilo shadcn/ui
- Lucide React
- Recharts
- Embla Carousel

## Ejecutar en local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## Build de produccion

```bash
npm run build
npm run start
```

## Estructura del proyecto

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  hackathon-experience.tsx
  sticky-nav.tsx
  reveal.tsx
  section-header.tsx
  section-shell.tsx
  ui/
    badge.tsx
    button.tsx
    card.tsx
data/
  site-data.ts
lib/
  utils.ts
```

## Contenido incluido

- 15 bloques educativos e interactivos
- Navbar sticky con scroll spy
- Hero inmersivo con motion
- Timeline del proceso hackathon
- Seccion mentalidad emprendedora
- Bloque preparado para embed de video
- Sectores de economia con problemas + ideas + monetizacion
- Modulo de estudio de mercado con checklist descargable
- **135 nichos filtrables** (categoria, complejidad, potencial)
- Modelos de monetizacion explicados
- Guia visual para crear app paso a paso
- Tecnologias modernas y stacks recomendados
- Ruta para estudiantes segun objetivo
- 12 casos de ideas de apps
- Quiz final de perfil creador
- Cierre motivacional

## Escalabilidad futura

La base esta preparada para conectar backend en fases siguientes (por ejemplo Supabase) sin rehacer la arquitectura de componentes y datos.
