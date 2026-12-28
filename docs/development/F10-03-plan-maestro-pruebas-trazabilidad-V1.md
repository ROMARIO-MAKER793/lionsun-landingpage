# F10-03 — Plan maestro de pruebas y trazabilidad V1
26/12/2026. Propuesta para ratificación. BL01–04 y GIT01–04 aprobadas. No autoriza instalaciones, Git, Codex ni despliegues.

## Base y precedencia
F02-trazabilidad-criterios.md contiene 151 IDs únicos (RF01:12, RF02:15, RF03:20, RF04:23, RF05:23, RF06:30, RF07:28), con formatos originales distintos. Preservarlos. Aplicar F02-AUD-resoluciones-ratificadas.md P1–P6 y especificación maestra antes de expectativas originales superadas; F03–F09 complementan. F06 MQ-T01–10, F07 SEO/SEC/ACC/PERF (41 grupos), F08 H/INF/DEP (26 grupos), F09 EV01–10 son inventarios candidatos, no tests ejecutados ni sumables como casos únicos. No afirmar cobertura individual hasta asociar cada ID a evidencia o N/A justificado.

## Matriz de familias (no cobertura individual)
| Bloque | Fuentes | Modalidad / skill |
|---|---|---|
| B00 | F00,F05,F10 G01–10 | inspección solo lectura |
| B01 | F09 EV07–10,F10 | estructura, descubrimiento y activación |
| B02 | RF01,F04,ACC | browser/manual SK001 |
| B03 | RF07,F03,F05,P4/P5 | unitarias/integración SK003,SK006 |
| B04 | RF06,RF07,F04,F05,P3/P4 | integración, inspección dist, visual SK002,SK003 |
| B05 | RF02,F04,F06,P3/P6 | E2E/manual SK001,SK002 |
| B06 | RF03,P2/P5 | unitarias/E2E SK001,SK003 |
| B07 | RF04,RF06,P1/P2/P3/P5 | integración/E2E SK001,SK002,SK003 |
| B08 | RF05,P6,F07 SEC,F08 INF | unitarias/E2E/red SK004 |
| B09 | F04,F06 MQ,ACC/PERF | visual, teclado, trazas SK001,SK002 |
| B10 | RF01–07,F03–07 | regresión y gate SK001–005 |
| B11 | F08 H/INF/DEP | HTTP, acceso, rollback SK004,SK005 |
| B12 | todos aplicables | gate exacto, smoke y autorización |

## Familias prioritarias de escenarios
- T01 datos: código válido/incoherente/duplicado, slug duplicado, estado draft incompleto, identidad histórica, orden empatado, foto principal ausente o corrupta, tallas derivadas; fixture aislado, no artefacto comercial.
- T02 navegación: destinos y anclas, navbar fijo, menú no modal, Escape/foco, resize, sin JS; filtros/visor modales con fondo inerte.
- T03 landing: seis secciones, colecciones con/sin overflow, cuatro escenas acotadas, video manual y capítulos preservan play/pause, alternativa estática, footer mobile.
- T04 catálogo: 0/1/12/13/15/24/25 productos, búsqueda parcial AND sin tildes/case, filtros AND, limpiar búsqueda/filtros por separado, móvil aplicar/cancelar, lotes 12, búsqueda sobre conjunto completo; sin JS todos publicados accesibles.
- T05 detalle: 1–3 fotos reales, controles solo necesarios, fallback no ampliable, colores informativos, relacionados 0–3 con prioridades, tallas niños, regreso con filtros/cantidad/scroll incluso cadena relacionada; entrada directa, BFCache y storage indisponible.
- T06 contacto: URL real y número oficial central, codificación y contexto correcto, histórico general, evento único, sin términos de búsqueda ni datos privados, fallo de analítica no bloquea enlace; interceptar navegación en pruebas, no enviar mensajes reales.
- T07 robustez: 404 HTTP real, draft ausente en rutas y dist, retired 200 noindex, parámetros inválidos parciales, imágenes/video fallidos, no JS, catálogo vacío, XSS sintético.
- T08 mantenimiento: alta/modificación/retiro/reactivación, no reutilizar identidad, eliminación solo draft nunca publicado, aprobación exacta y sin publicación automática.
- T09 accesibilidad/visual: contrastes reales, teclado, foco no oculto, lectores pantalla, zoom 200%, reflujo 320 CSS px, áreas 44px principales, movimiento reducido, subtítulos/audiodescripción según aplique, referencias visuales aprobadas; PO revisa fidelidad.
- T10 calidad: SEO/robots/sitemap/canonical/JSON-LD, HTTPS/headers/CSP, dependencias y privacidad, recursos privados ausentes, presupuestos y cinco mediciones frías por perfil/ruta según F07; TBT no sustituye INP; datos de campo después.
- T11 infraestructura: preview privado, redirecciones, DNS/HTTPS, R2 Range y capítulos si habilitado, Umami propiedades y red si habilitado, cuotas y permisos, promoción exacta y rollback en entorno autorizado; smoke posterior.
- T12 skills: descubrimiento, activación explícita/automática, casos negativos y alcance EV01–10, evidencia y ausencia de cambios no autorizados. Diferir casos funcionales hasta hito correspondiente.

