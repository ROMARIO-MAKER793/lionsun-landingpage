# RF-06 — Estados especiales y gestión de errores

**Proyecto:** LionsunLandingV2 · **Versión:** 1.0 · **Fecha:** 2026-12-21

**Estado:** nueve decisiones principales aprobadas por el PO. Precisiones técnicas y criterios candidatos pendientes de ratificación e implementación. No modifica el Design Master V1 salvo las adaptaciones funcionales indicadas.

## 1. Objetivo y alcance
Mantener una experiencia comercial comprensible y recuperable ante estados vacíos, recursos ausentes, errores y conexiones lentas, en desktop y mobile. Priorizar contenido esencial, navegación y contacto; no añadir backend, inventario en tiempo real ni automatizaciones comerciales al MVP.

## 2. Registro de decisiones aprobadas
| ID | Decisión | Valor aprobado |
|---|---|---|
| D06-01 | Sin resultados | preserve: conservar criterios y ofrecer limpieza |
| D06-02 | Fotografías | fallback: respaldo visual LIONSUN |
| D06-03 | 404 | custom: página personalizada con navegación, catálogo e inicio |
| D06-04 | Retirados | archive: ficha histórica sin cotización específica y alternativas vigentes |
| D06-05 | Video | static: portada y fotografías, alternativa estática si falta el video |
| D06-06 | Parámetros | partial: conservar valores válidos e ignorar inválidos |
| D06-07 | JavaScript | progressive: contenido, navegación básica y contacto esenciales |
| D06-08 | Carga | reserved: contenido inmediato, espacio reservado y carga progresiva |
| D06-09 | Validación | strict: errores críticos bloquean publicación; advertencias permitidas |

## 3. Especificación funcional
### RF-06.01 — Búsqueda sin resultados
Conservar buscador, filtros aplicados y estado de navegación. Mostrar cero coincidencias y un mensaje comprensible. Ofrecer limpiar únicamente la búsqueda o recuperar todos los productos limpiando búsqueda y filtros. No modificar criterios automáticamente ni presentar resultados incompatibles como coincidencias. Distinguir ausencia de coincidencias de fallo técnico. Si no existen modelos publicados, mostrar un estado específico de catálogo vacío con contacto general (propuesta).

### RF-06.02 — Fotografías
Respetar RF-04: las vistas complementarias no incorporadas se omiten. Una sola vista no requiere controles de galería. Una fotografía declarada que falla en ejecución utiliza respaldo LIONSUN, sin sustituirla por otra media real. Mantener dimensiones, nombre, código, descripción y acciones comerciales. Si también falla el respaldo, mostrar texto legible y evitar bucles de sustitución. El visor no debe presentar un respaldo como fotografía real; deshabilitar ampliación de esa vista (propuesta). La ausencia de fotografía principal en un modelo publicado se propone como error bloqueante antes del despliegue. No confundir recurso ausente durante construcción con error de red durante visita.

### RF-06.03 — Página 404
Página personalizada con identidad global, mensaje claro, enlaces al catálogo e inicio y contacto general. Sin redirección automática. Una ruta inexistente debe responder HTTP 404, no HTTP 200 con texto de error. Verificar en hosting real, incluidas rutas profundas y slugs inexistentes. El wireframe, textos y diseño visual definitivo siguen pendientes.

### RF-06.04 — Productos retirados
Conservar la URL histórica y la ficha informativa con aviso explícito de retirada. Excluir el modelo de catálogo, búsqueda, colecciones y recomendaciones como producto elegible. No permitir cotización específica. Mostrar alternativas vigentes cuando existan; si no existen, ofrecer acceso al catálogo. No equiparar retirada con falta temporal de stock. Propuesta de integración RF-05: el flotante de una ficha retirada usa contexto general, no nombre/código/enlace de cotización del modelo. Propuesta de HTTP: ficha histórica accesible con 200; borrador no público o identificador inexistente con 404. La estrategia de indexación, sitemap, transiciones de estado y eventual reactivación se definirá en SEO y RF-07.

Ciclo de vida candidato: borrador (no público), publicado (visible y cotizable), retirado (ficha histórica, no cotizable). No introducir estados de inventario.

