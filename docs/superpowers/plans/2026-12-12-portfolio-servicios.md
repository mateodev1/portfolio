# Portfolio estático orientado a servicios: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir la v2 (Next.js + Prisma) en un sitio estático que vende
software a medida a pymes argentinas, con `/sobre-mi` para reclutadores,
servido en `matdev.site` desde `vps-produccion`.

**Architecture:** Next.js 14 con `output: 'export'` genera `out/`. Todo el
contenido vive en módulos tipados en `src/content/`; los componentes solo lo
renderizan. En el VPS, un stack de Compose (`caddy` + `cloudflared`) sirve
`out/` detrás de un Cloudflare Tunnel, igual que `agroclima`.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind 3, shadcn/ui
existente, `@phosphor-icons/react`, Vitest (nuevo, solo dev), Docker Compose,
Caddy 2, cloudflared.

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-servicios-design.md`
(el Anexo A es la única fuente de contenido).

## Global Constraints

- Rama de trabajo: `feat/servicios-estatico`. Commits en conventional commits, sin líneas de atribución.
- Sitio 100% estático: nada de Prisma, next-auth, server actions, rutas API ni middleware.
- Idioma de la interfaz: español rioplatense neutro y profesional (voseo en llamados a la acción: "Escribime", "Contame").
- Nunca aparecen en la copia: "barato", "económico", "low cost", "precio bajo". Los precios se publican como "desde", sin adjetivos sobre el precio.
- Lenguaje técnico (CI/CD, Docker, ISCO, etc.) solo en `/sobre-mi`; la home habla en términos de negocio.
- Todo hecho, fecha, logro o cifra sale del Anexo A del spec. No se inventa nada (ni clientes, ni métricas, ni testimonios).
- URL canónica: `https://matdev.site`. Email de contacto: `mateopedehonta@gmail.com`, siempre como `mailto:`.
- Links: LinkedIn `https://www.linkedin.com/in/mateo-pedehontaa/`, GitHub `https://github.com/mateodev1`, CV `https://drive.google.com/file/d/1nICWz4MWQzzUWvcuakSEmT5WJz22YN6B/view?usp=sharing`.
- Links externos: `target="_blank"` y `rel="noopener noreferrer"`.
- Se mantiene la línea visual de la v2: fondo `#16181D`, clases tipográficas de `globals.css`, componentes de `src/components/ui`.

## Review Focus

1. **Mobile a 375 px**: ninguna sección provoca scroll horizontal (`document.documentElement.scrollWidth <= innerWidth`). Test en Task 6.
2. **Entrar directo a `/sobre-mi` (sin barra final) o recargar ahí**: el servidor devuelve la página, no un 404. Test en Task 5.
3. **URL inexistente**: responde 404 con la página `not-found` del sitio, no la página vacía de Caddy. Test en Task 5.
4. **`www.matdev.site`**: redirige con 301 a `https://matdev.site` conservando la ruta. Test en Task 5.
5. **Link compartido por WhatsApp/LinkedIn**: el HTML trae `og:title`, `og:description` y `og:url` absolutos con `https://matdev.site`. Test en Task 3.

---

### Task 1: Pasar a sitio estático y limpiar lo que sobra

**Files:**
- Delete: `prisma/`, `src/actions/`, `src/auth/`, `src/app/api/`, `src/app/login/`, `src/app/dashboard/`, `src/middleware.ts`, `src/utils/db.ts`, `src/schemas/`, `src/stores/`, `src/types.d.ts`, `src/components/projects/ProjectForm.tsx`, `src/components/projects/ProjectList.tsx`, `src/components/projects/ProyectItem.tsx`, `pnpm-lock.yaml`
- Untrack: `.env` (`git rm --cached .env`; el archivo local se borra también)
- Modify: `.gitignore` (agregar `.env`, `out/`), `package.json`, `next.config.js`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/index.ts`
- Create: `vitest.config.ts`, `tests/helpers/out.ts`, `tests/build.test.ts`

**Interfaces:**
- Produces: `readOut(path: string): string` en `tests/helpers/out.ts`, que lee un archivo de `out/` y lanza un error claro si no existe ("Run npm run build first"). La usan las Tasks 3, 4 y 5.
- Produces: scripts `build` (`next build`), `test` (`vitest run`), `check` (`npm run build && npm test`).

- [ ] **Step 1: Instalar Vitest y escribir el test del build**

`npm i -D vitest`. `vitest.config.ts` con `test.include: ["tests/**/*.test.ts"]`, `environment: "node"`.

```ts
// tests/build.test.ts
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

