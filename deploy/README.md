# Deploy de matdev.site

El sitio es estático (`next build` genera `out/`). En `vps-produccion` lo sirve
un Caddy dentro de Docker, y Cloudflare Tunnel lo publica en `matdev.site`,
igual que `agroclima`. No se abren puertos en el VPS.

```
/home/mateo/apps/matdev/
├── compose.yaml                    # copiado por el deploy
├── Caddyfile                       # copiado por el deploy
├── site/                           # contenido de out/, copiado por el deploy
├── cloudflared.yaml                # una vez, a mano (desde la plantilla)
└── secrets/cloudflare_credentials  # una vez, a mano
```

## Configuración inicial (una sola vez)

Requiere tu cuenta de Cloudflare.

1. Crear el túnel desde cualquier máquina con `cloudflared` logueado:

   ```bash
   cloudflared tunnel create matdev
   ```

   Anotá el ID del túnel. El comando deja un JSON de credenciales en
   `~/.cloudflared/<TUNNEL_ID>.json`.

2. Crear los registros DNS hacia el túnel:

   ```bash
   cloudflared tunnel route dns matdev matdev.site
   cloudflared tunnel route dns matdev www.matdev.site
   ```

3. En el VPS:

   ```bash
   mkdir -p ~/apps/matdev/secrets
   chmod 700 ~/apps/matdev/secrets
   ```

   Copiar el JSON de credenciales a `~/apps/matdev/secrets/cloudflare_credentials`,
   y `deploy/cloudflared.yaml.template` a `~/apps/matdev/cloudflared.yaml`,
   reemplazando `<TUNNEL_ID>`. El contenedor de `cloudflared` corre como usuario sin privilegios (uid 65532), así que el JSON tiene que ser legible (como en `agroclima`; la carpeta `secrets/` en `700` lo protege):

   ```bash
   chmod 644 ~/apps/matdev/secrets/cloudflare_credentials
   ```

## Publicar

```bash
npm run deploy
```

Corre los tests y el build, sube `out/` con `rsync` y levanta el stack con
`docker compose --profile tunnel up -d`. Si falta la configuración inicial,
se detiene sin tocar nada.

## Probar localmente

```bash
npm run build
docker compose -f deploy/compose.yaml -f deploy/compose.local.yaml up -d web
SERVE_URL=http://localhost:8080 npx vitest run tests/serve.test.ts
docker compose -f deploy/compose.yaml -f deploy/compose.local.yaml down
```

## Después de publicar

Dar de baja el proyecto `portfolio` en Vercel
(`portfolio-seven-jade-24.vercel.app`) cuando `https://matdev.site` responda.
