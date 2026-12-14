# Planes de precios en la home

Fecha: 2026-12-13
Estado: aprobado

## Intención

Que un cliente que entra al sitio entienda, sin tener que escribir, cuánto sale
aproximadamente lo que necesita y qué recibe. Tres planes por tamaño de
proyecto: uno de entrada, uno recomendado (el que se busca vender, con ingreso
recurrente) y uno abierto para ideas grandes.

## Objetivos

- Sección "Planes" en la home, entre "Servicios" y "Cómo trabajo".
- Tres planes con precio visible (salvo el tercero) y una acción clara cada uno.
- Contenido editable en un archivo propio, sin tocar componentes.

## No objetivos

- Página `/precios` separada.
- Pagos online, checkout o formulario: la acción sigue siendo el mail.
- Mantenimiento mensual para la landing (no se pidió; se puede sumar después).

## Anti-objetivos

- Usar la palabra "barato".
- Prometer disponibilidad garantizada (SLA, "99,9%") o devoluciones de dinero.

## Planes

| | Landing | Sistema o plataforma (Recomendado) | Proyecto a medida |
|---|---|---|---|
| Precio | desde USD 80 | desde USD 200 + USD 10/mes | A charlar |
| Descripción | Una página para presentar tu negocio y que te contacten. | Panel de gestión, plataforma de cursos, reservas, lo que necesites. | ¿Tenés una idea innovadora? La pensamos juntos y armamos el plan. |
| Extra | — | Mantenimiento: hosting y monitoreo para que esté siempre en línea. | — |
| Botón | Quiero una landing | Quiero este plan | Charlemos |

## Reglas

- El plan del medio va destacado visualmente con la etiqueta "Recomendado".
- Cada botón abre un mail con el nombre del plan en el asunto, usando
  `mailtoHref` (`src/lib/mailto.ts`) como el resto del sitio.
- Los precios se muestran como "desde" para no atar proyectos más grandes.

## Enfoques considerados

- **Sección en la home con contenido en archivo propio (elegido):** sigue el
  patrón existente (`src/content/services.ts` + `Services.tsx`); el cliente ve
  los planes sin buscarlos y los precios se cambian en un solo lugar.
- **Página `/precios` aparte:** descartado, agrega un clic y esconde la info.
- **Precios dentro de las tarjetas de servicios:** descartado, son cuatro
  servicios y tres planes; no encajan uno a uno.

## Cambios relacionados

- En `2026-12-12-portfolio-servicios-design.md`, quitar "precios publicados" de
  los no objetivos.

## Decisiones de Claude (aprobadas sin cambios)

- Textos de tarjetas y botones, y ubicación de la sección.

## Queda para quien implemente

- Estilo visual de las tarjetas, siguiendo las clases y colores ya usados en
  `Services.tsx` y `Process.tsx`.
- Ancla de navegación (`#planes`) y si se agrega al menú.
