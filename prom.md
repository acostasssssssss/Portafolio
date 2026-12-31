Actúa como un Senior Frontend Engineer y Technical Writer.

Tu tarea actual es crear/reemplazar el archivo `README.md` en la raíz del proyecto con documentación profesional, clara y concisa para el repositorio en GitHub del portafolio 3D de Carlos Andrés Acosta Yances.

MODIFICA ÚNICAMENTE:
1. `README.md`

REGLA ESTRICTA: NO modifiques ningún archivo dentro de `src/`, `public/` ni `index.html`. Inspecciona `package.json` y la estructura real de carpetas de `src/` antes de escribir para asegurar que las versiones, scripts y rutas coincidan exactamente con el proyecto.

### Estructura del `README.md`
Escribe el README en **español** (con terminología técnica estándar en inglés) siguiendo esta estructura sobria y moderna:

1. **Encabezado:**
   - Título: `# Carlos Andrés Acosta Yances — 3D Interactive Portfolio`
   - Subtítulo breve: Portafolio web interactivo 3D diseñado con estética minimalista **Grafito & Esmeralda**, construido con React, TypeScript, Three.js y Clean Architecture.
   - Badges limpios de `shields.io` (React 19, TypeScript, Vite, Three.js / R3F, Tailwind CSS v4).
   - Placeholder visible para el enlace en producción (`> 🔗 **Demo en vivo:** [Próximamente en Vercel](#)`).

2. **Características principales (lista concisa con viñetas):**
   - **Galería 3D Interactiva (`Projects`):** Tarjetas flotantes 3D con navegación por teclado, scroll, botones y gestos táctiles (*swipe*) en móvil, junto a modales detallados multi-repositorio.
   - **Curva de Experiencia 3D (`Experience`):** Línea de tiempo orgánica con pista de datos, pulsos luminosos, nodos *wireframe* anclados al suelo y tarjetas HUD emergentes (*pop-out*).
   - **Spatial HUD (`About` & `Contact`):** Bento Grid translúcido con inclinación 3D reactiva al cursor (*3D Tilt*), estructura orbital 3D de fondo, copia de correo en 1 clic y descarga directa de CV.
   - **Motor de Micro-sonidos (Web Audio API):** Síntesis de audio nativa sin archivos externos con control de silencio persistido en `localStorage`.
   - **Soporte Bilingüe (`ES / EN`):** Sistema i18n reactivo sin librerías externas (`useSyncExternalStore`) sincronizado entre UI 2D, Canvas 3D y modales.

3. **Stack Tecnológico:**
   - Tabla compacta agrupada por categoría (`Core`, `3D & Animación`, `Estilos & UI`, `Audio & Estado`).

4. **Arquitectura del Proyecto (Clean Architecture):**
   - Árbol de directorios real de `src/` (`domain/`, `application/`, `infrastructure/`, `presentation/`) explicando en 1 línea el rol de cada capa.

5. **Instalación y Scripts locales:**
   - Bloques de código listos para copiar (`git clone`, `npm install`, `npm run dev`, `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run preview`).

6. **Despliegue:**
   - Instrucción breve para desplegar en **Vercel** (Framework: Vite, Build: `npm run build`, Output: `dist`).

7. **Contacto:**
   - Enlaces directos a GitHub (`https://github.com/acostasssssssss`), LinkedIn y correo (`acostayancescarlosandres6@gmail.com`) extraídos de `portfolioData.ts`.