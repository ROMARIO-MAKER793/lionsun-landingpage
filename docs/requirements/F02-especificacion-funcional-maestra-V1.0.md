# LIONSUN — Especificación funcional maestra V1.0

**Proyecto:** LionsunLandingV2 | **Fecha:** 2026-12-21 | **Estado:** línea base funcional consolidada a partir de 54 decisiones y ratificación P1–P6. Implementación y pruebas pendientes. Acta de cierre preparada para aprobación final.

## 1. Propósito, autoridad y alcance
Catálogo comercial mayorista peruano, dirigido principalmente a comerciantes y revendedores adultos (30–50+), con navegación predecible, legible y responsive. Tres páginas comerciales: landing, catálogo y detalle. Conversión mediante WhatsApp; negociación fuera de la web. Mantener Design Master V1 y dirección cinematográfica ligera, sin obstaculizar contenido ni interacción.

Esta especificación y las resoluciones P1–P6 prevalecen sobre propuestas incompatibles de RF-01 a RF-07 V1.0 y sobre controles decorativos de mockups. Los originales se conservan como historial; sus reglas compatibles y criterios siguen siendo referencia. Las decisiones técnicas, datos reales y detalles expresamente diferidos no se consideran aprobados por esta consolidación. No autoriza código, commits, merges ni despliegues.

**Incluido:** landing responsive, catálogo, fichas, búsqueda y filtros, galerías y visor, video manual con capítulos o alternativa estática, animaciones suaves, WhatsApp contextual, medición de clics, fichas históricas, mantenimiento mediante repositorio y validaciones previas a publicación.

**Excluido:** panel administrativo, CMS externo, backend propio, carrito, pagos, cuentas, precios públicos, stock en tiempo real, selección de variantes de compra, chatbot, API de WhatsApp Business, CRM e integración con cobranzas. Toda ampliación requiere aprobación del PO y registro de impacto.

## 2. RF-01 — Navegación global
- Inicio, Catálogo, Calidad, Fabricación y Mayoristas; logo vuelve a inicio. Enlaces a secciones desde cualquier página. Navbar fijo compacto, sin ocultar destinos de ancla.
- Menú móvil desplegable superpuesto, inicialmente cerrado; cierre por control, selección, fuera, Escape y adaptación a escritorio. Mantener foco y acceso por teclado; alternativa HTML cuando no haya JS.
- Buscador exclusivamente en listado del catálogo; eliminar lupa de landing y detalle aunque figure en referencia visual. WhatsApp flotante global y acceso mayorista en menú móvil.
- Rutas exactas, dimensiones, tratamiento cromático y duración de menú quedan en arquitectura/Design System.

## 3. RF-02 — Landing
- Hero Cinematic Balance A.3: entrada aproximada de 1 s, sin precarga artificial ni espera obligatoria; foto principal prioritaria, explorar catálogo, cotizar mayorista y Descubre más hacia Colecciones. Beneficios informativos.
- Colecciones Cinematic Editorial Gallery V2: Varón, Dama, Niños; tarjeta enlaza al catálogo filtrado, ver todas abre catálogo general. Tres visibles si caben; móvil manual con vista parcial. Flechas, contador y progreso solo con desbordamiento real; no autoplay.
- Calidad Product Anatomy Experience V1: cuatro escenas, comienza en 01, navegación manual no circular, flechas limitadas, indicadores y swipe móvil; sincronizar foto, textos y puntos informativos. Sin bloquear scroll vertical. Características reales por confirmar.
- Fabricación Cinematic Film V1.1: un video, reproducción manual, cuatro capítulos; cambiar posición conserva reproducción/pausa, seleccionar capítulo inicialmente no inicia video. Si falta video, alternativa estática real sin controles ficticios. En fallo, portada y fotos, reintento manual y capítulos desactivados. Tiempos y contenidos pendientes.
- Mayoristas Business Growth V1: beneficios informativos y CTA mayorista; sin formulario de compra.
- Footer Minimal Brand Signature: desktop grupos visibles, móvil máximo un acordeón abierto, Contacto inicialmente abierto y posibilidad de cerrar todos. Enlaces oficiales únicamente, retorno al inicio de página actual. Referencia independiente del footer es candidata prioritaria; resolución visual final en F04.

