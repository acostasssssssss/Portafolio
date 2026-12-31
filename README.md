# Carlos Andrés Acosta Yances — 3D Interactive Portfolio

Portafolio web interactivo 3D diseñado con estética minimalista **Grafito & Esmeralda**, construido con React, TypeScript, Three.js y **Clean Architecture**.

![React 19](https://img.shields.io/badge/React-19.3-111716?style=flat-square&logo=react&logoColor=10B981)
![TypeScript](https://img.shields.io/badge/TypeScript-7.1-111716?style=flat-square&logo=typescript&logoColor=10B981)
![Vite](https://img.shields.io/badge/Vite-8.4-111716?style=flat-square&logo=vite&logoColor=10B981)
![Three.js / R3F](https://img.shields.io/badge/Three.js%20%2F%20R3F-9.8-111716?style=flat-square&logo=threedotjs&logoColor=10B981)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-4.3-111716?style=flat-square&logo=tailwindcss&logoColor=10B981)

> 🔗 **Demo en vivo:** [portafolio-bice-rho.vercel.app](https://portafolio-bice-rho.vercel.app/)

---

## Características principales

- **Galería 3D Interactiva (`Projects`):** Tarjetas flotantes 3D dispuestas en arco con navegación por teclado, rueda del mouse, botones y gestos táctiles (*swipe*) en móvil, junto a modales detallados con múltiples repositorios, métricas, notas de privacidad y galería de capturas reales.
- **Curva de Experiencia 3D (`Experience`):** Línea de tiempo orgánica de aprendizaje y trayectoria con pista de datos de doble riel, pulsos luminosos animados, nodos *wireframe* anclados al suelo (`Grid`) y tarjetas HUD emergentes (*pop-out*) con encuadre panorámico responsive.
- **Spatial HUD (`About` & `Contact`):** Bento Grid translúcido con inclinación 3D reactiva al cursor (*3D Tilt*), resplandor radial esmeralda, estructura orbital 3D de fondo (`AmbientCore3D`), copia de correo en 1 clic y descarga directa de CV.
- **Motor de Micro-sonidos (Web Audio API):** Síntesis de audio nativa sin archivos `.mp3` ni dependencias externas (`hover`, `navigate` y `select`) con control de silencio persistido en `localStorage`.
- **Soporte Bilingüe (`ES / EN`):** Sistema i18n reactivo sin librerías externas basado en `useSyncExternalStore`, sincronizado en tiempo real entre UI 2D, Canvas 3D, modales y `document.documentElement.lang`.

---

## Stack Tecnológico

| Categoría | Tecnologías |
| :--- | :--- |
| **Core** | React 19 (`react` `^19.3.1`), TypeScript (`~7.1.2`), Vite (`^8.4.5`), Oxlint (`^1.98.0`) |
| **3D & Animación** | Three.js (`^0.188.0`), React Three Fiber (`^9.8.2`), Drei (`^10.7.9`), GSAP (`^3.15.1`), Framer Motion (`^15.0.4`) |
| **Estilos & UI** | Tailwind CSS v4 (`^4.3.5`), `@tailwindcss/vite`, Lucide React (`^1.97.0`) |
| **Audio & Estado** | Web Audio API nativa, `useSyncExternalStore` (stores reactivos para escena 3D, audio e i18n `ES/EN`) |

---

## Arquitectura del Proyecto (Clean Architecture)

El proyecto separa estrictamente las responsabilidades en cuatro capas:

- **`domain/`**: Entidades puras de negocio (`Profile`, `Project`, `Milestone`) y contrato `IPortfolioRepository` sin dependencias externas.
- **`application/`**: Casos de uso puros (`getProfile`, `getProjects`, `getMilestones`) desacoplados de la fuente de datos.
- **`infrastructure/`**: Implementación del repositorio estático, datasets bilingües (`ES`/`EN`), paleta `THEME`, store i18n y servicio de micro-sonidos Web Audio.
- **`presentation/`**: Escena 3D en React Three Fiber (`canvas/`), vistas HUD y modales (`ui/`), hooks de conexión y estilos base en Tailwind CSS v4.

```text
src/
├── domain/
│   ├── entities/
│   │   ├── Milestone.ts
│   │   ├── Profile.ts
│   │   └── Project.ts
│   └── repositories/
│       └── IPortfolioRepository.ts
├── application/
│   └── useCases/
│       ├── getMilestones.ts
│       ├── getProfile.ts
│       └── getProjects.ts
├── infrastructure/
│   ├── audio/
│   │   └── soundService.ts
│   ├── config/
│   │   └── theme.ts
│   ├── data/
│   │   └── portfolioData.ts
│   ├── i18n/
│   │   ├── languageStore.ts
│   │   └── translations.ts
│   └── repositories/
│       └── StaticPortfolioRepository.ts
├── presentation/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── BackgroundParticles.tsx
│   │   │   ├── CameraRig.tsx
│   │   │   ├── FloatingGallery.tsx
│   │   │   ├── Lighting.tsx
│   │   │   ├── ProjectCard3D.tsx
│   │   │   ├── SceneCanvas.tsx
│   │   │   ├── TimelineNode3D.tsx
│   │   │   └── TimelineSpiral.tsx
│   │   └── ui/
│   │       ├── AboutOverlay.tsx
│   │       ├── ContactOverlay.tsx
│   │       ├── HeroOverlay.tsx
│   │       ├── Loader.tsx
│   │       ├── MilestoneModal.tsx
│   │       ├── Navbar.tsx
│   │       ├── NavigationControls.tsx
│   │       └── ProjectModal.tsx
│   ├── hooks/
│   │   ├── usePortfolio.ts
│   │   └── useSceneState.ts
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── pages/
│   │   └── HomePage.tsx
│   └── styles/
│       └── index.css
├── App.tsx
└── main.tsx
```

---

## Instalación y Scripts locales

```bash
# 1. Clonar el repositorio
git clone https://github.com/acostasssssssss/portafolio.git
cd portafolio

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Otros scripts disponibles:

```bash
# Verificar tipos de TypeScript sin emitir archivos
npx tsc -p tsconfig.app.json --noEmit

# Compilar bundle de producción (TypeScript + Vite)
npm run build

# Previsualizar el build de producción localmente
npm run preview

# Ejecutar linter
npm run lint
```

---

## Despliegue

El proyecto está listo para desplegarse directamente en **Vercel** con la siguiente configuración:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Contacto

- **GitHub:** [github.com/acostasssssssss](https://github.com/acostasssssssss)
- **LinkedIn:** [linkedin.com/in/carlos-andres-acosta-yances-33659421b](https://linkedin.com/in/carlos-andres-acosta-yances-33659421b)
- **Email:** [acostayancescarlosandres6@gmail.com](mailto:acostayancescarlosandres6@gmail.com)
