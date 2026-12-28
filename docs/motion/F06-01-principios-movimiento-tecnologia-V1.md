# F06-01 — Principios de movimiento y elección tecnológica V1

Estado: propuesta para ratificación del PO. F05 cerrada por aprobación explícita. CC-01 sigue pendiente y fuera del MVP.

## Objetivo
Movimiento editorial y cinematográfico, subordinado a la claridad comercial, navegación libre y mejora progresiva. Hero y Calidad concentran el protagonismo; catálogo y detalle privilegian rapidez. No se rediseñan los mockups ni se modifica F02–F05.

## Decisiones candidatas
- MO01: CSS transitions/keyframes como primera opción; IntersectionObserver para entradas puntuales y Web Animations API solo cuando se requiera control dinámico. Scroll nativo, sin dependencia nueva inicial. GSAP/ScrollTrigger únicamente mediante prototipo medido y ADR adicional autorizado si una coreografía aprobada no se logra de modo razonable con medios nativos.
- MO02: tokens candidatos: instantáneo 0 ms, feedback 120–180 ms, controles 200–300 ms, revelado editorial 400–600 ms, Hero máximo aproximado 1000 ms incluyendo escalonamiento. Curva de salida cubic-bezier(0.22,1,0.36,1); estándar cubic-bezier(0.4,0,0.2,1). Desplazamientos editoriales 12–24 px desktop, 8–16 px móvil; escalonamiento 60–100 ms, limitado a grupos pequeños. Valores orientativos, sujetos a pruebas. Priorizar opacity/transform; no animar layout continuamente ni aplicar will-change global.
- MO03: contenido esencial y enlaces visibles desde HTML inicial, sin pantalla de carga ni bloqueo de CTA; no ocultar contenido esperando observadores o imágenes. Entradas decorativas una vez por visita/documento, sin repetir por cada scroll. Sin scroll hijacking, pinning obligatorio, parallax intenso, autoplay de galerías o video, ni transición de rutas que interfiera con historial/restauración. Scroll horizontal manual solo donde ya fue aprobado; no capturar scroll vertical.
- MO04: respetar prefers-reduced-motion desde inicio y cambios en sesión; eliminar revelados, desplazamientos, escalonamientos y smooth scroll decorativos, conservar estados finales y controles. Sin JS o API disponible, contenido estático íntegro. Hover solo con puntero adecuado, foco visible independiente. Cancelar animaciones obsoletas ante interacción rápida; limpiar observadores y evitar inicialización duplicada con BFCache. No animar imagen LCP desde opacidad cero ni retrasar su carga.

## Elección tecnológica
CSS: feedback y entradas simples. IntersectionObserver: detectar visibilidad, no animar por sí mismo. WAAPI: secuencias puntuales cancelables. CSS scroll-driven animations: mejora opcional no requerida, previa verificación de soporte. GSAP: alternativa diferida para secuencias complejas, no autorizada para instalar. No usar smooth-scroll externo ni router SPA. La decisión no excluye revisar una biblioteca si F06-02 demuestra necesidad.

## Criterios candidatos de aceptación
1. Landing, catálogo, ficha y enlaces útiles sin JS y sin animación.
2. Hero sin bloqueo, final decorativo cercano a 1 s, sin ocultar LCP ni CTA.
3. Movimiento reducido conserva toda información y permite navegación manual.
4. Scroll, teclado, touch y retorno contextual funcionan sin interferencias.
5. Sin desplazamiento de layout atribuible a animación; verificar en dispositivos reales.
6. Sin animaciones continuas innecesarias, duplicación de listeners o temporizadores activos fuera de uso.
7. Comparar rendimiento con movimiento activo y desactivado en F07/F10; presupuesto definitivo pendiente.

## Referencias consultadas
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/

## Siguiente bloque
F06-02: coreografía concreta Hero, Colecciones, Calidad, Fabricación, Mayoristas y Footer. F06-03: microinteracciones y catálogo/detalle. F06-04: revisión y cierre. No se ejecutó código, prototipo ni prueba de navegador; no se modificó repositorio ni instalaron dependencias. Valores y estrategia nativa pendientes de ratificación.
