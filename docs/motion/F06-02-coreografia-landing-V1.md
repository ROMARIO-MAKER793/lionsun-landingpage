# F06-02 — Coreografía de la landing V1

Estado: propuesta para ratificación. MO01–MO04 aprobadas. F05 cerrada. CC-01 pendiente y fuera del MVP.

## Alcance y precedencia
Conservar Design Master V1, Design System V1.0, RF-01–07 y arquitectura aprobada. Orden Hero → Colecciones → Calidad → Fabricación → Mayoristas → Footer. No rediseñar, añadir funcionalidades ni modificar el repositorio. Los tiempos son candidatos, no mediciones.

## Coreografía
| Sección | Secuencia | Tiempo candidato | Adaptación móvil |
|---|---|---|---|
| Hero A.3 | Imagen y navbar inmediatos; etiqueta inicio 0 ms/duración 500; titular 100/800; descripción 200/500; CTA 280/500 | Total 900 ms | Distancia titular hasta 12 px frente a 24 desktop; CTA siempre visible y operativo |
| Colecciones V2 | Entrada de tres tarjetas, 500 ms cada una, retardos 0/80/160 | Total 660 ms | Animar conjunto visible, no tarjetas fuera de pantalla; scroll horizontal manual |
| Calidad V1 | Cuatro escenas aprobadas, transición manual de opacidad, titular e indicadores | Hasta 500 ms por cambio | Swipe manual sin capturar scroll vertical; controles alternativos accesibles |
| Fabricación V1.1 | Título, portada y miniaturas con entrada editorial conjunta; capítulos 150 ms | Hasta 500 ms por entrada | Reproducción manual, misma fuente y estado al cambiar capítulo |
| Mayoristas V1 | Entrada editorial de contenido, CTA inmediato | 500 ms | Menor desplazamiento, mismo contenido |
| Footer | Sin reveal; acordeón móvil y feedback de controles | 250 ms acordeón; 150 ms feedback | Contacto abierto al inicio, un grupo a la vez, posible cerrar todos |

## Reglas de ejecución
- CSS transitions/keyframes y IntersectionObserver para entradas únicas de secciones. WAAPI solo si se necesita cancelar/coordinar transiciones. No GSAP ni Lenis inicialmente; reevaluación solo mediante evidencia y ADR autorizado.
- Hero una vez por carga normal; no repetir en scroll o BFCache. Fotografía LCP no animada desde opacidad cero. Titulares y CTA legibles y utilizables desde inicio; usar movimiento decorativo sin retraso funcional.
- Hover solo con puntero fino y capacidad hover; escala interna máxima candidata 1.03 en Colecciones, sin alterar layout ni recortar foco. Flechas solo si hay desbordamiento; sin autoplay.
- Calidad: navegación manual acotada 1–4, sin bucle, autoplay, pinning obligatorio ni secuestro vertical; mantener espacio de escena, controles disponibles, cancelar transición obsoleta ante nueva acción. Los nombres anatómicos ilustrativos no reemplazan el contenido aprobado. Sin JS, las cuatro escenas y su información son accesibles estáticamente.
- Fabricación: capítulos del mismo video, salto a tiempo válido, conservar play/pausa, no autoplay, alternativa de fotografías reales cuando falte video o falle. No iniciar descarga de video pesado por animar portada.
- Mayoristas: sin pulsación infinita, CTA real y disponible desde HTML. No CC-01.
- Footer: enlaces reales, acordeones accesibles, volver arriba sin smooth scroll si movimiento reducido.
- Estado base visible; si JS/API falla no se oculta contenido. prefers-reduced-motion desactiva entradas, escalonamientos, desplazamientos, escalas y smooth scroll decorativos, incluso si cambia durante la sesión. No interferir con foco, anclas, filtros, historial o restauración de contexto. Sin animaciones de salida obligatorias al navegar.

## Criterios candidatos de aceptación
1. Hero termina secuencia cerca de 1 s, imagen y CTA no dependen de animación; sin recortes a 1024/1280.
2. Colecciones manuales con controles según overflow, links inmediatos y foco visible.
3. Calidad permite acceder a cuatro escenas, navegación acotada, rápida y cancelable, sin bloqueo vertical.
4. Fabricación no reproduce sola, conserva play/pausa entre capítulos y dispone de alternativa estática.
5. Mayoristas y Footer mantienen acciones inmediatas y no presentan movimiento decorativo continuo.
6. Sin JS y con movimiento reducido el contenido esencial permanece íntegro; BFCache no repite entradas ni listeners.
7. Medir ausencia de saltos de layout atribuibles al movimiento y comparar rendimiento con/sin efectos en F07/F10.
8. Comprobar móvil real, teclado, touch, puntero fino y cambios de orientación; no introducir dependencia sin evidencia.

## Ratificación propuesta
MC01: Hero inmediato, coreografía tipográfica de hasta 1 s y Colecciones con entrada escalonada limitada.
MC02: Calidad manual de cuatro escenas, transición hasta 500 ms sin secuestro de scroll.
MC03: Fabricación, Mayoristas y Footer de movimiento moderado/funcional, CTA y video según RF aprobados.
MC04: ejecución nativa inicial, mejora progresiva, movimiento reducido y cancelación de efectos obsoletos.

## Pendientes
Recursos fotográficos y video definitivos; verificación de las escenas exactas contra Design Master al implementar; prueba visual y mediciones en navegador. Tiempos, distancias y efectos propuestos por el asistente. No se ejecutaron animaciones en el repositorio ni se instalaron dependencias. Siguiente: F06-03 microinteracciones, catálogo y detalle.