## 4. RF-03 — Catálogo comercial
- Una tarjeta y ficha por modelo/código comercial confirmado; colores agrupados e informativos. No agrupar códigos distintos por similitud visual. Público Varón/Dama/Niños, tipo Tobillera/Talonera y tejido Felpa/Delgado como vocabulario inicial por contrastar con inventario. Sin filtros de color, talla, estilo, stock o precio.
- Entrada general muestra publicados; Colecciones aplica público. Tarjeta completa enlaza a ficha; foto 3:4, nombre, público, tejido, código, muestras informativas con nombre accesible.
- Buscar coincidencia parcial en nombre, código, público, tipo y tejido, sin distinción de mayúsculas ni tildes; términos múltiples AND entre términos y dimensiones, una opción por dimensión. Consulta vacía conserva filtros. No mostrar coincidencias falsas.
- Desktop aplica inmediatamente; móvil panel inferior con borrador independiente, aplicar confirma, cerrar/cancelar descarta. Limpiar dentro del panel afecta borrador; limpiar búsqueda conserva filtros; limpiar filtros conserva búsqueda; ver todos elimina ambos. Cambio de criterios reinicia límite a 12.
- Filtrar conjunto completo, ordenar ascendente por prioridad numérica, desempate estable por código. Mostrar hasta 12, añadir hasta 12 por pulsación sin duplicados; ocultar Cargar más al completar. Sin scroll infinito ni orden aleatorio.
- Regreso contextual restaura búsqueda, filtros, cantidad y posición; mantener contexto original al explorar relacionados. Nueva entrada desde navbar siempre general; Colecciones aplica categoría explícita. Sin contexto válido en retorno desde ficha, categoría actual. No reutilizar estado ajeno ni salir del sitio por history.back indiscriminado. Mecanismo técnico pendiente.

## 5. RF-04 — Detalle del producto
- Ficha y URL estable por modelo; acceso directo. Datos coherentes con catálogo. Nombre, código, público, tipo, tejido, descripción breve verificable, colores con nombres visibles, tallas informativas cuando apliquen. Sin selección obligatoria ni afirmaciones no verificadas.
- Galería manual hasta tres vistas existentes; principal 4:5 desktop, 3:4 mobile. Una foto válida suficiente; sin controles de cambio si una sola. No duplicar ni mostrar espacios pendientes. Visor sencillo para fotos reales, no para respaldo; conservar foto activa y foco al cerrar. Swipe móvil cuando corresponda, sin autoplay.
- CTA producto publicado: nombre, código y URL pública estable del modelo; no exige talla/color. Retirados: sin CTA específico, flotante general.
- Relacionados publicados, hasta tres, sin actual ni duplicados: mismo público/tipo/tejido, luego público/tipo, luego público; dentro de nivel orden comercial y código. No completar con otros públicos; ocultar sección si cero. Desktop simultáneo si cabe y móvil manual; controles solo con desbordamiento.
- Regreso según RF-03. Ficha retirada ofrece alternativas publicadas o catálogo. Borrador/inexistente responde 404.

## 6. RF-05 — WhatsApp y medición
Un único número oficial centralizado, visible en Footer; correo corporativo si existe. Apertura externa conservando la página en lo posible, mensaje editable y envío voluntario. Sin filtros, búsquedas ni preferencias inferidas en mensajes.

| Punto | Contexto |
|---|---|
| Hero, Mayoristas, menú móvil | Mayorista |
| Footer, flotante landing, flotante ficha retirada | General |
| Flotante catálogo | Catálogo |
| CTA y flotante ficha publicada | Producto: nombre, código, enlace público |

No botones WhatsApp en tarjetas, Colecciones, Calidad ni Fabricación. Flotante discreto verde, esquina inferior derecha, sin animaciones repetitivas, no tapa controles; oculto e inaccesible al foco durante modales. Número confirmado y prueba humana de destinatario antes de producción. Plantillas textuales exactas y dominio pendientes.

Medir intención de contacto mediante un evento por activación, sin duplicación automática, datos personales, mensaje completo ni URL externa con texto prellenado. Clic no equivale a mensaje enviado, comprador único ni venta. Fallo, bloqueo o consentimiento no impide contacto. Plataforma y privacidad en F07.

