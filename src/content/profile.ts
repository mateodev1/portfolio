import type { Profile } from "./types";

export const profile: Profile = {
  name: "Mateo Pedehontaa",
  headline:
    "Full Stack Developer | Arquitectura de software y DevOps | AI Developer | TypeScript · NestJS · Next.js · Docker",
  location: "Argentina",
  about: [
    "Soy desarrollador full stack, especializado en arquitectura de software y DevOps. Mi fuerte es llevar productos de un prototipo a producción: definir la arquitectura, montar servidores, bases de datos y entornos, automatizar los despliegues con CI/CD y dejar el monitoreo y los backups funcionando.",
    "Hoy lo hago en Declix, donde además coordino a dos desarrolladores y tomo las decisiones técnicas. Por fuera desarrollé Agro Previsión, una plataforma para el agro en la que hice todo el desarrollo y la infraestructura.",
    "También trabajo con IA aplicada: integro LLMs en productos reales y uso agentes de código como Claude Code y Codex en el día a día.",
  ],
  experience: [
    {
      company: "Declix",
      role: "Full Stack Developer",
      employment: "Jornada completa",
      start: "2024-12",
      end: null,
      location: "Ginebra, Suiza · En remoto",
      summary:
        "Llevé SerenGPT de un prototipo temprano a un producto en producción. Hoy coordino a dos desarrolladores y tomo las decisiones técnicas.",
      highlights: [
        "Diseñé la arquitectura del sistema: frontend, backend, crawler, panel de administración y servicio de análisis, en un monorepo, y cómo se comunican entre sí.",
        "Monté los entornos de desarrollo, pruebas y producción: servidores con Docker, bases de datos, gestión de secretos y despliegues automáticos con CI/CD.",
        "Monitoreo y alertas con Grafana, Prometheus y Loki, incluidas las alertas sobre los backups diarios.",
        "Diseñé y construí desde cero el sistema de recolección diaria de ofertas de empleo y el matching que recomienda a cada usuario según su perfil.",
        "Pipeline de LLMs que asigna a cada oferta una ocupación ISCO y sus competencias.",
        "Armé la estructura del servicio de análisis del mercado laboral y su integración con el backend.",
        "Recomendador de rutas de carrera que muestra, para cada ocupación posible, el tiempo, el costo de formación y las ofertas disponibles.",
        "Seguridad y privacidad de datos (autenticación, cifrado y auditoría) y control de calidad automatizado del código.",
      ],
    },
    {
      company: "Freelance",
      role: "Full Stack Developer",
      employment: "Profesional independiente",
      start: "2024-05",
      end: "2024-12",
      location: "Córdoba, Argentina · En remoto",
      summary:
        "Tienda online en producción para un supermercado, con Next.js en el frontend y NestJS en el backend.",
      highlights: [
        "Renderizado híbrido y optimización del rendimiento en el frontend.",
        "API REST y gestión de la base de datos en el backend.",
        "Diseño adaptable para comprar desde el teléfono.",
      ],
    },
  ],
  projects: [
    {
      name: "Agro Previsión",
      url: "https://agroprevision.com.ar",
      start: "2026-10",
      summary:
        "Plataforma web de clima y herramientas para productores y profesionales del agro en Argentina. Hice todo el desarrollo y la infraestructura, y un ingeniero agrónomo aportó el conocimiento agronómico.",
      highlights: [
        "Pronóstico por ubicación e indicadores agroclimáticos: riesgo de heladas, condiciones de pulverización (Delta T), precipitación acumulada y grados día.",
        "Calculadoras de lote: densidad de siembra, calibración de pulverizadora, dosis de fertilizante, rendimiento estimado y márgenes.",
        "Cuentas con establecimientos y lotes, con sus límites sobre mapas satelitales.",
        "Sección de mercado con precios de granos, hacienda y remates, integrados desde diez fuentes públicas.",
        "Arquitectura y despliegue: aplicación, base de datos y procesador en segundo plano en contenedores Docker separados, HTTPS automático, migraciones versionadas y backups diarios verificados.",
      ],
      stack: [
        "TanStack Start",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Drizzle ORM",
        "PostgreSQL",
        "Docker",
        "Caddy",
        "Auth0",
        "Playwright",
      ],
    },
  ],
  skills: [
    {
      label: "Arquitectura e infraestructura",
      items: ["Docker", "Linux", "Nginx", "CI/CD con Bitbucket Pipelines", "Grafana", "Prometheus", "Loki"],
    },
    {
      label: "Desarrollo",
      items: ["TypeScript", "Node.js", "NestJS", "Next.js", "React", "Prisma", "LangChain"],
    },
    {
      label: "Datos",
      items: ["MariaDB", "PostgreSQL", "Elasticsearch", "Redis"],
    },
    {
      label: "IA aplicada",
      items: ["Integración de LLMs", "LangChain", "Claude Code", "Codex"],
    },
  ],
};
