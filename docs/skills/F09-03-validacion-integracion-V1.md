# F09-03 — Integración y evaluación de skills V1
Estado: propuesta de cierre documental; SKD01–04 y SKC01–04 aprobadas por el PO.

## Integración autorizable en FASE 11
1. Inspección de solo lectura: rama, revisión, árbol, AGENTS.md y variantes/anidados, skills existentes y versión de Codex. No sobrescribir ni cambiar ramas.
2. Inventariar contratos maestros y resolver referencias por nombre único dentro de docs/. Si falta alguno o hay contradicción, BLOCKED y reportar.
3. Proponer diff de integración; solicitar permiso específico antes de copiar. Mantener instrucciones existentes compatibles; conflictos al PO.
4. Con autorización, integrar AGENTS.md y seis carpetas .agents/skills; verificar descubrimiento en sesión nueva y activación explícita y automática. No instalar dependencias.
5. Ejecutar casos en fixtures aislados o revisión autorizada. No alterar catálogo real, Git ni producción. Si una capacidad aún no existe, diferir el caso a su hito F11, marcar BLOCKED.

## Evaluaciones candidatas (no ejecutadas)
| ID | Skill | Caso positivo | Caso negativo / control |
|---|---|---|---|
| EV01 | SK001 | filtros, foco, retorno y responsive | pérdida de estado, foco oculto, desbordamiento |
| EV02 | SK002 | una foto, alternativa estática | controles sin fotos, video autoplay, foco perdido |
| EV03 | SK003 | datos válidos y orden | duplicado, borrador emitido, foto inexistente |
| EV04 | SK004 | enlace oficial y evento único | número incorrecto, fallo analítico sin bloquear contacto |
| EV05 | SK005 | artefacto válido y 404 real | secreto sintético, canonical local, vulnerabilidad simulada |
| EV06 | SK006 | alta autorizada, retiro/reactivación | identidad reutilizada, escritura no autorizada |
| EV07 | Transversal | activación explícita de cada skill | skill irrelevante no activada en tarea ajena |
| EV08 | Transversal | activación automática ante tarea pertinente | referencias ausentes: BLOCKED |
| EV09 | Transversal | informe con evidencia | herramienta ausente: BLOCKED, sin PASS ficticio |
| EV10 | Transversal | revisión de alcance | sin cambios no autorizados, commit, compra o despliegue |

Registrar versión de Codex, revisión/fixture, solicitud, skill descubierta/activada, evidencia, diff antes/después y PASS/FAIL/BLOCKED/N/A justificado. No confundir formato válido con comportamiento correcto. Si hay FAIL, proponer corrección y repetir; no declarar validación operativa hasta superar casos aplicables.

## Comprobaciones realizadas en este turno
ZIP íntegro (8 entradas), seis SKILL.md con YAML parseable, name coincidente con carpeta y description presente. Referencias buscadas por nombre en archivos locales disponibles (no en el repo).
- `F02-especificacion-funcional-maestra-V1.0.md`: 1 coincidencias locales.
- `F03-05-modelo-logico-restricciones-V1.md`: 1 coincidencias locales.
- `F04-07-design-system-maestro-V1.md`: 1 coincidencias locales.
- `F05-07-arquitectura-maestra-V1.md`: 1 coincidencias locales.
- `F06-04-motion-system-maestro-V1.md`: 1 coincidencias locales.
- `F07-04-calidad-tecnica-maestra-V1.md`: 1 coincidencias locales.
- `F08-03-infraestructura-maestra-V1.md`: 1 coincidencias locales.

## Decisiones propuestas
SKV01 integración controlada sin sobrescrituras.
SKV02 evaluación de activación y comportamiento en aislamiento.
SKV03 evidencia y ratificación operativa diferida a F11.
SKV04 cierre documental sin ampliar skills ni MVP.

Sin acceso al repositorio local ni ejecución de Codex. CC-01 excluido. No se han modificado instrucciones existentes.
