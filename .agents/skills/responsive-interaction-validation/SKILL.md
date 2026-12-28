---
name: responsive-interaction-validation
description: "Valida responsive, navegación, filtros, foco, retorno contextual y movimiento reducido de LIONSUN; usar al revisar cambios de interfaz, no para modificar diseño."
---

# responsive-interaction-validation

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F04-07-design-system-maestro-V1.md`, `F05-07-arquitectura-maestra-V1.md`, `F06-04-motion-system-maestro-V1.md`, `F07-04-calidad-tecnica-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Identificar rutas y componentes afectados; comprobar HTML inicial y navegación real.
2. Revisar anchos 320, 390, 768, 1024, 1280 y 1440 CSS px, límites relevantes, orientación, zoom 200% y reflujo. Detectar recortes, scroll global y foco oculto; respetar 44 px en controles principales.
3. Probar menú no modal, Escape, cierre exterior y foco; filtros móviles borrador/aplicar/cancelar, escritorio inmediato, cambios de breakpoint; visor/modal según SK002. Comprobar teclado y touch sin depender del hover.
4. Buscar sobre todos los publicados antes del límite 12+12; limpiar búsqueda/filtros por separado, cero resultados y reinicio de límite. Verificar regreso desde ficha y relacionados, navbar limpio, atrás/adelante, BFCache, almacenamiento bloqueado y parámetros inválidos.
5. Comprobar reduced motion y ausencia de JS, CTA disponible sin esperar efectos. Si no hay navegador/dispositivo, marcar comprobación práctica BLOCKED. No rediseñar.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. No modificar código ni datos; proponer correcciones separadas.