### RF-06.05 — Video de fabricación
Mantener RF-02: reproducción manual y capítulos del mismo video cuando esté disponible. Durante carga real, mostrar estado comprensible sin bloquear la página. Ante error, conservar portada y fotografías reales, informar y ofrecer reintento manual; no reintentos infinitos. Desactivar u ocultar controles de capítulos mientras no sean utilizables. Si el video aún no existe, publicar sección estática sin botones de reproducción ficticios, siempre que los recursos estáticos estén verificados. Los textos y el diseño de esta variante quedan pendientes.

### RF-06.06 — Parámetros inválidos
Validar entradas externas antes de usarlas. Conservar individualmente cada criterio válido; ignorar los inválidos sin devolver 404 por un filtro. Ejemplo candidato: categoria=xyz&tejido=felpa conserva Felpa y aplica Todos al público. Valores ausentes usan defaults. Parámetros repetidos, desconocidos, codificación defectuosa y límites de longitud requieren política técnica determinista (pendiente). No insertar entradas sin escapar en HTML ni confiar en destinos de retorno externos. Una URL de producto inexistente sí corresponde a 404. La normalización de URL es candidata, no arquitectura aprobada.

### RF-06.07 — Mejora progresiva y dependencias
Sin JavaScript, mantener contenido esencial de landing, catálogo y fichas, enlaces de navegación y contacto HTML. El menú móvil necesita alternativa accesible; no dejar toda navegación oculta. Búsqueda, filtros, visor y animaciones pueden degradarse; no prometer equivalencia completa sin JS. Propuesta: catálogo base con enlaces a todos los productos cuando no exista carga interactiva. Las animaciones no deben dejar contenido permanentemente invisible. Si falla analítica, no bloquear WhatsApp. Si falla fuente, usar alternativa legible. Si falla WhatsApp, ofrecer número visible conforme RF-05; no afirmar que la web puede detectar el resultado externo. Si falla video, aplicar RF-06.05.

### RF-06.08 — Carga y conexiones lentas
Mostrar información HTML disponible inmediatamente. Reservar proporciones de fotografías según los diseños aprobados y dimensiones de recursos. No usar pantalla global de carga ni retrasos artificiales; no ocultar textos detrás de skeletons completos. Priorizar imagen principal del Hero; diferir recursos fuera de pantalla cuando sea adecuado. Mostrar espera únicamente si es real. Respetar movimiento reducido. Presupuestos, umbrales y medición CLS/LCP se definirán en RNF; no se han medido todavía.

### RF-06.09 — Validaciones de publicación
Distinguir errores críticos de advertencias. Automatizar comprobaciones reproducibles cuando sea posible y reservar verificación humana para hechos comerciales (p. ej. titularidad del número). La política concreta de pipeline y herramienta se decide en arquitectura/pruebas. Una validación fallida debe identificar recurso y motivo; no desplegar cambios inválidos en producción. Previsualizaciones de desarrollo podrán usar datos de prueba claramente identificados, sin sustituir datos reales de producción.

## 4. Matriz candidata de severidad
| Hallazgo | Nivel propuesto | Acción |
|---|---|---|
| Código comercial duplicado | Bloqueante | Corregir integridad |
| Slug duplicado | Bloqueante | Corregir unicidad |
| Modelo publicado sin imagen principal válida | Bloqueante | Incorporar recurso o mantener borrador |
| Número comercial ausente/incorrecto/no confirmado | Bloqueante de producción | Confirmar destinatario y enlace |
| Enlace interno requerido inexistente | Bloqueante | Corregir enlace |
| Campo comercial obligatorio ausente | Bloqueante | Completar datos |
| Vista complementaria aún no declarada | Permitido | Omitir |
| Producto sin relacionados | Permitido | Ocultar sección |
| Video pendiente con respaldo estático válido | Advertencia | Publicar variante estática |
| Correo corporativo ausente | Permitido | Omitir correo |
| Red social no confirmada | Permitido | Omitir enlace |
| Recurso de respaldo obligatorio inexistente | Bloqueante candidato | Incorporar recurso o alternativa aprobada |

