Actúa como un Senior Creative Frontend Developer especializado en React 19, TypeScript, Web Audio API, Framer Motion y Tailwind CSS v4 aplicando Clean Architecture.

Tu tarea actual es implementar un sistema de micro-sonidos suaves para la navegación y un preloader minimalista de entrada, manteniendo la estética Grafito & Esmeralda.

CREA / MODIFICA ÚNICAMENTE estos archivos:
1. `src/infrastructure/audio/soundService.ts` (nuevo archivo)
2. `src/presentation/components/ui/Loader.tsx` (nuevo archivo)
3. `src/presentation/components/ui/Navbar.tsx`
4. `src/presentation/components/ui/NavigationControls.tsx`
5. `src/presentation/components/canvas/ProjectCard3D.tsx`
6. `src/presentation/components/canvas/TimelineNode3D.tsx`
7. `src/App.tsx`

REGLA ESTRICTA: NO modifiques ningún otro archivo fuera de esos 7.

### 1. `src/infrastructure/audio/soundService.ts`
Crea un servicio singleton ligero basado en la **Web Audio API** nativa (cero archivos `.mp3`, cero librerías externas):
- Manejo seguro de `AudioContext` (lazy init al primer uso, llamando `ctx.resume()` si está `'suspended'`, y fallando silenciosamente dentro de `try/catch` si el navegador bloquea el audio antes de la primera interacción).
- Estado `muted` persistido en `localStorage` bajo la clave `'portfolio_sound_muted'` (por defecto `false`), con suscripción reactiva (`subscribe(listener)`, `getMutedSnapshot()`) para poder usarlo con `useSyncExternalStore` desde React.
- Throttle interno de `65ms` en `playHover()` para evitar saturación al pasar el mouse rápido por varias tarjetas.
- Métodos sintetizados con envolventes exponenciales suaves (sin clics bruscos al inicio ni al final):
  - `playHover()`: tono sinusoidal ultra-sutil y breve (`680Hz → 820Hz`, duración `35ms`, ganancia máxima `0.025`).
  - `playNavigate()`: pulso suave de transición (`260Hz → 190Hz`, tipo `'sine'`, duración `75ms`, ganancia máxima `0.055`).
  - `playSelect()`: micro-acorde ascendente limpio de confirmación (dos notas cortas `'sine'` en `440Hz` y `660Hz` separadas por `35ms`, duración total `130ms`, ganancia máxima `0.05`).
  - `toggleMute()`: alterna `muted`, guarda en `localStorage`, notifica suscriptores y si se acaba de activar el sonido reproduce `playHover()` como confirmación táctil.
- Exporta `soundService` y un hook pequeño `useSoundMuted()` usando `useSyncExternalStore`.

### 2. `src/presentation/components/ui/Loader.tsx`
- Cortina de entrada minimalista (`fixed inset-0 z-50 bg-graphite flex flex-col items-center justify-center`) usando `AnimatePresence` y `motion.div` de `framer-motion`.
- Contenido centrado y sobrio:
  - Monograma / etiqueta superior: `"CA // PORTFOLIO"` en `text-xs tracking-[0.28em] uppercase text-ink-muted`.
  - Barra de progreso ultra-fina (`w-44 h-[2px] bg-white/10 rounded-full overflow-hidden mt-4`) con un relleno animado en `bg-emerald-accent` que va de `scaleX: 0` a `scaleX: 1` en `0.75s` (`ease: [0.22, 1, 0.36, 1]`).
- Se oculta automáticamente tras `850ms` con un fade-out suave (`duration: 0.45`, limpiando el `setTimeout` en el cleanup del `useEffect`) sin bloquear nunca el canvas después de salir.

### 3. `src/presentation/components/ui/Navbar.tsx`
- Importa `soundService` y `useSoundMuted` desde `src/infrastructure/audio/soundService`, e iconos `Volume2` y `VolumeX` desde `lucide-react`.
- Al hacer clic en cualquier sección del menú (o en el nombre para volver a `'gallery'`), llama a `soundService.playNavigate()` si la sección cambia.
- Agrega un botón discreto al final derecho del menú (`ml-2 p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-accent/40 text-ink-muted hover:text-ink transition-colors`, con `aria-label` y `title` indicando `"Silenciar sonido"` / `"Activar sonido"`) que llame a `soundService.toggleMute()` y muestre `Volume2` (en `text-emerald-accent`) o `VolumeX`.

### 4. `src/presentation/components/ui/NavigationControls.tsx`
- Llama a `soundService.playNavigate()` cuando el usuario cambia de proyecto o hito (ya sea con los botones `PREV` / `NEXT`, flechas de teclado o rueda del mouse).

### 5. `src/presentation/components/canvas/ProjectCard3D.tsx` y `TimelineNode3D.tsx`
- En `onPointerOver`: llama a `soundService.playHover()`.
- En `onClick`: llama a `soundService.playSelect()` cuando `isActive` (abre el modal) y `soundService.playNavigate()` cuando está inactivo (enfoca la tarjeta/nodo).

### 6. `src/App.tsx`
- Importa y renderiza `<Loader />` dentro del contenedor principal.

### Verificación
Ejecuta `npx tsc -p tsconfig.app.json --noEmit` para confirmar 0 errores y muéstrame un resumen breve de los cambios.