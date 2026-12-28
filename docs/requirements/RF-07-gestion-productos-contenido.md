# RF-07 — Gestión de productos y contenido

**Proyecto:** LionsunLandingV2 · **Versión:** 1.0 · **Fecha:** 2026-12-21

**Estado:** diez decisiones principales aprobadas por el PO. Precisiones y criterios candidatos pendientes de ratificación e implementación. No constituye cierre formal de FASE 02 ni autorización de desarrollo o despliegue.

## 1. Objetivo y alcance
Administrar la oferta comercial y el contenido institucional de forma trazable, mantenible y segura, sin modificar individualmente las fichas ni introducir un panel administrativo, CMS externo, backend propio o inventario en tiempo real en el MVP. Mantener la dirección artística aprobada y la separación entre contenido, presentación y lógica.

## 2. Registro de decisiones aprobadas
| ID | Decisión | Valor aprobado |
|---|---|---|
| D07-01 | Administración | repository: desde el repositorio, sin panel propio inicialmente |
| D07-02 | Fuente | central: fuente única reutilizada por todas las páginas |
| D07-03 | Incorporación | draft: crear borrador, validar y publicar |
| D07-04 | Fotografías | organized: por modelo, originales separados, recursos web optimizados |
| D07-05 | Identidad | stable: código y slug estables tras publicar; cambios excepcionales controlados |
| D07-06 | Reactivación | reactivate: republicar el mismo modelo después de validarlo |
| D07-07 | Eliminación | preserve: eliminar borradores nunca publicados, conservar históricos |
| D07-08 | Orden | numeric: prioridad numérica comercial y desempate estable |
| D07-09 | Contenido | separated: separar contenido comercial, configuración, presentación y lógica |
| D07-10 | Publicación | approval: validación, previsualización y aprobación explícita antes de producción |

## 3. Especificación funcional
### RF-07.01 — Estrategia de administración
Gestionar datos y recursos desde el repositorio por responsables autorizados. No desarrollar panel administrativo ni incorporar CMS en el MVP. Conservar historial de cambios y posibilidad de recuperación mediante control de versiones. Codex podrá asistir en tareas autorizadas, sin decidir características comerciales ni publicar autónomamente. La elección de formato, herramientas y arquitectura se realizará en fases posteriores. Una futura fuente externa deberá evaluarse por necesidad real, no por anticipación; no acoplar inicialmente el catálogo público con LionsunSystemV1.

### RF-07.02 — Fuente centralizada
Cada modelo comercial tiene un registro único. Catálogo, ficha, relacionados y mensajes contextuales consumen información coherente con ese registro; cualquier referencia de producto en la landing debe utilizarlo también. Una tarjeta y una ficha por modelo, agrupando colores informativos (RF-03/04). Evitar datos comerciales duplicados manualmente en componentes. Separar datos internos de los datos públicos; no distribuir registros de borradores en los recursos o datos enviados al visitante. Formato de datos, esquema e identificador interno son pendientes de FASE 03.

### RF-07.03 — Incorporación de nuevos modelos
El responsable aporta código, nombre, clasificación, características verificables y fotografías reales. Crear registro en borrador; preparar recursos; comprobar datos, coherencia comercial y previsualización; aprobar publicación. Un borrador puede estar incompleto sin afectar la compilación del catálogo público, pero no puede publicarse sin cumplir los requisitos obligatorios. Previsualización de borradores, si se habilita, debe permanecer fuera de producción y con acceso controlado (propuesta).

Campos candidatos para publicar: código único, slug único, nombre descriptivo, público (Varón/Dama/Niños), tipo, tejido, colores reales, descripción breve verificable, fotografía principal, prioridad comercial y estado; tallas cuando correspondan y fotografías complementarias opcionales. La obligatoriedad exacta de colores, tallas, descripción y demás campos, vocabularios y unicidad se ratificará en el modelo de datos y auditoría cruzada. No inventar valores para completar campos.

### RF-07.04 — Gestión de fotografías
Organizar recursos web por modelo; conservar originales de calidad aparte y generar recursos optimizados. Galería preparada para hasta tres vistas en MVP, mostrando solo las existentes; una fotografía principal real basta para publicar si los demás requisitos se cumplen. Respetar proporciones aprobadas: catálogo y relacionados 3:4, detalle desktop 4:5 y mobile 3:4. No deformar el producto ni alterar sus características reales; no utilizar mockups como fotografías comerciales definitivas. Incorporar texto alternativo descriptivo y validar archivos. Una vista complementaria pendiente se omite; una imagen declarada que falla en ejecución usa el respaldo RF-06. No utilizar respaldo para eludir requisitos de publicación. Nomenclatura, formatos, encuadres, almacenamiento maestro, copias de seguridad y presupuestos de peso quedan pendientes. Ejemplo de ruta candidata: `products/ls-001/principal.webp`.

