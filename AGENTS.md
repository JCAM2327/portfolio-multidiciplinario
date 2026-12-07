# AGENTS.md

Portfolio personal multidisciplinario (José Carlos Alayo Mondragón). Next.js App Router + TypeScript + Tailwind CSS v4 + contenido MDX. Sitio en español; la voz pública es **primera persona con tuteo** (sin voseo ni tercera persona).

## Estado actual

- Estructura creada: configs raíz + `src/` (`app/`, `components/`, `lib/`, `types/`), `content/`, `docs/` y `public/`.
- `docs/` contiene `PROJECT_MASTER.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `CONTRIBUTING.md`, `index.html` (portfolio de una página en HTML/CSS/JS vanilla, autocontenido, pensado para GitHub Pages desde `/docs`) y `.nojekyll`. Este `index.html` es una pieza independiente del sitio Next.js y debe respetar las mismas reglas de contenido **y el mismo copy en primera persona**; está publicado en `https://jcam2327.github.io/portfolio-multidiciplinario/`. Los enlaces de GitHub, LinkedIn y email salen de `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL` y `NEXT_PUBLIC_CONTACT_EMAIL`.
- `content/` contiene contenido honesto en primera persona: el perfil ya se completó con datos verificados (2 estudios en curso); `content/formacion.md` declara 2 estudios en curso con `confirmed: true` (Ingeniería Química UNMDP desde 2024 y Tecnicatura en Ciencia de Datos e IA, ISFT Nº 204, 2025–2027). `content/proyectos/` reúne 15 proyectos públicos en MDX, con estado real y enlaces verificados; 9 tienen portada y 6 usan placeholder. No inventar datos para rellenarlos.
- Rutas existentes: home, `/sobre-mi`, `/proyectos` (filtros por área y estado; acepta `?area=frontend`), `/proyectos/[slug]` (render MDX y portada si existe), `/formacion`, `/contacto` y 404 personalizada. El blog es un **enlace externo** (`NEXT_PUBLIC_BLOG_URL`); no hay contenido ni rutas de blog internas.
- Home y proyectos: la portada Next.js muestra solo los proyectos con `featured: true` (máx. 6, `FEATURED_HOME_LIMIT` en `src/lib/content.ts`), vía `FeaturedProjects` + `getFeaturedProjectSummaries()`; el catálogo completo (17) y los filtros siguen en `/proyectos`. Cómo marcar destacado: `content/proyectos/README.md`. `docs/index.html` (GitHub Pages) aún lista el catálogo completo por área y no consume `featured`.
- SEO: `src/app/sitemap.ts`, `src/app/robots.ts`, favicon en `src/app/icon.svg` y metadatos por página. Navegación con `aria-current`; enlaces externos con `rel="noopener noreferrer"`. La navegación principal incluye la ruta `/proyectos`.
- Diseño: el home de Next.js replica el sistema visual de `docs/index.html` (tema claro/oscuro con `data-theme`, hero oscuro, métricas, secciones y contacto), con tokens semánticos en `globals.css` (`@theme inline`). Utilidades compartidas en `src/lib/styles.ts`, navegación en `src/lib/navigation.ts` y copy/datos en `src/lib/portfolio.ts`; `ThemeToggle` y `Typewriter` son client components. Header, menú móvil, footer, tarjetas, filtros y prosa MDX usan los mismos tokens. Las páginas secundarias (`/sobre-mi`, `/formacion`, `/contacto`) reutilizan el copy del home; `/proyectos` muestra filtros, tarjetas con portada/placeholder y enlaces a demo/repo.
- Voz del contenido (2026-11-16): copy en **primera persona, tuteo, tono sobrio pero personal**. Fuente central: `PORTFOLIO_COPY` en `src/lib/portfolio.ts` + strings inline en páginas. Espejo obligatorio en `docs/index.html`. Prohibido reintroducir “se publicará / la persona autora / Portfolio personal de…” ni voseo (`podés`, `necesitás`). Reglas en `docs/PROJECT_MASTER.md` apartado 3.
- Portadas de proyectos: se guardan en `public/proyectos/<slug>/cover.{png,jpg,jpeg,webp,avif}` y `src/lib/content.ts` las detecta automáticamente. `ProjectCover` muestra la imagen o un placeholder. `content/proyectos/README.md` documenta el flujo. En `docs/index.html` las copias viven en `docs/img/proyectos/<slug>.webp`.
- Enlaces de proyectos: verificación externa 2026-11-16 (tras corregir con `gh repo list`): repos renombrados corregidos en MDX y `docs/index.html` (`colectivo-221-app`, `data-cleaning-sales-pipeline`, `The_Spotify_Project_models`, `juego-del-Amigo-Secreto` + demo Pages). `apunte-probabilidad-estadistica` se eliminó (repo privado eliminado, sin demo pública). `the-spotify-project-models`: la demo fue retirada; el proyecto quedó como `MVP`. `automatizacion-rendimiento-rx` tiene demo en `https://rendimientoquimico.vercel.app`. `chatbot-contable` está marcado como `prototipo` (Render con cold start). Destacados en home: `automatizacion-rendimiento-rx`, `chatbot-contable`, `data-friendly`, `sabor-del-norte`, `trayectai`. Se eliminaron `r-book`, `geospatial-ml`, `ejercicios-python-ciencia-datos`, `challenge-portfolio` y `apunte-probabilidad-estadistica` (repos inexistentes o eliminados): catálogo de 15 proyectos.
- `tests/` y `scripts/` no existen. Hay lockfile (`package-lock.json`) y dependencias instaladas; no hay lint, tests ni CI. El directorio es un repositorio Git (rama `main`, remoto `https://github.com/JCAM2327/portfolio.git`). Al 2026-11-16 la rama local puede ir por delante de `origin/main` (verificar con `git status` antes de cerrar una fase).
- Carpeta residual `public/proyectos/portafolio-ana-garcia/` eliminada (quedó vacía tras borrar el proyecto).
- `npm run typecheck` y `npm run build` se ejecutaron correctamente el 2026-12-02. Repetirlos antes de cerrar una fase.
- Las carpetas vacías `Front End/`, `Back End/`, `Ciencia de Datos/`, `Física/`, `Full Stack/`, `Quimica _(Ing_Lic_ Prof)/`, `Blog_de_avance_profesional/` y `Aplicación_conjunta_de_todo/` son restos de la organización anterior. No escribir en ellas; la estructura vigente es `content/` + `src/`.

