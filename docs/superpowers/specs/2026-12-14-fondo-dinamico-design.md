# Fondo dinámico y movimiento en la página

Fecha: 2026-12-14

## Intención

El sitio hoy es estático: el fondo de la portada y de la sección de contacto
son dos imágenes fijas (`public/bg/Intro.png`, `public/bg/Contacts.png`) y no
hay ninguna animación. Se busca que la página se sienta viva cuando entra un
posible cliente, sin perder legibilidad ni sobriedad.

## Objetivos

- Reemplazar las dos imágenes de fondo por rayitas redondeadas de colores
  (las "líneas de código" actuales) que recorren la pantalla en horizontal.
- Dar movimiento al resto de la página: entrada escalonada de la portada,
  aparición suave de cada sección al hacer scroll, respuesta al mouse en
  tarjetas y botones.

## Fuera de alcance

- Cambios de contenido, textos, colores o estructura de las secciones.
- Borrar las imágenes actuales (quedan sin uso hasta que se pida borrarlas).
- La página "Sobre mí" más allá de lo que herede de estilos compartidos.

## Lo que haría fallar el cambio

- Que el título o los botones se lean peor que hoy.
- Movimiento que distraiga o marea: debe ser lento y de bajo contraste.
- Saltos visibles en el ciclo de la animación.
- Contenido invisible si JavaScript no carga.

## Restricciones

- Sin librerías nuevas. CSS para las animaciones; JavaScript mínimo solo para
  detectar la entrada de las secciones en pantalla.
- Animar solo `transform` y `opacity`.
- Respetar `prefers-reduced-motion`: fondo quieto, sin entradas ni reveals.
- El fondo es decorativo: `aria-hidden`, sin capturar clics.

## Enfoques considerados

1. **CSS con filas en marquesina (elegido).** Cada fila es una tira de
   rayitas duplicada que se traslada -50% en bucle. Sin costo de JavaScript,
   se renderiza en el servidor, ciclo sin saltos por construcción.
2. **Canvas con requestAnimationFrame.** Más control (partículas, reacción al
   mouse) pero suma JavaScript, manejo de resize y DPR, y no aporta nada que
   el pedido necesite.
3. **SVG animado como imagen.** Simple de enchufar, pero no escala bien a
   anchos distintos y es difícil de pausar con reduced-motion.

## Diseño

- `CodeLinesBackground`: componente de servidor, capa absoluta detrás del
  contenido de una sección. Filas generadas de forma determinista (misma
  salida en servidor y cliente) a partir de una semilla; cada fila tiene su
  velocidad, dirección y opacidad. Máscara horizontal que atenúa el centro.
  Variantes por sección mediante la semilla y la cantidad de filas.
- `Hero` y `ContactCta`: quitan la imagen de fondo, pasan a `relative
  overflow-hidden` y montan el fondo; el contenido queda por encima.
- Portada: subtítulo, título, texto y botones entran escalonados al cargar
  (CSS puro).
- `Reveal`: componente de cliente con IntersectionObserver que marca la
  sección como visible una sola vez. El estado oculto solo aplica cuando hay
  JavaScript, para no esconder contenido si falla.
- Tarjetas y botones: transición corta de elevación y borde al pasar el mouse.

## A criterio de quien implemente

Cantidad exacta de filas, duraciones, largos de las rayitas y distancias de
los reveals, siempre dentro de "lento y de bajo contraste".