## 7. RF-06 — Estados especiales y resiliencia
- Sin coincidencias: conservar criterios, mostrar explicación y acciones de limpieza. Catálogo sin publicados: estado distinto, contacto general, sin prometer productos ni fingir coincidencias.
- Foto complementaria no declarada: omitir. Recurso declarado inexistente: corregir antes de publicar. Fallo de carga en visita: respaldo LIONSUN, no ampliable; si falla respaldo, texto sin bucle. Datos y contacto permanecen disponibles.
- 404 personalizada con navegación, catálogo, inicio y contacto general; HTTP 404 real para URL inexistente o borrador, sin redirección automática. Ficha histórica retirada accesible con HTTP 200, aviso y alternativas; política de indexación pendiente.
- Parámetros inválidos: ignorar solo incorrectos, conservar válidos; reglas de duplicados/malformados pendientes de arquitectura.
- Mejora progresiva: HTML con contenido, navegación móvil alternativa, acceso básico a todos los publicados, fotos y WhatsApp; búsqueda/filtros/visor/animaciones pueden degradarse. Fallo de animación no oculta contenido, tipografía alternativa legible, analítica no bloquea contacto.
- Contenido inmediato, dimensiones reservadas, carga progresiva y sin pantalla global artificial; estados de espera solo cuando corresponda. Presupuestos y mediciones en F07.

## 8. RF-07 — Mantenimiento y ciclo de vida
Administración desde repositorio por responsables autorizados, fuente única de datos, contenido institucional/configuración/presentación/lógica separados. Fotografías por modelo, originales separados y recursos web optimizados; sin deformar ni sustituir por mockups. Formato de datos y almacenamiento maestro por definir.

| Estado | Catálogo/búsqueda/relacionados como candidato | Ficha pública | Cotización específica |
|---|---|---|---|
| Borrador | No | No (404) | No |
| Publicado | Sí | Sí | Sí |
| Retirado | No | Sí, histórica | No |

Crear borrador, validar y aprobar para publicar; publicado puede retirarse; retirado puede reactivarse si es mismo modelo, previa validación y aprobación. Eliminar únicamente borradores nunca publicados como operación ordinaria; no regresar publicados a borrador ordinariamente. Stock temporal no cambia estado. Borradores incompletos permitidos internamente, excluidos de datos, fotos y rutas públicas; preview restringido y no guardar material privado en repo público.

Código y slug estables tras publicar; reservar identificadores históricos de forma permanente, cambio excepcional autorizado y trazable, redirección permanente si cambia URL. No regenerar slug por cambio de nombre. Campos obligatorios para publicar: nombre, código, slug, público, tipo, tejido, colores reales, descripción, foto principal real, estado y prioridad comercial; talla cuando aplique, fotos adicionales opcionales. Confirmar unidad comercial, vocabulario, tallas y códigos reales en F03 antes de cerrar esquema.

Flujo: confirmación comercial → cambio autorizado → validación → preview desktop/mobile → aprobación explícita de revisión/artefacto exacto → publicación autorizada. Cambio posterior requiere revalidación pertinente y nueva aprobación. Recuperación autorizada y trazable. Sin commits/merge/despliegue autónomos.

## 9. Quality Gate funcional aprobado
Bloquear producción por duplicidad de código/slug (incluido historial), campos obligatorios ausentes en publicado, foto principal o recurso declarado requerido inválido, ruta obligatoria rota, número no confirmado, exposición de borradores, fallo crítico de construcción/validación o ausencia de autorización de revisión exacta. Distinguir comprobación automática de confirmación humana. Permitir vista opcional no declarada, cero relacionados, correo/red social no confirmados si omitidos y video pendiente con alternativa estática real válida. Borradores incompletos no bloquean por campos faltantes, pero no deben comprometer integridad ni privacidad.

## 10. Trazabilidad y control de cambios
Ver RF originales, informe F02-AUD, resoluciones ratificadas y matriz de criterios. Los 151 criterios originales son candidatos, no pruebas ejecutadas; complementar o refinar según resoluciones sin perder IDs. El alcance se congela como línea base; cambios posteriores deben registrar motivo, impacto, RF/CA afectados y aprobación. Las dependencias abiertas se trasladan al acta; no equivalen a autorización de implementación.
