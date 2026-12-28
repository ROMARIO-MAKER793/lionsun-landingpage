---
name: catalog-consistency-validation
description: "Audita datos, identidad, estados, imágenes y salida estática del catálogo LIONSUN; usar ante cambios de productos, esquemas o generación de rutas."
---

# catalog-consistency-validation

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F03-05-modelo-logico-restricciones-V1.md`, `F05-07-arquitectura-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Localizar colección y archivos JSON por código; comprobar JSON legible, esquema de 12 campos, enumeraciones y coherencia código/clasificación; tallas infantiles derivadas 2–5, 6–9, 10–13.
2. Verificar unicidad de code/slug global incluso históricos y borradores con identidad asignada. Comparar revisión previa autorizada para detectar reutilización, eliminación o cambio de identidad; si no existe historial suficiente, BLOCKED.
3. Básico: 1–6 colores reales oficiales; tricolor blanco/plomo/negro; C6 seis básicos; diseño seis combinaciones distinguibles sin imponer paleta básica. Validar nombres, swatches y orden entero no negativo; desempate por código.
4. Published/retired completos y 1–3 imágenes declaradas existentes, principales reales, rutas confinadas incluso symlinks; borrador incompleto permitido si aislable, duplicados/JSON ilegible bloquean. Fidelidad requiere revisión humana.
5. Verificar catálogo/relacionados solo published, máximo 3 relacionados con prioridad público+tipo+tejido, luego público+tipo, luego público; excluir propio. Retired ficha histórica sin cotización específica, draft sin ruta. Comprobar dist limpio sin datos ni archivos privados; no basta ocultar CSS. Ejecutar scripts existentes autorizados; informar diagnósticos por producto.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. No modificar código ni datos; proponer correcciones separadas.
