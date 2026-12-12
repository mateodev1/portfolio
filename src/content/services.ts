import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "sistemas",
    title: "Sistemas a medida",
    description:
      "Reemplazá las planillas y los procesos a mano por un sistema hecho para cómo trabaja tu negocio: stock, pedidos, turnos, clientes.",
    icon: "system",
  },
  {
    id: "tiendas",
    title: "Tiendas online",
    description:
      "Vendé por internet con una tienda propia, pensada para que tus clientes compren cómodos desde el celular.",
    icon: "store",
  },
  {
    id: "mvp",
    title: "Productos nuevos",
    description:
      "¿Tenés una idea? La convertimos en un producto real para probarla con usuarios antes de invertir de más.",
    icon: "rocket",
  },
  {
    id: "ia",
    title: "IA para tu negocio",
    description:
      "Automatizá tareas repetitivas con inteligencia artificial: clasificar, responder, resumir y ordenar información.",
    icon: "ai",
  },
];