### RF-07.05 — Actualización e identidad
Actualizar nombre, descripción, colores, tallas, fotografías y prioridad desde la fuente central. Los cambios se reflejan de manera coherente en todas las representaciones tras el despliegue aprobado. Código y slug se mantienen estables después de publicar; cambiar el nombre no regenera el slug. Cambios excepcionales de identidad requieren autorización expresa, trazabilidad, revisión de enlaces y estrategia de compatibilidad. Propuesta: reservar códigos y slugs históricos, evitar reutilizarlos para modelos distintos y establecer redirección permanente si excepcionalmente se modifica una URL. Definir identidad interna y reglas de código en FASE 03.

### RF-07.06 — Ciclo de vida comercial
| Estado | Catálogo/búsqueda | Ficha pública | Cotización específica | Elegible como relacionado |
|---|---|---|---|---|
| Borrador | No | No | No | No |
| Publicado | Sí | Sí | Sí | Sí |
| Retirado | No | Sí, histórica | No | No |

| Transición | Regla |
|---|---|
| Nuevo → Borrador | Flujo ordinario de creación |
| Borrador → Publicado | Validación y aprobación antes de producción |
| Publicado → Retirado | Decisión comercial autorizada; conservar ficha y URL |
| Retirado → Publicado | Mismo modelo, nueva validación y aprobación; conservar identidad |
| Borrador → Eliminado | Solo si nunca fue publicado |
| Publicado → Borrador | No como operación ordinaria (precisión candidata) |
| Publicado/Retirado → Eliminado | No como operación ordinaria; conservar historial |

La falta temporal de stock no implica retirada; no existe inventario en tiempo real. Ficha retirada: aviso claro, sin cotización específica, alternativas vigentes o enlace al catálogo conforme a RF-06. Propuesta de integración pendiente de ratificar: flotante general en ficha retirada, no contexto de producto. Política SEO de históricos pendiente. Propuesta: comprobar historial de publicación antes de cualquier eliminación, incluso si el registro fue editado incorrectamente.

### RF-07.07 — Orden comercial
Prioridad numérica administrada por LIONSUN, con desempate determinista. Aplicar al catálogo completo y filtrado, manteniendo estabilidad durante Cargar más y restauración del estado (RF-03). Propuesta: ascendente, valores espaciados (10, 20, 30), código comercial como desempate; aplicar dentro de cada nivel de similitud de relacionados (RF-04). Valores exactos, restricciones y orden de desempate pendientes de ratificar. No utilizar popularidad, ventas ficticias ni orden aleatorio.

### RF-07.08 — Gestión institucional
Separar registros de productos, contenido institucional mantenible (fabricación, calidad, mensajes comerciales), configuración de contacto (RF-05), recursos de marca y lógica de aplicación. No convertir indiscriminadamente todos los textos en configuración. Mantener datos oficiales y verificables, enlaces confirmados y ausencia de afirmaciones técnicas inventadas. El Design Master V1 permanece como referencia visual congelada; cambios visuales relevantes requieren aprobación independiente. Si falta el video definitivo, aplicar alternativa estática RF-06.

### RF-07.09 — Validación y publicación
Flujo obligatorio: solicitud/confirmación comercial del PO → cambios autorizados (manuales o asistidos por Codex) → validaciones → previsualización desktop/mobile → aprobación explícita de producción → despliegue autorizado. Superar las validaciones no sustituye la aprobación humana. RF-06 exige bloquear errores críticos; RF-05 exige contacto oficial válido como condición candidata de publicación. Propuesta: vincular aprobación a una revisión/commit o artefacto exacto; si cambia después de aprobar, renovar validaciones y aprobación. Registrar modificaciones y resultados de comprobaciones. Mantener recuperación de versión anterior mediante proceso autorizado y verificar el resultado; estrategia de ramas, CI/CD, hosting, rollback y permisos pendiente de fase técnica. No realizar commits, merges ni despliegues autónomos.

## 4. Matriz de excepciones y controles
| Escenario | Respuesta esperada |
|---|---|
| Código o slug duplicado | Bloquear publicación y solicitar corrección |
| Borrador incompleto | Mantener privado; no publicar |
| Modelo publicado sin fotografía principal o campo obligatorio | Bloquear publicación |
| Vistas complementarias pendientes | Permitir publicación y omitir vistas |
| Cambio de nombre | Mantener código y URL existentes |
| Cambio excepcional de código/slug | Requerir autorización y estrategia de compatibilidad |
| Retirada | Excluir de catálogo/búsqueda/relacionados; conservar ficha informativa |
| Reactivación con datos desactualizados | Revalidar antes de republicar |
| Intento de eliminar modelo histórico | Impedir como operación ordinaria |
| Igual prioridad comercial | Aplicar desempate estable |
| Validaciones correctas sin aprobación PO | No publicar |
| Validación crítica fallida | No publicar; corregir y repetir |
| Video pendiente con alternativa real | Advertencia no bloqueante según RF-06 |
| Error en una versión publicada | Evaluar corrección o recuperación autorizada; no eliminar historial |

## 5. Criterios candidatos de aceptación
Estos escenarios son propuestas para futuras pruebas; no son resultados de pruebas ni una implementación.

