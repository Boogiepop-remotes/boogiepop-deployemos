# THEME.md — La Forma del Mundo

## Reglas generales
- Usar siempre clases de utilidad de Tailwind; no estilos inline para colores o layout.
- Whitespace generoso con `space-y-*`, `gap-*`, `p-*`, `m-*`.
- Jerarquía tipográfica fuerte: títulos serif, cuerpo sans.

## Paleta
- Fondo: `bg-background` (blanco)
- Texto principal: `text-foreground` (navy oscuro)
- Texto secundario/meta: `text-muted` (gris)
- Acentos (labels, CTAs secundarios): `text-accent` / `bg-accent` (burgundy)
- Botón primario: `bg-primary` (navy sólido)
- Cards/fondos especiales: `bg-surface` (beige claro)
- Bordes/separadores: `border-border` (gris fino)

## Tipografía
- Títulos de artículo, logo: `font-display` (Playfair Display)
- Nav, labels, body, meta, botones: `font-sans` (DM Sans)
- Labels de categoría: `ds-label` (uppercase, tracking amplio, color accent)

## Layout
- Header: flex row, logo izquierda, nav centro-derecha, botón newsletter + search derecha.
- Hero: grid 2 columnas (50/50), imagen derecha, contenido izquierda.
- Cards destacadas: grid 3 columnas, misma altura, gap generoso.
- Bloque inferior: grid 2 columnas (lista artículos izquierda, dossier card derecha).
- Newsletter band: full-width con fondo surface, centrado.
- Footer: simple, logo + links + sociales.

## Componentes
- `ds-label`: para categorías (GEOPOLÍTICA, POLÍTICA, etc.)
- `ds-btn-primary`: botón newsletter/suscribir (navy)
- `ds-btn-accent`: botón dossier/leer (burgundy)
- Separadores: `border-b border-border`
- Enlaces: `text-accent hover:underline`

## Prohibido
- Fondo cream genérico, accent verde, hero centrado, cards horizontales tipo Medium personal.
- No usar colores fuera de la paleta definida.