describe("static export", () => {
  it("generates the home page", () => {
    expect(readOut("index.html")).toContain("<html");
  });
  it("does not ship removed routes", () => {
    expect(existsSync("out/login")).toBe(false);
    expect(existsSync("out/dashboard")).toBe(false);
    expect(existsSync("out/api")).toBe(false);
  });
});
```

- [ ] **Step 2: Correr y verificar que falla**

Run: `npx vitest run tests/build.test.ts`
Expected: FAIL ("Run npm run build first": todavía no existe `out/`).

- [ ] **Step 3: Borrar lo listado, configurar el export y limpiar dependencias**

- `next.config.js`: agregar `output: "export"`, `trailingSlash: true`; conservar `images.unoptimized: true` y quitar `logging`.
- `package.json`: `name: "portfolio"`; `build: "next build"`; quitar `prisma:deploy`; agregar `test` y `check`. Desinstalar: `@prisma/client`, `prisma`, `next-auth`, `algoliasearch`, `react-instantsearch`, `react-instantsearch-nextjs`, `pocketbase`, `axios`, `@tanstack/react-query`, `@tanstack/react-query-devtools`, `@tanstack/react-table`, `zustand`, `react-dropzone`, `react-hook-form`, `@hookform/resolvers`, `@hookform/devtools`, `zod`, `@tailwindcss/line-clamp`.
- Borrar `src/components/ui/form.tsx` (depende de `react-hook-form`) y sacarlo de `src/components/index.ts` junto con los exports de `projects/*`. Si `tsc` marca otro componente de `ui/` que importe algo desinstalado, se borra igual.
- `src/app/layout.tsx`: componente de servidor (sin `"use client"`), sin `QueryClientProvider`; conserva `<html lang="es">`, el `<body>` y el footer.
- `src/app/page.tsx`: temporalmente renderiza `<Home />` y `<Contact />` (la Task 3 lo reemplaza).

- [ ] **Step 4: Build y tests**

Run: `npm run check`
Expected: el build termina con "Export successful" (o equivalente de Next 14) y Vitest PASS en `tests/build.test.ts`. `git grep -n "prisma\|next-auth\|@tanstack" -- src package.json` no devuelve nada.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "refactor: convert site to static export and drop backend"
```

---

### Task 2: Contenido tipado en `src/content/`

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/content/services.ts`, `src/content/process.ts`, `src/content/cases.ts`, `src/content/profile.ts`, `src/content/index.ts`
- Test: `tests/content.test.ts`

**Interfaces:**
- Produces (en `types.ts`, reexportado por `index.ts`):

```ts
export type ServiceIcon = "system" | "store" | "rocket" | "ai";
export interface Service { id: string; title: string; description: string; icon: ServiceIcon }
export interface ProcessStep { title: string; description: string }
export interface CaseStudy { id: string; name: string; problem: string; solution: string; outcome: string; url?: string; image?: string }
export interface Experience { company: string; role: string; employment: string; start: string; end: string | null; location: string; summary: string; highlights: string[] }
export interface Project { name: string; url: string; start: string; summary: string; highlights: string[]; stack: string[] }
export interface SkillGroup { label: string; items: string[] }
export interface Profile { name: string; headline: string; location: string; about: string[]; experience: Experience[]; projects: Project[]; skills: SkillGroup[] }
export interface Site { url: string; title: string; description: string; email: string; links: { linkedin: string; github: string; cv: string } }
```

- Produces (valores exportados): `site: Site`, `services: Service[]`, `processSteps: ProcessStep[]`, `cases: CaseStudy[]`, `profile: Profile`.

- [ ] **Step 1: Escribir los tests de contenido**

```ts
// tests/content.test.ts
import { describe, expect, it } from "vitest";
import { cases, processSteps, profile, services, site } from "../src/content";

const allStrings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(allStrings) : [];
const content = { site, services, processSteps, cases, profile };

describe("content", () => {
  it("never promises a low price", () => {
    for (const s of allStrings(content)) expect(s).not.toMatch(/barat|económic|low.?cost|precio bajo/i);
  });
  it("uses the canonical site data", () => {
    expect(site.url).toBe("https://matdev.site");
    expect(site.email).toBe("mateopedehonta@gmail.com");
    expect(site.links.github).toBe("https://github.com/mateodev1");
  });
  it("only links over https", () => {
    for (const s of allStrings(content).filter((s) => /^[a-z]+:\/\//.test(s))) expect(s).toMatch(/^https:\/\//);
  });
  it("has the planned home structure", () => {
    expect(services.map((s) => s.id)).toEqual(["sistemas", "tiendas", "mvp", "ia"]);
    expect(processSteps).toHaveLength(3);
    expect(cases.map((c) => c.id)).toEqual(["agro-prevision", "tienda-supermercado", "serengpt"]);
  });
  it("matches the LinkedIn experience", () => {
    expect(profile.experience.map((e) => [e.company, e.start, e.end])).toEqual([
      ["Declix", "2024-12", null],
      ["Freelance", "2024-05", "2024-12"],
    ]);
    expect(profile.projects[0]).toMatchObject({ name: "Agro Previsión", url: "https://agroprevision.com.ar", start: "2026-10" });
  });
});
```

- [ ] **Step 2: Correr y verificar que falla**

Run: `npx vitest run tests/content.test.ts`
Expected: FAIL (no existe `src/content`).

- [ ] **Step 3: Escribir el contenido**

Usar imports relativos dentro de `src/content/` (los tests no resuelven `@/`). Fechas como `"YYYY-MM"`.

- `site`: `title` = "Mateo Pedehontaa · Software a medida para tu negocio"; `description`: una oración sobre software a medida en semanas gracias a la IA, puesto en producción y mantenido.
- `services` (ids fijos): `sistemas` (sistemas internos que reemplazan planillas y procesos manuales), `tiendas` (tiendas online para vender desde el celular), `mvp` (validar una idea con un producto real), `ia` (automatizar tareas del negocio con IA).
- `processSteps`: 1) charla para entender el problema, 2) prototipo rápido para validar, 3) puesta en producción y mantenimiento (servidores, copias de seguridad y monitoreo dichos en lenguaje simple).
- `cases`, en este orden, contados como problema → solución → resultado, en términos de negocio y solo con datos del Anexo A:
  - `agro-prevision`: productores del agro, clima e indicadores, calculadoras de lote, precios de mercado de diez fuentes públicas; `url: "https://agroprevision.com.ar"`, `image: "/cases/agro-prevision.png"`.
  - `tienda-supermercado`: supermercado de Córdoba que vende online y se compra desde el teléfono; sin `url`; `image` solo si se consiguen las capturas de LinkedIn (si no, se omite).
  - `serengpt`: plataforma de empleo con IA llevada de prototipo a producción, que recomienda ofertas según el perfil; sin `url`, sin `image`.
- `profile`: copia del Anexo A (titular, "Acerca de" partido en párrafos, las dos experiencias con todos sus logros, Agro Previsión con funcionalidades y stack). `skills`: 4 grupos con estas etiquetas: "Arquitectura e infraestructura", "Desarrollo", "Datos", "IA aplicada" (este último: LLMs, LangChain, Claude Code, Codex).

- [ ] **Step 4: Correr y verificar que pasa**

Run: `npx vitest run tests/content.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content tests/content.test.ts && git commit -m "feat: add typed site content from LinkedIn profile"
```

---

### Task 3: Home para pymes, navegación y metadata

**Files:**
- Create: `src/components/home/Hero.tsx`, `Services.tsx`, `Process.tsx`, `Cases.tsx`, `AboutTeaser.tsx`, `ContactCta.tsx`; `src/components/nav/Header.tsx`; `public/cases/agro-prevision.png`
- Modify: `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/index.ts`
- Delete: `src/components/Home.tsx`, `src/components/MyService.tsx`, `src/components/Contact.tsx`, `src/components/CarouselSkills.tsx`, `public/icons/whatsapp.svg`
- Test: `tests/home.test.ts`

**Interfaces:**
- Consumes: `site`, `services`, `processSteps`, `cases` de `@/content` (Task 2); `readOut` (Task 1).
- Produces: `Header` (server component, links: Servicios `/#servicios`, Casos `/#casos`, Sobre mí `/sobre-mi/`, botón "Escribime" `mailto:`), usado también por la Task 4 desde `layout.tsx`.

- [ ] **Step 1: Escribir los tests de la home**

```ts
// tests/home.test.ts
import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

const html = () => readOut("index.html");

describe("home", () => {
  it("renders every section in order", () => {
    const ids = ["inicio", "servicios", "como-trabajo", "casos", "quien-soy", "contacto"];
    const positions = ids.map((id) => html().indexOf(`id="${id}"`));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
  it("offers email as the only contact action", () => {
    expect(html()).toContain('href="mailto:mateopedehonta@gmail.com');
    expect(html()).not.toMatch(/wa\.me|whatsapp/i);
  });
  it("links to the recruiter page", () => {
    expect(html()).toContain('href="/sobre-mi/"');
  });
  it("opens external links safely", () => {
    for (const tag of html().match(/<a [^>]*target="_blank"[^>]*>/g) ?? []) expect(tag).toContain('rel="noopener noreferrer"');
  });
  it("has absolute Open Graph metadata", () => {
    expect(html()).toContain('property="og:url" content="https://matdev.site/"');
    expect(html()).toMatch(/property="og:title" content="[^"]+"/);
    expect(html()).toMatch(/property="og:description" content="[^"]+"/);
  });
  it("keeps technical jargon off the home page", () => {
    expect(html()).not.toMatch(/CI\/CD|Docker|Prometheus|ISCO|monorepo/);
  });
});
```

- [ ] **Step 2: Build y verificar que falla**

Run: `npm run check`
Expected: FAIL en `tests/home.test.ts` (faltan secciones y metadata).

- [ ] **Step 3: Implementar la home**

- `page.tsx` renderiza, en orden: `Hero` (`id="inicio"`), `Services` (`id="servicios"`), `Process` (`id="como-trabajo"`), `Cases` (`id="casos"`), `AboutTeaser` (`id="quien-soy"`, con foto `/avatar.png`, 2–3 líneas y link a `/sobre-mi/`), `ContactCta` (`id="contacto"`, mailto más LinkedIn y GitHub).
- Hero: título con la promesa (software a medida en semanas, gracias a la IA), una bajada que dice que además queda en producción y mantenido, y el botón principal `mailto:` con asunto prellenado (`?subject=Quiero%20un%20proyecto`).
- `Services`: un ícono de `@phosphor-icons/react/dist/ssr` por `ServiceIcon` (`system→Desktop`, `store→Storefront`, `rocket→RocketLaunch`, `ai→Robot`).
- `Cases`: tarjeta con imagen si hay `image`, problema, solución y resultado, y link "Ver sitio" si hay `url`.
- `public/cases/agro-prevision.png`: captura de la home de `https://agroprevision.com.ar` a 1280×800, guardada como PNG optimizado (menos de 300 KB).
- `layout.tsx`: `export const metadata: Metadata` con `metadataBase: new URL(site.url)`, `title`, `description`, `openGraph { title, description, url: "/", siteName: "matdev", locale: "es_AR", type: "website" }`, y `<Header />` antes de `{children}`.
- Footer: `© {año} Mateo Pedehontaa · matdev.site`.

- [ ] **Step 4: Build y tests**

Run: `npm run check`
Expected: PASS en todos los tests.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: rebuild home page around custom software services"
```

---

### Task 4: Página `/sobre-mi` para reclutadores

**Files:**
- Create: `src/app/sobre-mi/page.tsx`, `src/components/about/Experience.tsx`, `src/components/about/Skills.tsx`
- Test: `tests/about.test.ts`

**Interfaces:**
- Consumes: `profile`, `site` de `@/content`; `readOut`.

- [ ] **Step 1: Escribir los tests**

```ts
// tests/about.test.ts
import { describe, expect, it } from "vitest";
import { readOut } from "./helpers/out";

const html = () => readOut("sobre-mi/index.html");

describe("/sobre-mi", () => {
  it("shows the full professional profile", () => {
    for (const text of ["Full Stack Developer", "Declix", "SerenGPT", "Freelance", "Agro Previsión", "NestJS", "Grafana"]) {
      expect(html()).toContain(text);
    }
  });
  it("links CV, LinkedIn, GitHub and email", () => {
    expect(html()).toContain("drive.google.com/file/d/1nICWz4MWQzzUWvcuakSEmT5WJz22YN6B");
    expect(html()).toContain("linkedin.com/in/mateo-pedehontaa");
    expect(html()).toContain("github.com/mateodev1");
    expect(html()).toContain("mailto:mateopedehonta@gmail.com");
  });
  it("has its own title and canonical Open Graph url", () => {
    expect(html()).toMatch(/<title>[^<]*Sobre mí[^<]*<\/title>/);
    expect(html()).toContain('property="og:url" content="https://matdev.site/sobre-mi/"');
  });
});
```

- [ ] **Step 2: Build y verificar que falla**

Run: `npm run check`
Expected: FAIL (no existe `out/sobre-mi/index.html`).

- [ ] **Step 3: Implementar la página**

Bloques, en orden: encabezado (nombre, `headline`, `location` · remoto, botones CV / LinkedIn / GitHub / mail), "Acerca de" (`profile.about`), "Experiencia" (`Experience`: empresa, rol, modalidad, período formateado como "dic. 2024 – actualidad", ubicación, resumen y lista de logros), "Proyectos" (Agro Previsión con link, logros y stack como chips) y "Stack" (`Skills`, un grupo por `SkillGroup`). `export const metadata` con `title: "Sobre mí · Mateo Pedehontaa"` y `openGraph.url: "/sobre-mi/"`.

- [ ] **Step 4: Build y tests**

Run: `npm run check`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add recruiter-facing about page"
```

---

### Task 5: Stack de producción (Caddy + Cloudflare Tunnel) y script de deploy

**Files:**
- Create: `deploy/compose.yaml`, `deploy/Caddyfile`, `deploy/cloudflared.yaml.template`, `deploy/README.md`, `scripts/deploy.sh`, `tests/serve.test.ts`
- Modify: `package.json` (script `deploy`), `.gitignore` (`deploy/secrets/`, `deploy/cloudflared.yaml`)

**Interfaces:**
- Consumes: `out/` (Tasks 1–4).
- Produces: en el VPS, `/home/mateo/apps/matdev/` con `compose.yaml`, `Caddyfile`, `cloudflared.yaml`, `secrets/cloudflare_credentials`, `site/`.

- [ ] **Step 1: Escribir el test del servidor**

`tests/serve.test.ts` se saltea salvo que exista la variable `SERVE_URL` (`describe.skipIf(!process.env.SERVE_URL)`). Hace `fetch` con `redirect: "manual"` y verifica:
- `GET /` → 200 y el body contiene `id="servicios"`.
- `GET /sobre-mi` → 200 o 308 hacia `/sobre-mi/`; si es 308, `GET /sobre-mi/` → 200.
- `GET /no-existe/` → 404 y el body contiene el texto de `src/app/not-found.tsx`.
- `GET /sobre-mi/` con header `Host: www.matdev.site` → 301 y `location: https://matdev.site/sobre-mi/`. Este caso usa `node:http` (`http.get` con `headers: { host }`), porque `fetch` no deja cambiar el header `Host`.

- [ ] **Step 2: Correr y verificar que falla**

Run: `docker compose -f deploy/compose.yaml up -d web` y después `SERVE_URL=http://localhost:8080 npx vitest run tests/serve.test.ts`
Expected: FAIL (no existe `deploy/compose.yaml`).

- [ ] **Step 3: Escribir el stack, copiando la forma de `/home/mateo/apps/agroclima`**

- `compose.yaml`: `name: matdev`. Servicio `web`: `caddy:2.11.2-alpine`, monta `./Caddyfile` en `/etc/caddy/Caddyfile` y `${SITE_DIR:-./site}` en `/srv`, ambos de solo lectura (en el VPS `site/` está al lado del `compose.yaml`; `compose.local.yaml` define `SITE_DIR` como `../out`), `read_only: true`, `cap_drop: [ALL]`, `security_opt: [no-new-privileges:true]`, `tmpfs` para `/data` y `/config`, healthcheck con `wget -qO- http://127.0.0.1/`. Sin `ports` en producción; un `compose.local.yaml` publica `8080:80` solo para el test. Servicio `tunnel`: igual al de `agroclima` (`cloudflare/cloudflared:2026.11.0`, `--config /etc/cloudflared/config.yaml run ${CLOUDFLARE_TUNNEL_ID:?}`, secret `cloudflare_credentials`, `depends_on: web healthy`), con el perfil `tunnel` para que localmente no arranque.
- `Caddyfile`: `{ auto_https off }`; bloque `http://www.matdev.site` → `redir https://matdev.site{uri} 301`; bloque `:80` con `root * /srv`, `try_files {path} {path}/ {path}.html`, `file_server`, `encode gzip zstd`, headers de caché largos para `/_next/static/*` y `handle_errors { rewrite * /404.html; file_server }`.
- `cloudflared.yaml.template`: `tunnel: ${CLOUDFLARE_TUNNEL_ID}`, `credentials-file: /run/secrets/cloudflare_credentials`, ingress `matdev.site` y `www.matdev.site` → `http://web:80`, y por último `http_status:404`.
- `scripts/deploy.sh` (`set -euo pipefail`): `npm run check`, después `rsync -az --delete out/ vps-produccion:/home/mateo/apps/matdev/site/`, después `rsync` de `deploy/compose.yaml` y `deploy/Caddyfile` a `/home/mateo/apps/matdev/`, y al final `ssh vps-produccion 'cd ~/apps/matdev && docker compose --profile tunnel up -d'`. `package.json`: `"deploy": "bash scripts/deploy.sh"`.
- `deploy/README.md`: los pasos de Mateo en Cloudflare (crear el túnel, copiar el JSON de credenciales a `secrets/cloudflare_credentials`, generar `cloudflared.yaml` desde la plantilla, crear los CNAME de `matdev.site` y `www` hacia el túnel) y cómo dar de baja el proyecto en Vercel.

- [ ] **Step 4: Probar localmente**

Run: `npm run build && docker compose -f deploy/compose.yaml -f deploy/compose.local.yaml up -d web && SERVE_URL=http://localhost:8080 npx vitest run tests/serve.test.ts && docker compose -f deploy/compose.yaml -f deploy/compose.local.yaml down`
Expected: PASS en los 4 casos. `docker compose -f deploy/compose.yaml --profile tunnel config` valida sin errores (con `CLOUDFLARE_TUNNEL_ID=dummy`).

- [ ] **Step 5: Commit**

```bash
git add deploy scripts tests/serve.test.ts package.json .gitignore && git commit -m "feat: add caddy and cloudflare tunnel stack for matdev.site"
```

No se ejecuta `npm run deploy` contra el VPS en esta task: necesita el túnel que crea Mateo (Task 7).

---

### Task 6: Revisión visual y limpieza del entorno local

**Files:**
- Modify: lo que la revisión encuentre en `src/components/**`
- Delete (fuera del repo): contenedor `portfolio-v2-db`, `.env.local`

- [ ] **Step 1: Revisar en el navegador**

Servir `out/` (`npx serve out -l 4173`) y revisar `/` y `/sobre-mi/` a 1440 px y a 375 px. En cada página y ancho, correr en la consola `document.documentElement.scrollWidth <= innerWidth` → debe dar `true`. Revisar el orden de las secciones, que el menú funcione en mobile, que la imagen del caso cargue y que no haya errores en la consola.

- [ ] **Step 2: Corregir lo que aparezca y volver a correr `npm run check`**

Expected: PASS.

- [ ] **Step 3: Limpiar el entorno de desarrollo que ya no se usa**

Run: `docker rm -f portfolio-v2-db && rm -f .env.local`
Expected: `docker ps -a --filter name=portfolio-v2-db` vacío.

- [ ] **Step 4: Commit (si hubo correcciones)**

```bash
git add -A && git commit -m "fix: polish responsive layout"
```

---

### Task 7: Publicación (cada paso necesita el OK explícito de Mateo)

- [ ] **Step 1: Pasos de Mateo en Cloudflare**, según `deploy/README.md`. Esperar su confirmación.
- [ ] **Step 2: Deploy**: `npm run deploy`. Después, `SERVE_URL=https://matdev.site npx vitest run tests/serve.test.ts` (el caso de `www` se prueba contra `https://www.matdev.site/sobre-mi/`). Expected: PASS.
- [ ] **Step 3: Archivar la v1**: `git tag v1-archive origin/main && git push origin v1-archive`.
- [ ] **Step 4: Reemplazar `main`** (con confirmación, porque reescribe GitHub): `git push --force-with-lease=main:origin/main origin feat/servicios-estatico:main`.
- [ ] **Step 5: Mateo da de baja el proyecto en Vercel.**