## 5. Criterios de aceptación candidatos (no ejecutados)
| ID | Escenario | Resultado verificable |
|---|---|---|
| CA06-01 | Búsqueda sin coincidencias | Cero resultados y criterios intactos |
| CA06-02 | Limpiar búsqueda | Texto vacío; filtros conservados |
| CA06-03 | Ver todos | Búsqueda y filtros reiniciados |
| CA06-04 | Criterios sin coincidencias | No aparecen modelos incompatibles |
| CA06-05 | Vista complementaria no incorporada | No hay espacio pendiente ni control ficticio |
| CA06-06 | Imagen principal falla en ejecución | Respaldo visible y datos comerciales intactos |
| CA06-07 | Imagen secundaria falla | Respaldo de esa vista; otras vistas utilizables |
| CA06-08 | Respaldo también falla | Texto legible, sin bucle ni salto significativo |
| CA06-09 | Ruta inexistente | HTTP 404 real y plantilla personalizada |
| CA06-10 | Acciones de 404 | Inicio, catálogo y contacto válidos |
| CA06-11 | URL histórica retirada | Ficha con aviso de retirada |
| CA06-12 | Consultar catálogo y relacionados | No aparece modelo retirado como elegible |
| CA06-13 | Ficha retirada | No existe CTA de cotización específica |
| CA06-14 | Retirado sin alternativas | Enlace al catálogo vigente |
| CA06-15 | Video aún no incorporado | Variante estática sin controles ficticios |
| CA06-16 | Error de reproducción | Portada/fotos, mensaje y reintento manual |
| CA06-17 | Capítulos con video fallido | No permiten acciones inválidas |
| CA06-18 | Parámetro inválido junto a válido | Se conserva el válido |
| CA06-19 | Todos los filtros inválidos | Catálogo con defaults, sin 404 |
| CA06-20 | JavaScript deshabilitado | Contenido, enlaces, navegación móvil alternativa y contacto accesibles |
| CA06-21 | Script de animación falla | Contenido esencial permanece visible |
| CA06-22 | Analítica bloqueada | WhatsApp sigue disponible |
| CA06-23 | Fuente no disponible | Texto legible mediante fallback |
| CA06-24 | Conexión lenta | Información visible sin pantalla global de carga |
| CA06-25 | Imagen termina de cargar | Espacio reservado; sin desplazamiento atribuible a dimensiones ausentes |
| CA06-26 | Código o slug duplicado | Validación bloquea publicación |
| CA06-27 | Modelo publicado sin imagen principal o datos obligatorios | Validación bloquea publicación |
| CA06-28 | Número oficial no confirmado o enlace crítico roto | No se autoriza producción |
| CA06-29 | Video pendiente con respaldo válido | Advertencia no bloqueante |
| CA06-30 | Desktop/mobile, teclado y movimiento reducido | Acciones de recuperación accesibles, sin solapamientos |

## 6. Trazabilidad y dependencias
- RF-01: navegación global y alternativa móvil; RF-02: reproducción manual, capítulos, animaciones; RF-03: filtros, búsqueda, restauración y elegibilidad; RF-04: galería, visor y relacionados; RF-05: mensajes, botón contextual, contacto alternativo y analítica no bloqueante.
- RF-07: ciclo de vida, edición, publicación, retirada y reactivación. Modelo de datos: estados, códigos, slugs, recursos obligatorios. UI/UX: 404, respaldo, estados vacíos y multimedia. Arquitectura/hosting: respuesta HTTP real, validación de parámetros y pipeline. RNF: accesibilidad, privacidad, rendimiento y pruebas en red limitada.

## 7. Skills candidatas
SK-005 `web-resilience-validation`: procedimiento reutilizable de inyección de fallos, estados vacíos, URLs incorrectas, HTTP 404, medios rotos, JS deshabilitado, red lenta y servicios externos bloqueados. Candidata, no creada. Revisar solapamiento con SK-001 responsive-interaction-validation, SK-002 accessible-content-gallery, SK-003 catalog-consistency-validation y SK-004 commercial-contact-validation. Las comprobaciones deterministas deben vivir también en pruebas/scripts, no depender exclusivamente de instrucciones de una skill.

## 8. Pendientes y decisiones no explícitamente aprobadas
- Ratificar flotante general en ficha retirada, HTTP 200 histórico, política de indexación y reactivación; definir estados en RF-07.
- Ratificar matriz exacta de severidades, catálogo totalmente vacío, desactivación de ampliación de respaldo, alternativa de catálogo sin JS y tratamiento de parámetros repetidos/defectuosos.
- Crear recursos visuales de respaldo y página 404 en chat de diseño; recopilar material audiovisual y confirmar número/dominio oficiales.
- Aprobar textos, detalles de accesibilidad, presupuestos de carga y estrategia técnica de validación.
- Los 30 criterios son propuestas de pruebas, no resultados de pruebas. No se ha inspeccionado ni modificado el repositorio, instalado dependencias ni creado skills en este bloque.
