# F10-04 — Hitos, criterios de cierre y autorización V1
26/12/2026. Propuesta para ratificación. BL01–04, GIT01–04 y TEST01–04 aprobadas. No autoriza por sí sola ejecución.

## Hitos y puertas de salida
| Hito | Bloques | Evidencia mínima de salida |
|---|---|---|
| H00 | B00–B01 | Base Git reconciliada y aprobada, documentación integrada sin pérdida, referencias resueltas, descubrimiento y activación de skills comprobados cuando corresponda; evaluación funcional diferida al bloque pertinente. |
| H01 | B02–B04 | Layout y tokens, esquema y validación de catálogo, recursos responsive, fixtures aislados, build y ausencia de borradores en dist. |
| H02 | B05 | Seis secciones conforme a mockups, navegación, calidad manual y fabricación con video o alternativa real, revisión visual PO. |
| H03 | B06–B07 | Búsqueda, filtros, lotes 12+12, detalle, relacionados, retorno contextual, 404 real, histórico y no JS; pruebas con datos aislados. |
| H04 | B08–B09 | Contacto contextual, evento único y privacidad resuelta o decisión expresa sobre medición pendiente; motion accesible y sin regresión. |
| H05 | B10 | Trazabilidad individual de criterios aplicables, regresión integral, SEO, seguridad, privacidad, WCAG 2.2 AA y rendimiento de laboratorio; evidencias y excepciones autorizadas. |
| H06 | B11–B12 | Hosting, preview protegido, DNS/HTTPS, rollback, datos oficiales, aprobación exacta de artefacto, publicación y smoke posterior. |

Los hitos agrupan bloques sin modificar sus dependencias ni criterios. B11 requiere validaciones reales del proveedor; B10 no puede afirmar que estas ya pasaron. Preparación externa adelantada solo con autorización. Pruebas desde cada bloque, no al final. Hitos sin fecha comprometida; avance por hitos aprobados, no por líneas de código.

## Cierre de bloque e hito
Alcance autorizado, criterios aplicables identificados, diff revisado, pruebas ejecutadas con entorno/revisión y evidencia, regresión pertinente, incidencias y pendientes registrados, aprobación PO. FAIL/BLOCKED obligatorios impiden cierre del criterio; N/A requiere justificación. Pendientes de fases futuras se registran sin declarar PASS. No cerrar un hito si sus bloques no cumplen las puertas aplicables. Correcciones se revisan antes de avanzar. Autorizaciones Git, instalación, servicios externos y despliegue son independientes.

## Definition of Done de lanzamiento
Aplicar F07 Quality Gate acumulativo y F08 infraestructura: producto real y número oficial, marca y contenido autorizado, rutas y contacto operativos, no datos sintéticos o privados, build/check y pruebas aplicables, cumplimiento A/AA aplicable, SEO, privacidad y seguridad, rendimiento según presupuestos y medición reproducible, preview privado y recuperación verificada. Objetivo 10–15 productos iniciales; si no se cumple, decisión comercial expresa antes del lanzamiento. Video ausente admite alternativa real aprobada. Umami no activado exige resolución PO de RF05, no omisión silenciosa. Métricas de campo se siguen tras publicación cuando haya muestra; no inventar resultados. Excepciones solo a objetivos flexibles de rendimiento con aprobación y evidencia, no a requisitos obligatorios de seguridad, accesibilidad o funcionalidad. Identificar commit y artefacto exactos; cambios invalidan autorización. Smoke postpublicación, rollback autorizado ante incidente según F08. El cierre comercial exige producción verificada, no solo build exitoso.

## Inicio FASE 11
Primera intervención B00 solo lectura conforme F10-02 G01–G10. Inspeccionar raíz, HEAD/rama/estado, referencias locales y divergencias, diffs, scripts, lockfile, versiones, instrucciones existentes y riesgos; comparar F00 sin presumir vigencia. No fetch, checkout, stash, reset, clean, build, instalación, modificación ni exposición de secretos. Reportar limitaciones de referencias remotas locales y recomendar base con evidencia. Detenerse al entregar informe; autorización de B01 y cambio de rama separadas. El prompt operativo se preparará tras ratificación de F10; no se ejecuta aquí.

## Decisiones candidatas
- MILE01: siete hitos H00–H06, conservando B00–B12.
- MILE02: cierre por evidencia, criterios aplicables y aprobación PO.
- MILE03: Definition of Done de lanzamiento y seguimiento posterior, sin excepciones indebidas.
- MILE04: cierre documental F10 e inicio controlado de F11 exclusivamente B00 tras autorización.

## Limitaciones
Agrupación de hitos propuesta, no estimación de tiempo. Repo, infraestructura y skills operativas no comprobados. Dominio disponible según PO, compra no confirmada. Pendientes oficiales y servicios condicionados según F08/F10. CC-01 fuera MVP. No se ejecutó Codex ni se modificó Git.
