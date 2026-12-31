Actúa como un Senior Frontend Engineer especializado en React 19, Tailwind CSS v4, React Three Fiber y TypeScript.

Tu tarea actual es conectar todos los componentes de UI y Canvas 3D al hook `useLanguage()` (de `src/infrastructure/i18n/languageStore.ts`) y añadir el interruptor de idioma **ES / EN** en el `Navbar`.

MODIFICA ÚNICAMENTE estos 8 archivos:
1. `src/presentation/components/ui/Navbar.tsx`
2. `src/presentation/components/ui/NavigationControls.tsx`
3. `src/presentation/components/canvas/ProjectCard3D.tsx`
4. `src/presentation/components/canvas/TimelineNode3D.tsx`
5. `src/presentation/components/ui/ProjectModal.tsx`
6. `src/presentation/components/ui/MilestoneModal.tsx`
7. `src/presentation/components/ui/AboutOverlay.tsx`
8. `src/presentation/components/ui/ContactOverlay.tsx`

REGLA ESTRICTA: NO modifiques `translations.ts`, `languageStore.ts`, `portfolioData.ts` ni ningún otro archivo fuera de esos 8.

### 1. `src/presentation/components/ui/Navbar.tsx`
- Importa `useLanguage` desde `src/infrastructure/i18n/languageStore`.
- Usa `t.nav.projects`, `t.nav.experience`, `t.nav.about`, `t.nav.contact` para los 4 enlaces del menú.
- Actualiza `aria-label` y `title` del botón de sonido usando `t.nav.unmuteSound` / `t.nav.muteSound`.
- Agrega un botón compacto de idioma justo al lado izquierdo del botón de sonido:
  - Estilo coherente y minimalista: `px-2 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-accent/40 text-[10px] sm:text-xs font-mono tracking-wider text-ink transition-colors`.
  - Muestra `ES` resaltado en `text-emerald-accent` cuando `locale === 'es'` y `EN` en `text-ink-muted` (o viceversa, por ejemplo: `ES / EN` con el activo en `text-emerald-accent font-semibold`, o un toggle compacto que muestre el idioma activo en esmeralda).
  - En `onClick`, llama a `toggleLocale()` y reproduce `soundService.playNavigate()`.
  - Asegúrate de que en pantallas `< 640px` los 4 enlaces + botón de idioma + botón de audio sigan cabiendo limpios en una sola fila (ajusta `gap-2 sm:gap-5` si es necesario).

### 2. `src/presentation/components/ui/NavigationControls.tsx`
- Importa `useLanguage`.
- Reemplaza los textos fijos por `t.controls.galleryHint`, `t.controls.timelineHint`, `t.controls.mobileHint`, `t.controls.prev` y `t.controls.next`.

### 3. `src/presentation/components/canvas/ProjectCard3D.tsx`
- Importa `useLanguage`.
- Reemplaza `"EXPLORAR →"` y `"ENFOCAR →"` por `t.cards3d.explore` y `t.cards3d.focus`.

### 4. `src/presentation/components/canvas/TimelineNode3D.tsx`
- Importa `useLanguage`.
- Reemplaza `"VER DETALLE →"` en la mini tarjeta HUD activa por `t.cards3d.viewDetail`.

### 5. `src/presentation/components/ui/ProjectModal.tsx`
- Importa `useLanguage` y `usePortfolio`.
- Resuelve el proyecto activo en el idioma actual para evitar datos desactualizados si cambia el locale:
  `const project = selectedProject ? (projects.find((p) => p.id === selectedProject.id) ?? selectedProject) : null;`
- Usa `t.projectModal.architecture`, `t.projectModal.stack`, `t.projectModal.liveSite` y `t.projectModal.close` (en `aria-label` del botón cerrar).

### 6. `src/presentation/components/ui/MilestoneModal.tsx`
- Importa `useLanguage` y `usePortfolio`.
- Resuelve el hito activo en el idioma actual:
  `const milestone = selectedMilestone ? (milestones.find((m) => m.id === selectedMilestone.id) ?? selectedMilestone) : null;`
- Usa `t.milestoneModal.highlights`, `t.milestoneModal.technologies` y `t.milestoneModal.close`.

### 7. `src/presentation/components/ui/AboutOverlay.tsx`
- Importa `useLanguage`.
- Reemplaza las etiquetas y botones fijos por `t.about.downloadCv`, `t.about.goToContact`, `t.about.techStack`, `t.about.education` y `t.about.languages`.

### 8. `src/presentation/components/ui/ContactOverlay.tsx`
- Importa `useLanguage`.
- Reemplaza todos los textos fijos por `t.contact.title`, `t.contact.subtitle`, `t.contact.copy`, `t.contact.copied`, `t.contact.sendEmail`, `t.contact.downloadCv`, `t.contact.channels`, `t.contact.linkedinSub`, `t.contact.githubSub` y `t.contact.timezone`.

### Verificación
1. Ejecuta `npx tsc -p tsconfig.app.json --noEmit` para confirmar 0 errores de TypeScript.
2. Ejecuta `npm run build` para confirmar que el bundle de producción compila limpio.
Muéstrame un resumen breve de los cambios.