# F06-03 — Microinteracciones, catálogo y detalle V1

Estado: propuesta para ratificación. MO01–MO04 y MC01–MC04 aprobadas expresamente por el PO. F05 cerrada. CC-01 pendiente, fuera del MVP. No modifica contratos F02–F05.

## Principio
La landing tiene carácter cinematográfico; catálogo y detalle privilegian respuesta inmediata. CSS y JS nativo, sin nuevas dependencias. Las duraciones son máximos orientativos para efectos decorativos, nunca tiempos de espera funcional.

## MI01 — Controles y navegación global
| Elemento | Movimiento candidato | Duración |
|---|---|---|
| Botones y enlaces | Color, borde, fondo; sin desplazamiento de layout | 150 ms |
| Navbar | Cambio de superficie transparente a sólida | 250 ms |
| Menú móvil | Apertura/cierre overlay, sin empujar contenido | 250 ms |
| WhatsApp flotante | Cambio de visibilidad según contexto, sin pulso continuo | 150 ms |
| Footer | Acordeón móvil, Contacto abierto inicialmente | 250 ms |
Foco visible inmediato, no animar su aparición. Hover solo si dispositivo admite hover y puntero fino; feedback táctil discreto. Navegación y WhatsApp no esperan animaciones. Ocultar/desactivar flotante al abrir superposición según F05-05; CTA integrado del menú disponible. Mantener cierre por Escape, fuera del panel cuando corresponda y restauración de foco.

## MI02 — Catálogo
- Tarjeta: zoom interno de imagen hasta 1.02 en hover, 250 ms; marco y foco estables. Sin hover persistente en touch ni animación de toda la tarjeta.
- Búsqueda/filtros: actualización inmediata al aplicar criterio (debounce candidato ya aprobado para escritura); no animar reordenamientos ni ocultar resultados mientras se procesa. Mantener criterios y mensajes sin resultados.
- Panel móvil: transición de entrada/salida hasta 250 ms; borrador separado, aplicar explícito y cancelar descarta. Fondo no interactivo; sin mover posición original.
- Cargar más: añadir hasta 12 resultados sin animar tarjetas anteriores ni desplazar viewport. Sin escalonamiento masivo; anuncio accesible del nuevo total y gestión de foco según F02.
- Retorno contextual: restaurar filtros, límite y posición antes de efectos decorativos; sin animación de entrada que interfiera. No usar transiciones de página obligatorias, ni cambiar historial aprobado.

## MI03 — Detalle
- Foto principal visible inmediatamente; una foto sin flechas ni paginación. Dos o tres: navegación manual acotada, transición de opacidad hasta 250 ms, marco estable. Swipe móvil respeta desplazamiento vertical. No autoplay.
- Visor: apertura/cierre hasta 200 ms; imagen proporcional, fondo inerte, foco dentro, Escape y retorno al disparador. Sin zoom animado obligatorio, sin inventar imágenes.
- Relacionados: hasta tres publicados según RF04; desplazamiento horizontal manual móvil, flechas solo si overflow; sin bucle ni reproducción automática.
- Colores y tallas informativos, sin estado de selección, sin hover que simule compra. CTA contextual real, inmediato.

## MI04 — Robustez y accesibilidad
Estado base visible, sin JS siguen accesibles contenidos y enlaces; motion reducido elimina desplazamientos, escala, fade decorativo y smooth scroll; estados funcionales se aplican inmediatamente. Cancelar efectos previos ante acciones rápidas y respetar el último estado válido. Evitar listeners duplicados en BFCache; no bloquear scroll vertical ni alterar geometría. Priorizar transform/opacity, no will-change global. Para acordeón/panel, si animar dimensiones causa problemas, aplicar cambio inmediato. Probar teclado, touch, puntero, zoom, movimiento reducido desde inicio y cambiado durante sesión. Sin métricas inventadas.

## Criterios candidatos de aceptación
1. Botones, enlaces, foco y contacto disponibles sin esperar animación.
2. Menú, filtros y visor no interfieren entre sí; cierre y foco correctos.
3. Búsqueda/filtros no animan masivamente ni pierden criterios; cero resultados comprensible.
4. Cargar más conserva tarjetas previas y posición; retorno contextual funciona incluso con relacionados.
5. Galería de 1–3 fotos, controles solo cuando corresponden, acciones rápidas y swipe sin bloqueo vertical.
6. Sin JS y con movimiento reducido se mantiene contenido y contacto; BFCache no duplica efectos.
7. Sin saltos de layout por efectos; medir en F07/F10 con dispositivos representativos.

## Pendientes y alcance
Tiempos, escala y tratamiento de transiciones son propuestas del asistente pendientes de aprobación. No se han ejecutado pruebas ni revisado el código local. No se instalan GSAP/Lenis ni se modifica repositorio. F06-04 consolidará Motion System y criterios de calidad; presupuestos de rendimiento en F07. Falta mockup independiente de detalle móvil y recursos definitivos.
