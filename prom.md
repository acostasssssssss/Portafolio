Actúa como un Senior Creative Frontend Developer especializado en React 19, Tailwind CSS v4, React Three Fiber y TypeScript.

Tu tarea actual es aplicar el pulido final de producción: favicon propio, metadatos SEO/Open Graph para compartir en LinkedIn/WhatsApp y optimización responsive + gestos táctiles (swipe) para dispositivos móviles.

CREA / MODIFICA ÚNICAMENTE estos 5 archivos:
1. `public/favicon.svg` (nuevo archivo)
2. `index.html`
3. `src/presentation/components/ui/Navbar.tsx`
4. `src/presentation/components/ui/NavigationControls.tsx`
5. `src/presentation/components/canvas/CameraRig.tsx`

REGLA ESTRICTA: NO modifiques ningún otro archivo fuera de esos 5.

### 1. `public/favicon.svg`
- Crea un SVG limpio (`viewBox="0 0 64 64"`) minimalista en Grafito & Esmeralda:
  - Fondo redondeado (`rx="14"`) en `#0B0F0E` con borde fino (`stroke="#10B981"`, `stroke-opacity="0.45"`, `stroke-width="2"`).
  - Monograma tipográfico centrado `"CA"` en fuente sans-serif bold (`fill="#F3F7F5"`) con un pequeño punto de acento esmeralda (`fill="#10B981"`) en la esquina inferior derecha del monograma.

### 2. `index.html`
- Configura `<html lang="es">` y `<title>Carlos Andrés Acosta Yances — Backend & Full-Stack Engineer</title>`.
- Reemplaza el favicon por `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`.
- Agrega etiquetas meta de producción:
  - `name="theme-color" content="#0B0F0E"`
  - `name="description" content="Portafolio interactivo 3D de Carlos Andrés Acosta Yances. Ingeniero de Sistemas especializado en Python (FastAPI), React, TypeScript, PostgreSQL y arquitectura SaaS."`
  - Open Graph (`og:type="website"`, `og:title`, `og:description`, `og:locale="es_CO"`) y Twitter Card (`twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`).

### 3. `src/presentation/components/ui/Navbar.tsx`
- Mejora la adaptación en móviles estrechos (`< 640px`) sin romper la vista desktop:
  - En pantallas `< sm`, muestra `profile.shortName.toUpperCase()` (`sm:hidden`) y en `>= sm` mantiene `profile.fullName.toUpperCase()` (`hidden sm:inline`), ocultando el subtítulo `profile.role` en `< md` (`hidden md:block`) para evitar desbordamientos.
  - En el menú de navegación, usa un espaciado adaptable (`gap-3 sm:gap-6`) y tamaño `text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.16em]` para que los 4 enlaces y el botón de audio quepan en una sola línea limpia en cualquier móvil.

### 4. `src/presentation/components/ui/NavigationControls.tsx`
- Oculta la pista de texto `"SCROLL O FLECHAS..."` en pantallas muy pequeñas (`hidden sm:block`) o cámbiala en móvil por `"DESLIZA · EXPLORA"` para no chocar con los botones `PREV / NEXT`.
- Agrega soporte de **gesto táctil horizontal (swipe)** en un `useEffect` escuchando `touchstart` y `touchend` sobre `window`:
  - Ignora el gesto si hay un modal abierto (`selectedProject || selectedMilestone`) o si el movimiento vertical es mayor que el horizontal.
  - Si el desplazamiento horizontal supera `45px`: swipe hacia la izquierda avanza (`next`) y hacia la derecha retrocede (`prev`), reproduciendo `soundService.playNavigate()`.
  - Limpia los listeners correctamente en el cleanup.

### 5. `src/presentation/components/canvas/CameraRig.tsx`
- Aprovecha el cálculo de `aspect = size.width / Math.max(size.height, 1)` que ya existe para hacer responsive también el encuadre de `'gallery'` y `'hero'`:
  - En pantallas móviles verticales (`aspect < 0.85`), aleja `z` de la cámara en `'gallery'` (por ejemplo, de `-4.6` a `-2.0`, manteniendo el `target` en `[0, 0, -9.2]`) para que las tarjetas 3D quepan completas sin cortarse a los lados.
  - En `'timeline'`, añade el tramo para pantallas verticales (`aspect < 0.85 ? 12.6 : aspect < 1.35 ? 10.2 : aspect < 1.6 ? 9.1 : 8.35`) para que la curva de aprendizaje también sea legible en celular.

### Verificación
1. Ejecuta `npx tsc -p tsconfig.app.json --noEmit` para confirmar 0 errores de tipos.
2. Ejecuta `npm run build` para verificar que el bundle de producción compila limpio y sin errores.
Muéstrame un resumen breve del resultado.