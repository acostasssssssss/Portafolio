Actúa como un Senior Creative Frontend Developer especializado en React 19, Tailwind CSS v4, Framer Motion y TypeScript aplicando Clean Architecture.

Tu tarea actual es implementar la vista **CONTACT** en formato básico de alta calidad (sin formulario de envío), coherente con la estética **Spatial HUD** (Grafito & Esmeralda) de `AboutOverlay.tsx`.

CREA / MODIFICA ÚNICAMENTE estos 2 archivos:
1. `src/presentation/components/ui/ContactOverlay.tsx` (nuevo archivo)
2. `src/App.tsx`

REGLA ESTRICTA: NO modifiques `portfolioData.ts`, `AboutOverlay.tsx`, `SceneCanvas.tsx` ni ningún otro archivo fuera de esos 2.

### 1. `src/presentation/components/ui/ContactOverlay.tsx`
- Lee `profile` desde `usePortfolio()` y `activeSection` desde `useSceneState()`.
- Extrae el correo limpio desde `profile.socials` (el item con `icon === 'mail'`, quitando el prefijo `mailto:`), así como los enlaces de `github` y `linkedin`.
- Usa `AnimatePresence` y `motion.section` de `framer-motion` para mostrarse solo cuando `activeSection === 'contact'`:
  - Transición suave: `initial={{ opacity: 0, y: 12 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: -8 }}`, `transition={{ duration: 0.35, ease: 'easeOut' }}`.
  - Contenedor sin recorte detrás del Navbar: `fixed inset-0 z-20 pt-20 pb-6 px-4 sm:px-6 md:px-10 overflow-y-auto flex justify-center items-start`.
  - Grid interior centrado verticalmente: `max-w-4xl w-full my-auto grid grid-cols-1 md:grid-cols-12 gap-4`.
- Reutiliza el mismo estilo de tarjeta **Spatial HUD** con inclinación 3D sutil (`SpatialCard` interno con `rotateX`/`rotateY` entre `-3deg` y `+3deg`, `bg-surface/85 backdrop-blur-xl border border-white/10 hover:border-emerald-accent/40 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]`, línea superior fina en gradiente esmeralda y brillo radial suave siguiendo al cursor).
- **Tarjeta 1 — Contacto Directo (`md:col-span-7`, `p-5 md:p-6`):**
  - Badge superior con punto esmeralda pulsante (`animate-pulse bg-emerald-accent`) y `profile.availability`.
  - Título: `"Construyamos algo sólido"` (`text-2xl md:text-3xl font-semibold text-ink mt-3`).
  - Descripción breve (`text-sm text-ink-muted leading-relaxed mt-2`): `"Disponible para oportunidades remotas en desarrollo Backend, Full-Stack y arquitectura de software. Respuesta rápida por correo o LinkedIn."`
  - **Bloque de Correo con copia en 1 clic:**
    - Caja `bg-graphite/80 border border-white/10 rounded-lg p-3.5 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`.
    - Muestra icono `Mail` en `text-emerald-accent` + el correo electrónico en `text-xs sm:text-sm text-ink font-mono break-all`.
    - Botón `"Copiar"` (icono `Copy`) que copia el correo con `navigator.clipboard.writeText(email)` y cambia temporalmente (2 segundos) a `"¡Copiado!"` con icono `Check` en `text-emerald-soft` (limpiando el timeout al desmontar).
  - **Acciones inferiores (`mt-4 flex flex-wrap gap-3`):**
    - Botón principal en esmeralda (`bg-emerald-accent text-graphite font-semibold hover:bg-emerald-soft px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2`): `"Enviar correo"` (`href="mailto:..."`).
    - Botón secundario (`bg-white/5 hover:bg-white/10 text-ink border border-white/10 px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2`): `"Descargar CV"` (`href={profile.resumeUrl}`, `target="_blank" rel="noreferrer"`, icono `Download`).
- **Tarjeta 2 — Canales & Ubicación (`md:col-span-5`, `p-5 md:p-6 flex flex-col justify-between gap-4`):**
  - Encabezado `"CANALES"` (`text-xs tracking-[0.16em] uppercase text-emerald-accent`).
  - Lista vertical de enlaces limpios (`space-y-2.5 mt-3`), cada uno como botón/tarjeta interactiva (`flex items-center justify-between p-3 rounded-lg bg-graphite/70 border border-white/10 hover:border-emerald-accent/50 hover:bg-white/[0.04] transition-all group`):
    - **LinkedIn** (icono `Linkedin`, subtítulo `"Perfil profesional y experiencia"`, icono `ArrowUpRight` a la derecha).
    - **GitHub** (icono `Github`, subtítulo `"@acostasssssssss · Repositorios"`, icono `ArrowUpRight` a la derecha).
  - Pie compacto con metadatos de ubicación (`pt-3 border-t border-white/5 flex flex-col gap-1.5 text-xs text-ink-muted`):
    - Icono `MapPin` (`text-emerald-accent`) + `profile.location`
    - Icono `Clock` (`text-emerald-accent`) + `"Zona horaria: UTC-5 (Colombia)"`

### 2. `src/App.tsx`
- Importa y renderiza `<ContactOverlay />` junto a `<AboutOverlay />`, `<Navbar />`, `<NavigationControls />`, `<ProjectModal />` y `<MilestoneModal />`.

### Verificación
Ejecuta `npx tsc -p tsconfig.app.json --noEmit` para confirmar 0 errores y muéstrame un resumen breve de los cambios.