## Comandos

- `npm install` — instala dependencias; ya existe `package-lock.json`.
- `npm run dev` — servidor en `http://localhost:3000`.
- `npm run build` — build de producción.
- `npm run typecheck` — única verificación disponible (`tsc --noEmit`). No hay script de lint ni de tests; no inventar comandos.

## Convenciones técnicas

- Tailwind es **v4**: plugin `@tailwindcss/postcss` en `postcss.config.mjs` y `@import "tailwindcss";` en el CSS global. No usar `@tailwind base/components/utilities` ni `tailwind.config` estilo v3.
- Contenido previsto: `.mdx` bajo `content/`, parseado con `gray-matter` y renderizado con `next-mdx-remote/rsc`. Mantener esa ruta. El blog no usa MDX local: es un enlace externo configurable por `NEXT_PUBLIC_BLOG_URL`.
- Alias de imports: `@/*` → `src/*`. Iconos: `lucide-react`.
- No introducir base de datos, Redis ni backend separado sin una necesidad funcional demostrable.

## Contenido y privacidad (crítico)

- Escribir contenido y documentación en español; voz en **primera persona con tuteo**.
- No inventar formación, títulos, proyectos, resultados, certificaciones ni experiencia.
- No presentar estudios cursados/incompletos como títulos obtenidos, ni ideas como proyectos terminados. Usar los estados del proyecto (`idea`, `en desarrollo`, `MVP`, etc.) y marcar lo pendiente de confirmación.
- No publicar datos personales, documentos académicos privados ni secretos. URLs y email provienen de variables `NEXT_PUBLIC_*`.
- La especificación completa está en `docs/PROJECT_MASTER.md`.
