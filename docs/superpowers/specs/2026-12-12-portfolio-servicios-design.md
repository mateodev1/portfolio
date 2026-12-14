# Portfolio v2: sitio estático orientado a servicios

Fecha: 2026-12-12 · Rama: `feat/servicios-estatico` (desde `v2`)

## Intención

Hoy el sitio es un portfolio de alguien que busca su primer trabajo ("pasé años
aprendiendo de manera autodidacta… hoy me siento preparado"). Eso ya no refleja
la realidad: Mateo lleva dos años como Full Stack en Declix (arquitectura,
infraestructura, coordinación de un equipo) y tiene productos propios en
producción.

El objetivo es que el sitio **venda desarrollo de software a medida** a pymes y
negocios de Argentina, apoyado en una idea central: **desarrollo rápido y
sólido, de la idea al software funcionando**. (Actualizado 2026-12-13: la IA ya
no se usa como argumento de velocidad en la home y los precios se publican; ver
`2026-12-13-planes-design.md`.) El perfil de Mateo pasa a ser el respaldo de esa promesa, no
el centro de la página.

Segundo público: un reclutador que entra a "Sobre mí" debe encontrar la
experiencia y el perfil técnico completos.

## Objetivos

- Home dirigida a pymes argentinas, en español, con una única acción: escribir
  por mail.
- Mensaje: desarrollo rápido, sólido porque sabe llevarlo a producción
  (infraestructura, despliegues, monitoreo, backups).
- Página `/sobre-mi` con experiencia, proyectos y stack para reclutadores.
- Sitio 100% estático: sin base de datos, sin autenticación, sin servidor.
- Al terminar, este trabajo reemplaza a `main`.

## No objetivos

- Blog, formulario con backend, versión en inglés.
- Panel para cargar proyectos: el contenido se edita en archivos del repo.
- WhatsApp u otros canales de contacto como acción principal.

## Anti-objetivos (sería un fracaso aunque funcione)

- Decir "barato" explícitamente. Los precios se publican como "desde", sin
  adjetivos sobre el precio.
- Sonar a "hago apps con IA" genérico: la diferencia es la experiencia real en
  producción, y tiene que verse.
- Inventar datos: todo logro, fecha, proyecto o cifra sale del LinkedIn de
  Mateo tal como está hoy (ver "Fuente de contenido").
- Lenguaje técnico en la home: la pyme no sabe qué es CI/CD. Lo técnico va en
  `/sobre-mi`.

## Enfoques considerados

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Next.js con `output: 'export'`** (elegido) | Reutiliza componentes, Tailwind y estructura de la v2; genera HTML estático; rutas (`/sobre-mi`) sin esfuerzo | Next es más herramienta de la necesaria para un sitio de contenido |
| B. Migrar a Astro | Pensado para contenido estático, menos JS | Reescritura casi total por una mejora de rendimiento imperceptible acá |
| C. Volver a la v1 (Vite + React) | Ya es estática | Diseño más atrasado, sin rutas; casi tanto trabajo como B |

Mateo eligió **A**: el esfuerzo va al contenido, que es lo que cambia el
resultado.

## Estructura del sitio

### Home `/` (pymes)

1. **Hero**: la promesa (software a medida, desarrollo rápido), una
   bajada corta y el botón "Escribime" (mailto).
2. **Qué hago**: 3–4 tipos de proyecto en lenguaje de negocio. Propuesta:
   sistemas internos a medida (reemplazar planillas), tiendas online,
   MVP/producto nuevo, IA aplicada al negocio (automatizar tareas con LLMs).
3. **Cómo trabajo**: 3 pasos: charla para entender el problema → prototipo
   rápido para validar → puesta en producción con mantenimiento (servidores,
   backups, monitoreo, contado en lenguaje simple).
4. **Casos**: proyectos reales, contados por el problema que resolvieron y no
   por el stack:
   - Agro Previsión (agroprevision.com.ar): plataforma de clima y herramientas
     para productores agropecuarios.
   - Tienda online para un supermercado de Córdoba (Next.js + NestJS), con las
     capturas existentes en LinkedIn si se consiguen.
   - SerenGPT / Declix: plataforma de empleo con IA llevada de prototipo a
     producción. *Llamada mía:* se nombra porque ya es público en el LinkedIn
     de Mateo; si prefiere no mostrarlo, se quita de la home y queda solo en
     `/sobre-mi`.
5. **Quién soy**: 2–3 líneas de respaldo con foto y link a `/sobre-mi`.
6. **Contacto**: llamado final con el mail (mailto) y links a LinkedIn y
   GitHub.

### `/sobre-mi` (reclutadores)

- Encabezado: nombre, titular de LinkedIn ("Full Stack Developer | Arquitectura
  de software y DevOps | AI Developer"), Argentina · remoto, botones CV,
  LinkedIn, GitHub, mail.
- Resumen: el "Acerca de" de LinkedIn, adaptado.
- Experiencia: Declix (dic 2024 – hoy, Ginebra, remoto) y Freelance (may–dic
  2024, Córdoba, remoto) con sus logros.
- Proyectos: Agro Previsión con stack y link.
- Stack agrupado: arquitectura e infraestructura · desarrollo · datos · IA.

## Fuente de contenido

Todo el texto sale del LinkedIn de Mateo (leído el 2026-12-12):

- Titular, "Acerca de" y aptitudes del perfil.
- Experiencia: Declix (Full Stack Developer, SerenGPT, coordina 2 devs) y
  freelance (tienda online de supermercado).
- Proyecto: Agro Previsión (oct 2026 – hoy), con funcionalidades y stack.

La copia de ese contenido está en el Anexo A al final de este documento y es
la única fuente válida.

Contacto: `mateopedehonta@gmail.com` (el que ya usa el sitio), siempre como
`mailto:`.

El contenido vive en archivos de datos tipados en el repo (por ejemplo
`src/content/`), separado de los componentes, para poder editarlo sin tocar
JSX.

## Decisiones técnicas

- `next.config.js`: `output: 'export'`, `images.unoptimized` (ya está).
- Se eliminan: Prisma (`prisma/`, `@prisma/client`, `prisma`), next-auth
  (`src/auth`, `src/app/api/auth`, `middleware.ts`), `/login`, `/dashboard`,
  `src/actions`, `src/utils/db.ts`, schemas de login/proyecto, el formulario de
  proyectos, `useCartStore`, y las dependencias sin uso: algoliasearch,
  react-instantsearch(-nextjs), pocketbase, axios, @tanstack/react-query(-devtools),
  @tanstack/react-table, zustand, react-dropzone, react-hook-form,
  @hookform/*, zod (si queda sin uso).
- Se elimina `.env` del repo y se agrega `.env` al `.gitignore`. El `.env` con
  credenciales ya está en el historial: hay que rotar `AUTH_SECRET` y la clave
  de la base si se siguen usando (fuera del alcance del código).
- `layout.tsx` deja de ser `"use client"` para poder exportar `metadata`
  (título, descripción y Open Graph orientados a pymes): importa para cómo se
  ve el link compartido y para buscadores.
- Un solo lockfile: se queda `package-lock.json` y se borra `pnpm-lock.yaml`.
- `package.json`: renombrar `ecommerce-sheets` → `portfolio`, quitar
  `prisma generate` del build.
- Postgres local de desarrollo (contenedor `portfolio-v2-db`) y `.env.local`
  dejan de hacer falta; se borran al final.
- Verificación: `npm run build` genera `out/` sin errores; las dos páginas se
  revisan en el navegador en desktop y mobile.

## Hosting: `matdev.site` en `vps-produccion`

Sale de Vercel. Relevado en el VPS (solo lectura, 2026-12-12):

- Cada app vive en `/home/mateo/apps/<app>` como stack de Docker Compose, sin
  puertos publicados en el host, con **su propio contenedor `cloudflared`**
  (Cloudflare Tunnel). Cloudflare termina el HTTPS.
- Referencia a copiar: `agroclima` (`compose.tunnel.yaml` + Caddy en `:80` +
  `docker/cloudflared.yaml` con `ingress` por hostname, credenciales en
  `./secrets/`, contenedores `read_only`, `cap_drop: [ALL]`).
- Hoy `matdev.site` resuelve a Cloudflare y responde 530: no hay ninguna ruta
  de túnel para el dominio raíz (los subdominios `agroclima.` y `aoe2.` sí la
  tienen). `www.matdev.site` no tiene registro.

Diseño:

- Stack nuevo `/home/mateo/apps/matdev`: un servicio `web` (`caddy:alpine`,
  `file_server` sobre `./site` montado de solo lectura, en `:80`) y un servicio
  `tunnel` (`cloudflared`) con la misma forma que el de `agroclima`.
- Ingress del túnel: `matdev.site` y `www.matdev.site` → `http://web:80`;
  `www` redirige al dominio raíz desde Caddy.
- Los archivos del stack (`compose.yaml`, `Caddyfile`, plantilla de
  `cloudflared.yaml`) viven en el repo, en `deploy/`.
- Deploy: `npm run deploy` = `next build` + `rsync` de `out/` a
  `vps-produccion:/home/mateo/apps/matdev/site/`. Caddy sirve los archivos
  nuevos sin reiniciar.
- Pasos de Mateo (necesitan su cuenta de Cloudflare): crear el túnel, dejar
  sus credenciales en `secrets/` del stack y los registros DNS de
  `matdev.site` y `www`. Después, dar de baja el proyecto en Vercel.
- Open Graph y `metadataBase`: `https://matdev.site`.

## Llevarlo a `main`

`main` (v1, Vite) y `v2` no comparten historia, así que no se mergean. Al
terminar:

1. Tag `v1-archive` sobre el `main` actual, para conservar la v1.
2. `main` pasa a apuntar al resultado de esta rama (force push). Se confirma
   con Mateo antes de hacerlo porque reescribe `main` en GitHub.
3. Cuentas de GitHub en juego (verificado 2026-12-12):
   - `origin` es `mateodev1/portfolio`, un fork de `mateodeveloper01/portfolio`.
     `gh` está autenticado como `mateodev1`.
   - La v2 enlaza a `github.com/mateodev1` (`Contact.tsx`); la v1 enlazaba a
     `github.com/mateopedehonta`.
   - El fork tiene como homepage `https://portfolio-seven-jade-24.vercel.app`.
   Decisión (Mateo lo dejó a mi criterio): el sitio enlaza a
   `github.com/mateodev1` y `main` se reescribe en `mateodev1/portfolio`.

## Lo que queda a criterio de quien construye

- Diseño visual: se mantiene la línea de la v2 (fondo oscuro, Tailwind,
  componentes shadcn existentes) y se puede ajustar.
- Redacción final de los textos, siguiendo las reglas de arriba.
- Íconos e imágenes de los casos (captura de agroprevision.com.ar; para la
  tienda, las de LinkedIn o un placeholder sobrio).
- Link al CV: se reutiliza el de la v1 (Google Drive) y se marca para que Mateo
  confirme que está actualizado.

## Anexo A: contenido de LinkedIn (leído el 2026-12-12)

Perfil: https://www.linkedin.com/in/mateo-pedehontaa/

**Titular:** Full Stack Developer | Arquitectura de software y DevOps | AI
Developer | TypeScript · NestJS · Next.js · Docker. Ubicación: Argentina.

**Acerca de:**
Soy desarrollador full stack, especializado en arquitectura de software y
DevOps. Mi fuerte es llevar productos de un prototipo a producción: definir la
arquitectura, montar servidores, bases de datos y entornos, automatizar los
despliegues con CI/CD y dejar el monitoreo y los backups funcionando.
Hoy lo hago en Declix, donde además coordino a dos desarrolladores y tomo las
decisiones técnicas. Por fuera desarrollé Agro Previsión, una plataforma para
el agro en la que hice todo el desarrollo y la infraestructura.
También trabajo con IA aplicada: integro LLMs en productos reales y uso agentes
de código como Claude Code y Codex en el día a día.
- Arquitectura e infraestructura: Docker, Linux, Nginx, CI/CD con Bitbucket
  Pipelines, Grafana, Prometheus y Loki.
- Desarrollo: TypeScript, Node.js, NestJS, Next.js, React, Prisma y LangChain.
- Datos: MariaDB, PostgreSQL, Elasticsearch y Redis.

**Principales aptitudes:** Arquitectura de software · DevOps · NestJS · Docker
· TypeScript.

### Experiencia

**Full Stack Developer · Declix** · Jornada completa · dic 2024 – actualidad ·
Ginebra, Suiza (remoto)
Llevé SerenGPT de un prototipo temprano a un producto en producción. Hoy
coordino a dos desarrolladores y tomo las decisiones técnicas.
- Diseñé la arquitectura del sistema: frontend, backend, crawler, panel de
  administración y servicio de análisis, en un monorepo, y cómo se comunican.
- Monté los entornos de desarrollo, pruebas y producción: servidores con
  Docker, bases de datos, gestión de secretos y despliegues automáticos con
  CI/CD.
- Monitoreo y alertas con Grafana, Prometheus y Loki, incluidas las alertas
  sobre los backups diarios.
- Diseñé y construí desde cero el sistema de recolección diaria de ofertas de
  empleo y el matching que recomienda a cada usuario según su perfil.
- Pipeline de LLMs que asigna a cada oferta una ocupación ISCO y sus
  competencias.
- Armé la estructura del servicio de análisis del mercado laboral y su
  integración con el backend.
- Recomendador de rutas de carrera que muestra, para cada ocupación posible, el
  tiempo, el costo de formación y las ofertas disponibles.
- Seguridad y privacidad de datos (autenticación, cifrado y auditoría) y
  control de calidad automatizado del código.

**Full Stack Developer · Freelance** · may 2024 – dic 2024 · Córdoba,
Argentina (remoto)
Tienda online en producción para un supermercado, con Next.js en el frontend y
NestJS en el backend.
- Renderizado híbrido y optimización del rendimiento en el frontend.
- API REST y gestión de la base de datos en el backend.
- Diseño adaptable para comprar desde el teléfono.
(LinkedIn tiene dos capturas: minimarket_1.png y minimarket_2.png.)

### Proyectos

**Agro Previsión** · https://agroprevision.com.ar · oct 2026 – actualidad
Plataforma web de clima y herramientas para productores y profesionales del
agro en Argentina. Mateo hizo todo el desarrollo y la infraestructura; un
ingeniero agrónomo aportó el conocimiento agronómico.
- Pronóstico por ubicación e indicadores agroclimáticos: riesgo de heladas,
  condiciones de pulverización (Delta T), precipitación acumulada y grados día.
- Calculadoras de lote: densidad de siembra, calibración de pulverizadora,
  dosis de fertilizante, rendimiento estimado y márgenes.
- Cuentas con establecimientos y lotes, con sus límites sobre mapas
  satelitales.
- Sección de mercado con precios de granos, hacienda y remates, integrados
  desde diez fuentes públicas.
- Arquitectura y despliegue: aplicación, base de datos y procesador en segundo
  plano en contenedores Docker separados, HTTPS automático, migraciones
  versionadas y backups diarios verificados.
- Stack: TanStack Start, React, TypeScript, Tailwind CSS, Drizzle ORM,
  PostgreSQL, Docker, Caddy, Auth0 y Playwright.