| ID | Escenario | Resultado esperado |
|---|---|---|
| CA07-01 | Incorporar modelo desde repositorio | No requiere panel ni modificación individual de plantilla |
| CA07-02 | Cambiar información de un modelo | Catálogo, ficha y mensaje correspondiente permanecen coherentes |
| CA07-03 | Crear borrador incompleto | No aparece en catálogo ni ficha pública; no impide generar contenido válido |
| CA07-04 | Inspeccionar recursos públicos | Datos y fotografías privadas de borradores no se exponen |
| CA07-05 | Publicar modelo válido | Aparece en catálogo, búsqueda y ficha después de aprobación/despliegue |
| CA07-06 | Código duplicado | Quality Gate bloquea publicación |
| CA07-07 | Slug duplicado | Quality Gate bloquea publicación |
| CA07-08 | Campo obligatorio ausente | No se autoriza publicar el modelo |
| CA07-09 | Fotografía principal ausente | No se autoriza publicar el modelo |
| CA07-10 | Modelo con una sola fotografía | Publicación permitida si cumple lo demás; no hay vistas ficticias |
| CA07-11 | Incorporar vista adicional | Galería se adapta sin cambiar plantilla |
| CA07-12 | Recursos optimizados | Se conservan proporciones y apariencia real; originales separados |
| CA07-13 | Actualizar nombre | Código y slug permanecen estables |
| CA07-14 | Intentar cambio excepcional de identidad | Exige autorización y evaluación de compatibilidad |
| CA07-15 | Retirar modelo publicado | Desaparece de catálogo, búsqueda y recomendaciones elegibles |
| CA07-16 | Abrir URL histórica | Ficha informativa sin cotización específica y con alternativas vigentes |
| CA07-17 | Reactivar mismo modelo válido | Recupera visibilidad y cotización sin cambiar identidad |
| CA07-18 | Reactivar con datos inválidos | No se publica hasta corregir y validar |
| CA07-19 | Eliminar borrador nunca publicado | Operación permitida con cambios trazables |
| CA07-20 | Eliminar un modelo histórico | Operación ordinaria rechazada |
| CA07-21 | Cambiar prioridades numéricas | Catálogo sigue orden comercial definido |
| CA07-22 | Empate de prioridad | Mismos datos producen mismo orden |
| CA07-23 | Modificar contacto o contenido institucional | No requiere alterar lógica de filtrado ni duplicar configuración |
| CA07-24 | Validación crítica fallida | No se autoriza producción |
| CA07-25 | Validaciones correctas sin aprobación explícita | No se realiza despliegue de producción |
| CA07-26 | Previsualización aprobada | Se conserva evidencia del cambio revisado en desktop y mobile |
| CA07-27 | Cambio posterior a aprobación | Propuesta: renovar validación y autorización |
| CA07-28 | Recuperación de versión anterior | Cambios trazables; recuperación autorizada y comprobada |

## 6. Trazabilidad y dependencias
- RF-01: navegación y contacto global. RF-02: contenido institucional, video y colecciones. RF-03: una tarjeta por modelo, filtros y orden comercial. RF-04: ficha, galería, datos, relacionados y enlace contextual. RF-05: configuración de contacto y mensajes. RF-06: retirados, errores multimedia, fallback y Quality Gate.
- FASE 03: modelo de datos, códigos, identidad, estados, vocabularios y recursos. UI/UX y rendimiento: imágenes reales y optimización. Arquitectura: fuente y generación de páginas. Hosting/DevOps: permisos, preview, aprobación y recuperación. Pruebas: validaciones deterministas y pruebas funcionales.

## 7. Skills candidatas
SK-006 `lionsun-catalog-maintenance`: procedimiento de incorporación, edición, preparación de fotografías, gestión de estados, validación e informe de cambios para aprobación. No debe publicar, hacer commit o desplegar sin autorización. Complementa SK-003 `catalog-consistency-validation`, que comprueba coherencia de datos, recursos y fichas. Reutilizar SK-001 a SK-005 según corresponda. No crear la skill hasta contar con esquema, procedimiento técnico y pruebas reproducibles; ninguna skill ha sido creada en este bloque.

## 8. Pendientes y decisiones no explícitamente aprobadas
- Inventario real de modelos, frecuencia de actualización, nomenclatura y significado de códigos, relación entre talla y modelo, obligatoriedad de campos y vocabularios.
- Identidad interna, reserva de códigos/slugs, redirecciones, tratamiento de cambios excepcionales y evidencia histórica de publicación.
- Orden numérico ascendente y código como desempate, restricciones y su aplicación exacta a relacionados.
- Ubicación y respaldo de originales, formatos, dimensiones/peso, permisos y seguridad de previsualizaciones.
- Política de ficha retirada: SEO, contacto flotante general, límites de transiciones ordinarias y excepcionales.
- Flujo Git/CI/CD, aprobación vinculada a revisión exacta, autorización de rollback y criterios definitivos del Quality Gate.
- Auditar RF-01 a RF-07, ratificar precisiones, consolidar especificación maestra, congelar MVP y aprobar cierre de FASE 02 antes de iniciar FASE 03.
- No se ha modificado el repositorio, instalado dependencias, creado skills ni ejecutado pruebas de implementación. Los 28 criterios son candidatos.
