---
name: lionsun-catalog-maintenance
description: "Incorpora, actualiza, retira o reactiva productos LIONSUN únicamente cuando el PO autoriza cambios de contenido; no publica ni modifica plantillas."
---

# lionsun-catalog-maintenance

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F03-05-modelo-logico-restricciones-V1.md`, `F04-07-design-system-maestro-V1.md`, `F05-07-arquitectura-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Confirmar operación y producto autorizados, datos/fotos reales y estado Git. Si faltan datos, preparar borrador solo si está autorizado; no inventar información o imágenes.
2. Buscar código y slug en registros actuales e históricos. Mantener identidad estable; nuevo código único conforme F03. No eliminar registro previamente publicado; retiro conserva ficha histórica; reactivación conserva identidad. Eliminar borrador nunca publicado solo con autorización explícita.
3. Modificar solo carpeta por código y datos/fotos autorizados, respetar esquema de 12 campos, orden comercial y 1–3 imágenes relativas. No añadir precios, stock ni campos nuevos. No cambiar plantillas para añadir producto. No incorporar privados a repo público.
4. Mantener borrador hasta revisión comercial; cambiar a published solo si autorizado para ese cambio de estado (no equivale a desplegar). No sobrescribir fotos/versiones necesarias para recuperación sin autorización.
5. Invocar SK003 para validación y SK001/SK002/SK004 según impacto; SK005 para gate de revisión completa. Presentar diff, estado, resultados, pendientes y preview local si disponible. Detener ante conflicto; no commit, merge ni deploy.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. Limitar escritura a contenido autorizado; no publicar.
