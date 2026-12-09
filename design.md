# design.md · Sistema de diseño de MurciaGram

Referencia para las personas y los agentes de IA del proyecto. Los formularios de registro y acceso **deben** reutilizar estos tokens para parecer parte de la misma aplicación que la galería (`index.html`, práctica anterior). Están implementados como variables CSS en `:root` de `auth.css`.

## 1. Identidad
MurciaGram es una galería visual (estilo Pinterest) del patrimonio histórico, natural y gastronómico de la Región de Murcia. Tono: cercano, claro y luminoso. Mediterráneo, huerta y pimentón; nada corporativo ni oscuro.

## 2. Color
| Token | Valor | Uso |
|---|---|---|
| `--primario` (mar) | `#0F5C7A` | cabecera, botón primario, foco, enlaces |
| `--primario-oscuro` | `#0B4A63` | hover del botón primario |
| `--exito` (huerta, secundario) | `#2F6B4F` | mensajes de éxito |
| `--peligro` (pimentón) | `#C0392B` | borde de error |
| `--error-texto` | `#A93226` | texto de error (contraste AA) |
| `--acento` (limón) | `#F2C94C` | línea de sección, foco sobre fondos oscuros, hover de iconos |
| `--tinta` | `#1B2A33` | texto principal y pie |
| `--tinta-suave` | `#4A5A63` | texto secundario, ayudas, iconos |
| `--fondo` | `#F3F6F2` | fondo de página |
| `--borde` | `#C9D4CC` | bordes de campos y tarjetas |
| Superficie | `#FFFFFF` | tarjetas y campos |
Fondos de estado: error `#FDF1EF`, éxito `#E6F3EC`, deshabilitado `#EEF1EE`.

## 3. Tipografía y jerarquía
- Títulos y logo: **Georgia**, serif, 700.
- Cuerpo, etiquetas y botones: **Trebuchet MS** → Segoe UI → system-ui.

| Nivel | Tamaño | Peso |
|---|---|---|
| Logo | 2.1rem | 700 |
| h1 de formulario | 1.75rem (móvil) / 2rem (≥ 600px) | 700 |
| Leyenda de grupo | 1.05rem | 700, color `--primario` |
| Etiqueta | 0.95rem | 700 |
| Texto / campos | 1rem | 400 |
| Ayuda y error | 0.85rem | 400 / 700 |
Interlineado 1.5. Placeholder `#66757D` en cursiva.

## 4. Tamaños, márgenes y espaciado
Escala de 4: `--s1` 0.25rem · `--s2` 0.5rem · `--s3` 0.75rem · `--s4` 1rem · `--s5` 1.5rem · `--s6` 2rem.
- Tarjeta: ancho máx. 440px (login) y 720px (registro); padding 1.5rem/1rem (móvil), 2rem (≥ 600px).
- Campo: altura 48px; con icono a la izquierda padding 2.8rem; con botón de ojo a la derecha 3.2rem.
- Botón: altura 50px. Objetivos táctiles ≥ 44px.

## 5. Bordes, radios y sombras
- Tarjeta: borde 1px `--borde`, radio **20px**, sombra `0 4px 14px rgb(27 42 51/.1), 0 14px 30px -10px rgb(27 42 51/.18)`.
- Campos y banners: borde 2px, radio **12px**. Botones: **999px** (píldora).
- Grupos (`fieldset`): borde superior 2px `--acento`.

## 6. Botones y campos
**Botón primario:** fondo `--primario`, texto blanco, 700, píldora. **Campo:** fondo blanco, borde 2px `--borde`, radio 12px. **Casilla:** 22×22px, `accent-color: --primario`.
**Iconos en campos:** sobre (correo) y candado (contraseña) a la izquierda, 20px; botón de ojo a la derecha para mostrar/ocultar contraseña.

## 7. Estados
| Estado | Campo | Botón primario |
|---|---|---|
| Normal | borde `--borde` | fondo `--primario` |
| Hover | borde `--primario` | `--primario-oscuro`, sube 1px |
| Foco | borde `--primario` + anillo 4px | contorno 3px `--acento` |
| Activo | — | `scale(.98)` |
| Error | borde `--peligro`, fondo `#FDF1EF`, mensaje debajo (`aria-live`) | — |
| Deshabilitado | fondo `#EEF1EE`, `cursor: not-allowed` | fondo `#8AA7B3` |
| Cargando | — | texto "…" + spinner |
Transiciones 0.2–0.35s con `cubic-bezier(.22,.61,.36,1)`. Se respeta `prefers-reduced-motion`.

## 8. Adaptación a pantallas (mobile-first)
- Base (< 600px): una columna, botón al 100%.
- `@media (width >= 600px)`: registro a 2 columnas.
- `@media (width > 800px)`: más margen lateral en cabecera.

## 9. Iconos y elementos gráficos
SVG en línea, rellenos, 20–24px, color heredado. Icono de usuario circular de 44px arriba a la derecha de la cabecera, igual que en la galería.

## 10. Accesibilidad
`label` visible en cada campo, `aria-describedby` hacia ayuda y error, `aria-invalid`, botón de ojo con `aria-pressed`, foco siempre visible, contraste AA.
