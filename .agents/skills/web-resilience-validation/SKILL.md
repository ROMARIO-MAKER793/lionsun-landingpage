---
name: web-resilience-validation
description: "Audita robustez, SEO, seguridad, rendimiento y gate técnico de LIONSUN; usar para revisiones de compilación o publicación, sin desplegar."
---

# web-resilience-validation

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F05-07-arquitectura-maestra-V1.md`, `F06-04-motion-system-maestro-V1.md`, `F07-04-calidad-tecnica-maestra-V1.md`, `F08-03-infraestructura-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Identificar revisión exacta, herramientas y alcance. Ejecutar check/build autorizados, comprobar salida limpia y reutilizar evidencias SK001–SK004 sin duplicar pruebas.
2. Probar catálogo vacío/sin resultados, parámetros inválidos, imágenes fallidas, video ausente, JS desactivado, almacenamiento bloqueado, rutas históricas y HTTP 404 real. Mantener contacto.
3. Revisar metadatos/canonical, sitemap sin retirados ni borradores, retired 200 noindex rastreable, robots y JSON-LD veraz. Preview autenticado; no confiar en robots para privacidad.
4. Revisar secretos, fuga de borradores, XSS en entradas, enlaces, dependencias y cabeceras HTTPS/CSP en entorno autorizado. No activar servicios ni ejecutar pruebas intrusivas; inspección de hosting no disponible = BLOCKED.
5. Medir build de producción, cinco ejecuciones equivalentes caché fría, mediana móvil Lighthouse ≥90 rendimiento, objetivos 100 restantes; LCP ≤2.5 s, CLS ≤0.1, TBT ≤200 ms laboratorio, INP ≤200 ms campo p75 cuando exista. Presupuestos F07-04 (750 KiB inicial móvil, JS/CSS 50 KiB cada uno); comparar motion activo/inactivo. No confundir laboratorio con datos de campo.
6. Integrar gate por criterios, registrar excepciones aprobadas solo donde permitidas; no declarar listo si existe FAIL/BLOCKED obligatorio. Producción y rollback requieren autorización específica.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. No modificar código ni datos; proponer correcciones separadas.
