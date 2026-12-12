import type { CaseStudy } from "./types";

export const cases: CaseStudy[] = [
  {
    id: "agro-prevision",
    name: "Agro Previsión",
    problem:
      "Productores y profesionales del agro necesitan saber cuándo pulverizar, si hay riesgo de helada y cuánto valen los granos, con la información dispersa en muchos sitios.",
    solution:
      "Una plataforma con pronóstico por ubicación, indicadores agroclimáticos, calculadoras para cada lote y precios de granos, hacienda y remates integrados desde diez fuentes públicas.",
    outcome:
      "En producción en agroprevision.com.ar, con cuentas para administrar establecimientos y lotes sobre mapas satelitales.",
    url: "https://agroprevision.com.ar",
    image: "/cases/agro-prevision.png",
  },
  {
    id: "tienda-supermercado",
    name: "Tienda online de supermercado",
    problem: "Un supermercado de Córdoba quería vender por internet.",
    solution:
      "Una tienda online propia, rápida y pensada para comprar desde el teléfono, con la gestión de productos detrás.",
    outcome: "Funcionando en producción.",
  },
  {
    id: "serengpt",
    name: "SerenGPT",
    problem:
      "Una empresa suiza necesitaba llevar una plataforma de empleo con IA de un prototipo temprano a un producto real.",
    solution:
      "Diseño completo del sistema: recolección diaria de ofertas de empleo, recomendaciones personalizadas según el perfil de cada usuario y un recomendador de carreras.",
    outcome:
      "En producción, con copias de seguridad diarias y monitoreo. Hoy coordino a los dos desarrolladores que trabajan en el producto.",
  },
];