## Herramientas y entorno
Reutilizar check, build, TypeScript y scripts existentes tras B00. Vitest y Playwright candidatos, no aprobados para instalación: evaluar compatibilidad, herramientas existentes, coste RAM y autorización. Lighthouse/axe externos, teclado, NVDA/VoiceOver/TalkBack según disponibilidad. Pruebas de navegador sobre build de producción; datos aislados. Matriz responsive 320,360,390,430,639/640,768,1023/1024,1280,1440,1920; seleccionar anchos relevantes por escenario, no producto cartesiano. Chrome desktop/Android, Safari iOS real cuando disponible; emulación/WebKit no equivalen a dispositivo real. Registrar faltantes como BLOCKED si obligatorios. No lanzar todas suites pesadas concurrentemente; medir memoria y ejecutar secuencialmente si necesario. Sin instalar navegadores ni paquetes sin autorización.

## Registro de evidencia y gate
Por caso: ID nuevo estable, IDs originales y resolución vigente, bloque, precondición/fixture, pasos/comando, esperado, observado, revisión y entorno, modalidad, evidencia, estado PASS/FAIL/BLOCKED/N/A justificado, responsable y seguimiento. Un caso puede cubrir varios criterios; cada criterio puede necesitar varios casos. No declarar PASS por lectura de código. Conservar resultados crudos y capturas sin secretos. Reejecutar casos afectados y smoke de rutas/contacto/build tras cambios; regresión completa en B10 y candidato B12. Preproducción todos controles obligatorios aplicables con evidencia; excepción únicamente objetivos flexibles de rendimiento con aprobación documentada. Campo sin muestra suficiente queda seguimiento, no PASS ficticio. Analítica no activada requiere resolución PO según RF05. Cambios tras aprobación invalidan autorización de revisión. Smoke postproducción y rollback si crítico según F08.

## Decisiones candidatas
TEST01: estrategia mixta basada en riesgo, cobertura de requisitos y no porcentaje arbitrario.
TEST02: matriz de familias, preservar IDs y precedencia; completar relación individual caso/criterio/evidencia en implementación antes del gate.
TEST03: herramientas condicionadas a B00 y aprobación, fixtures aislados, pruebas reproducibles y recursos controlados.
TEST04: evidencia, regresión incremental, gate acumulativo y estados honestos.

## Limitaciones
Se verificó el conteo de 151 IDs originales únicos en el índice local y se consultaron contratos F07, F08, F09 y backlog. No se ha deduplicado exhaustivamente a nivel de caso individual ni ejecutado pruebas; las familias son propuestas. No se inspeccionó repo, no se instalaron herramientas. CC-01 fuera MVP.
