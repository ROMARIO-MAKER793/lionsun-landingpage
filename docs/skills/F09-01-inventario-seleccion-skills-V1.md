# F09-01 — Inventario y selección de skills V1
Estado: propuesta para ratificación. F08 cerrada por aprobación del PO.

## Inventario y responsabilidad
| ID | Skill | Alcance | Referencias |
|---|---|---|---|
| SK001 | responsive-interaction-validation | Responsive, teclado, foco, menú, filtros, retorno contextual, movimiento reducido | RF01, RF03, F04, F05-05, F06, F07-03 |
| SK002 | accessible-content-gallery | Galerías, escenas, visor, capítulos, multimedia, alternativas y accesibilidad | RF02, RF04, RF06, F04, F06, F07-03 |
| SK003 | catalog-consistency-validation | Esquema, identidad, estados, colores, orden, relaciones, rutas, exclusión de borradores | RF03, RF04, RF06, RF07, F03, F05-04, F05-06 |
| SK004 | commercial-contact-validation | Número oficial, enlaces contextuales, mensajes, analítica mínima y no bloqueante | RF05, F05-05, F07-02, F08-02 |
| SK005 | web-resilience-validation | Fallos, mejora progresiva, seguridad, SEO, rendimiento, comprobación del artefacto y gate técnico | RF06, F05, F06, F07, F08 |
| SK006 | lionsun-catalog-maintenance | Incorporación, modificación, retiro y reactivación autorizados; delegar comprobaciones a SK003 | RF07, F03, F04-06, F05-04, F05-06 |
| SK007 | requirements-consistency-audit | No crear independientemente por ahora; revisión transversal en AGENTS.md y plan de pruebas | F02 auditoría |

## Límites y organización
AGENTS.md: reglas transversales, fuentes aprobadas, comandos realmente disponibles, límites de autorización y evidencias. Skills locales bajo .agents/skills/<nombre>/SKILL.md, con frontmatter name y description. Referencias a documentación maestra sin duplicarla. Scripts solo si una necesidad repetitiva demostrada no se resuelve con herramientas existentes. No instalar plugins, dependencias ni crear automatizaciones. No autorizar commits, merges, cambios de alcance, compras o despliegues. SK005 integra resultados de otras skills sin repetir toda su lógica. SK006 es operativa y solo escribe contenido autorizado; las demás son de validación y no corrigen sin autorización. No usar skills como sustituto de pruebas.

## Validación futura
F09-02: redactar seis skills y propuesta AGENTS.md; F09-03: comprobar estructura, referencias reales, activación explícita, casos positivos y negativos, límites de escritura y resultados con evidencia; si no hay acceso a Codex, marcar prueba práctica BLOCKED y trasladar a F10/F11 sin declarar validación. F10: matriz de pruebas y comandos concretos. Cada resultado PASS/FAIL/BLOCKED/N/A justificado con revisión, comando, entorno y evidencia. No inventar resultados.

## Decisiones candidatas
SKD01: conservar seis skills y diferir SK007.
SKD02: separar reglas generales, documentación, procedimientos y pruebas.
SKD03: skills locales, pequeñas, con responsabilidades no duplicadas y sin dependencias adicionales.
SKD04: validar antes de integrar; autorización específica para acciones de escritura y producción.

## Referencias
- https://developers.openai.com/blog/skills-agents-sdk
- https://developers.openai.com/blog/eval-skills
- https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex

Limitaciones: inventario contrastado con acta F02 y referencias F06/F07; no inspección del repositorio local, ni ejecución de Codex. No se crean skills en este bloque. CC-01 fuera del MVP.
