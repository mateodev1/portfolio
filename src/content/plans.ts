import type { Plan } from "./types";

export const plans: Plan[] = [
  {
    id: "landing",
    name: "Landing",
    price: "desde USD 80",
    description: "Una página para presentar tu negocio y que te contacten.",
    cta: "Quiero una landing",
  },
  {
    id: "sistema",
    name: "Sistema o plataforma",
    price: "desde USD 200",
    maintenance:
      "+ USD 10/mes de mantenimiento: hosting y monitoreo para que esté siempre en línea.",
    description: "Panel de gestión, plataforma de cursos, reservas, lo que necesites.",
    cta: "Quiero este plan",
    recommended: true,
  },
  {
    id: "a-medida",
    name: "Proyecto a medida",
    price: "A charlar",
    description: "¿Tenés una idea innovadora? La pensamos juntos y armamos el plan.",
    cta: "Charlemos",
  },
];
