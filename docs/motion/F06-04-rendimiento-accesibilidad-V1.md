# F06-04 — Rendimiento y accesibilidad
Estado: propuesta de cierre. MO01–04, MC01–04, MI01–04 ratificadas por el PO. CC-01 pendiente y fuera del MVP.

## Decisiones candidatas
- MQ01: movimiento decorativo no bloqueante; priorizar transform/opacity; sin animaciones infinitas, scroll hijacking, will-change global ni bucles activos innecesarios. Acordeones pueden cambiar dimensiones por acción explícita, sin saltos inesperados. Si un efecto perjudica rendimiento, simplificarlo o desactivarlo antes de introducir dependencias.
- MQ02: respetar prefers-reduced-motion al inicio y al cambiar durante la sesión; cancelar efectos activos y aplicar estado final válido, sin desplazamientos, escalas, stagger ni smooth scroll decorativos. Mantener controles, foco, texto, escenas y navegación manual. Sin JS/API, contenido esencial estático disponible; todas las escenas y fotos accesibles.
- MQ03: validar en navegador real y dispositivo móvil representativo; comparar misma revisión con/sin movimiento bajo condiciones equivalentes. Registrar trazas de Performance, tareas largas, desplazamientos inesperados, LCP/CLS/INP cuando proceda; distinguir medición de laboratorio y campo. Presupuestos numéricos definitivos en F07. No exigir 60 FPS universales ni inventar resultados.
- MQ04: cerrar contrato documental; mantener herramientas nativas, sin GSAP/Lenis salvo evidencia, prototipo y ADR autorizado. Pruebas obligatorias antes de producción; si un efecto no cumple, degradación estática antes que bloqueo comercial.

## Matriz mínima candidata
| ID | Escenario | Resultado esperado |
|---|---|---|
| MQ-T01 | Hero, carga fría, móvil/desktop | Imagen y CTA disponibles sin esperar; secuencia decorativa <= 1 s |
| MQ-T02 | Scroll rápido y regreso a sección | Sin bloqueo vertical ni repetición innecesaria |
| MQ-T03 | Calidad/galería, acciones rápidas | Última selección válida, controles disponibles, marco estable |
| MQ-T04 | Menú, filtros, visor, teclado | Escape, foco visible y restaurado, fondo inerte según contrato |
| MQ-T05 | Movimiento reducido inicial y cambio en sesión | Estado final inmediato, sin pérdida de contenido |
| MQ-T06 | JS desactivado o fallo de API | Contenido, enlaces, fotos y escenas accesibles estáticamente |
| MQ-T07 | Retorno catálogo y BFCache | Criterios, límite y posición restaurados; sin duplicar listeners |
| MQ-T08 | Video y capítulos | Sin autoplay; mantener play/pausa; fallback real |
| MQ-T09 | Comparativa movimiento activo/desactivado | Evidencia de trazas; sin degradación material sin resolver según presupuesto F07 |
| MQ-T10 | 320/390/430/768/1024/1280/1440/1920 px y orientación | Sin recortes, foco oculto o scroll horizontal no previsto |

Registrar revisión Git, navegador, dispositivo, viewport, condiciones, escenario, evidencia, resultado y defecto asociado. No son pruebas ejecutadas. Usar la matriz responsive F04, validación comercial F02 y pruebas F10. No crear skill nueva: extender responsive-interaction-validation y accessible-content-gallery.

## Bloqueantes
CTA o contenido inaccesible, pérdida de contexto, foco atrapado sin salida, incumplimiento de movimiento reducido, autoplay no autorizado, scroll secuestrado, saltos inesperados atribuibles a efectos, degradación material sin resolver conforme F07. No confundir expansión intencional de acordeón con salto inesperado. Corrección o eliminación del efecto y nueva revisión.
