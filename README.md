# Portfolio Multidisciplinario

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-publicado-2bb387?style=flat-square&logo=github)](https://jcam2327.github.io/portfolio-multidiciplinario/)

Sitio personal de **José Carlos Alayo Mondragón** para presentar su trayectoria académica, científica, tecnológica y profesional, junto con un enlace a un blog externo que documenta el proceso de aprendizaje.

> Estado: sitio navegable con home, catálogo de 17 proyectos (listado y detalle), perfil, formación y contacto. La vista de una página está publicada en GitHub Pages: <https://jcam2327.github.io/portfolio-multidiciplinario/>. El sitio Next.js aún no está desplegado en Vercel; la formación publica 2 estudios en curso y el contacto incluye GitHub, LinkedIn y email, mientras el perfil sigue **pendiente de confirmación**. La voz del sitio es en primera persona (tuteo), sobria pero personal.

## Enfoque

Ciencia, tecnología e ingeniería. Conectando conocimientos para resolver problemas reales.

Áreas representadas:

1. Desarrollo Frontend
2. Desarrollo Backend
3. Ciencia de Datos e Inteligencia Artificial
4. Química y Ciencias
5. Ingeniería e Industria 4.0
6. Educación y Tecnología Educativa
7. Proyectos interdisciplinarios (transversal)

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- Contenido en Markdown/MDX con `gray-matter` y `next-mdx-remote/rsc`
- Iconos Lucide
- Hosting previsto: Vercel (vista previa publicada en GitHub Pages desde `/docs`)

No se incorporan bases de datos ni backend independiente en esta primera versión.

## Puesta en marcha

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Comandos:

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run typecheck` | Verificación de tipos (`tsc --noEmit`) |

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar los valores:

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (metadatos y sitemap) |
| `NEXT_PUBLIC_GITHUB_URL` | Enlace a GitHub (opcional) |
| `NEXT_PUBLIC_LINKEDIN_URL` | Enlace a LinkedIn (opcional) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email de contacto (opcional) |
| `NEXT_PUBLIC_BLOG_URL` | URL del blog externo (si está vacía, no se muestra el enlace) |

Los valores reales nunca se commitean; `.env.local` es ignorado por Git.

## Despliegue

- **GitHub Pages (publicado):** vista de una página autocontenida desde `/docs` en <https://jcam2327.github.io/portfolio-multidiciplinario/>. Incluye catálogo de proyectos, portadas disponibles y estados reales.
- **Vercel (previsto):** despliegue del sitio Next.js (App Router). Pendiente de configurar `NEXT_PUBLIC_SITE_URL` y las variables de entorno en el hosting.

## Estructura

```text
content/    Contenido editable (perfil, proyectos, formación)
src/app/    Rutas y páginas (App Router)
src/components/  Componentes de UI, layout y secciones
src/lib/    Carga de contenido, configuración y utilidades
src/types/  Tipos compartidos
docs/       Documentación del proyecto y decisiones de arquitectura (GitHub Pages)
public/     Recursos estáticos
```

## Documentación

- [Documento maestro](docs/PROJECT_MASTER.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Contribución y convenciones](docs/CONTRIBUTING.md)

## Reglas de contenido

- No presentar estudios incompletos como títulos obtenidos.
- No presentar ideas o experimentos como proyectos terminados.
- No inventar proyectos, resultados ni certificaciones.
- No publicar datos personales ni documentos académicos privados.
- Escribir en primera persona con tuteo; sin voseo ni tercera persona en la voz pública.

Ver `docs/PROJECT_MASTER.md` para la especificación completa.
