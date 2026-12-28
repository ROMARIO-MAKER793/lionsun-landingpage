# RF-03 — Catálogo comercial

**Proyecto:** LionsunLandingV2  
**Versión:** 1.0  
**Fecha:** 2026-12-21  
**Estado:** ocho decisiones funcionales aprobadas por el PO; especificación consolidada; detalles derivados y candidatos técnicos pendientes de ratificación e implementación.  
**Referencia visual:** Cinematic Editorial Collection V2.1, desktop y mobile (Design Master V1).

## 1. Objetivo y alcance

Permitir que compradores mayoristas y revendedores encuentren modelos, reconozcan sus referencias comerciales y accedan a sus fichas con una navegación simple, legible, responsive y accesible. El catálogo es independiente de la landing y no es una tienda con checkout.

El MVP no incorpora precios públicos, carrito, pagos, cuentas, inventario en tiempo real ni selección de variantes con cambio de fotografía. No se amplía el alcance sin aprobación del PO. La gestión de contenido se define en RF-07; la ficha en RF-04; WhatsApp en RF-05; estados especiales en RF-06.

## 2. Registro de decisiones aprobadas

| ID | Decisión | Valor aprobado |
|---|---|---|
| D03-01 | Organización | single: una tarjeta y una ficha por modelo; colores agrupados |
| D03-02 | Buscador | extended: nombre, código, público, tipo y tejido |
| D03-03 | Filtros | basic: público, tipo y tejido |
| D03-04 | Colores | info: informativos, sin cambiar fotografía |
| D03-05 | Filtros móvil | apply: panel inferior con aplicación explícita |
| D03-06 | Orden | commercial: definido por LIONSUN |
| D03-07 | Cantidad | more: 12 inicialmente, Cargar más cuando corresponda |
| D03-08 | Regreso | restore: conservar búsqueda, filtros, resultados cargados y posición anterior |

Las decisiones anteriores son vinculantes. Las precisiones operativas de las secciones siguientes son propuestas derivadas para revisión; no constituyen nuevas aprobaciones implícitas.

## 3. Subrequerimientos y reglas funcionales

### RF-03.01 — Navegación por categorías

- Entrada directa al catálogo sin criterios: todos los modelos publicados.
- Entrada desde Colecciones (RF-02.02): categoría correspondiente preseleccionada.
- Clasificación inicial: público Varón, Dama, Niños; tipo Tobillera, Talonera; tejido Felpa, Delgado. Validar vocabulario y cobertura con inventario real antes de cerrar modelo de datos.
- Categoría activa visible; cambiarla sin volver a la landing.
- Propuesta: cambiar criterios reinicia el límite a 12 y lleva al comienzo de resultados sin borrar otros criterios activos. Limpiar todo elimina búsqueda y filtros; limpiar filtros conserva búsqueda (controles claramente diferenciados).

### RF-03.02 — Búsqueda

- Disponible únicamente en catálogo, según RF-01.04.
- Campos aprobados: nombre, código, público, tipo y tejido. No buscar colores, tallas o descripciones por defecto.
- Propuesta: coincidencia parcial insensible a mayúsculas y tildes, recorte de espacios, términos múltiples combinados con AND; cada término puede coincidir con cualquier campo permitido.
- Propuesta: búsqueda reactiva con actualización eficiente; código exacto identifica su modelo sin alterar arbitrariamente el orden comercial. La búsqueda se combina con filtros, no los sustituye.
- Consulta vacía: resultados determinados por filtros activos. Sin coincidencias: estado vacío con acciones para modificar o limpiar criterios (RF-06).

### RF-03.03 — Filtros

- Tres dimensiones: público, tipo y tejido; sin filtros de precio, stock, talla, estilo ni color en MVP.
- Propuesta: una opción por dimensión, más Todos; AND entre dimensiones y búsqueda. No introducir selección múltiple sin aprobación.
- Desktop: aplicación inmediata propuesta.
- Mobile: panel inferior (bottom sheet); al abrir, copiar filtros aplicados a un borrador; modificar borrador no altera resultados de fondo; aplicar confirma y cierra; cerrar/cancelar descarta cambios no aplicados.
- Propuesta: contador de resultados del borrador, limpiar dentro del panel modifica solo borrador, indicador de filtros aplicados, cierre mediante control visible y Escape; gestionar foco y evitar scroll de fondo cuando el panel es modal.
- Si el borrador da cero resultados, permitir aplicar y mostrar estado vacío o ajustar filtros; no bloquear silenciosamente.

### RF-03.04 — Tarjeta de producto

- Una tarjeta por modelo comercial, no por color. Nombre descriptivo, público, tejido, código, fotografía principal, colores informativos debajo del código.
- Diseño aprobado: fotografía vertical 3:4, esquinas discretas; conservar la referencia visual, sin inventar controles adicionales.
- Tarjeta completa enlaza a su ficha. Usar enlace semántico con nombre accesible; evitar controles interactivos anidados. Los colores no seleccionan variantes, no cambian la foto ni implican disponibilidad de stock.
- Propuesta: nombres de colores accesibles en texto alternativo a las muestras visuales; foco visible sin recorte, interacción táctil sin depender del hover, zoom sutil opcional sujeto al sistema de movimiento.
- Imagen faltante: alternativa estable, sin atribuir fotografías de otro modelo (RF-06).

### RF-03.05 — Orden y carga de resultados

- Aplicar búsqueda y filtros al conjunto completo de modelos publicados antes de limitar resultados.
- Orden comercial definido por LIONSUN; no afirmar ventas/popularidad sin datos.
- Mostrar los primeros 12 resultados; Cargar más solo cuando queden resultados por mostrar.
- Propuesta: añadir hasta 12 por pulsación, conservar los anteriores y su orden, ocultar el control al finalizar; no duplicar tarjetas ni desplazar inesperadamente al usuario.
- Propuesta: criterio secundario estable (código u otro identificador único) ante empate de orden comercial. No añadir selector de orden al MVP sin aprobación.
- Mostrar total de coincidencias; diferenciarlo de la cantidad visible cuando sea útil.

### RF-03.06 — Conservación de navegación

- Al volver de una ficha, restaurar búsqueda, categoría, filtros, cantidad cargada y posición anterior.
- Propuesta: restaurar mediante historial del navegador y retorno contextual desde ficha; reconstruir primero resultados y cantidad visible, después recuperar posición, con dimensiones de imágenes reservadas.
- Entrada nueva al catálogo desde navbar: vista general sin estado residual, salvo enlace explícitamente filtrado. La entrada desde Colecciones prevalece sobre el estado previo. Diferenciar retorno contextual de navegación nueva.
- Propuesta: URL para criterios compartibles; historial o almacenamiento de sesión para posición y cantidad cargada. No exigir cuentas ni almacenamiento persistente de datos personales.
- Si el modelo desaparece o cambian los datos: recuperar criterios válidos y posición aproximada sin mostrar errores técnicos; si no existe contexto previo, abrir catálogo general.

## 4. Escenarios de aceptación (candidatos)

| ID | Dado / Cuando | Entonces |
|---|---|---|
| CA03-01 | Entrada directa sin criterios | Se presentan modelos publicados en orden comercial, hasta 12 |
| CA03-02 | Entrada desde Varón, Dama o Niños | Se aplica la categoría correcta |
| CA03-03 | Modelo con cinco colores | Existe una sola tarjeta y una ficha |
| CA03-04 | Buscar un código conocido | Se encuentra su modelo si cumple los filtros |
| CA03-05 | Buscar nombre, público, tipo o tejido | Se encuentran coincidencias en los campos permitidos |
| CA03-06 | Buscar varon y Varón | Los resultados son equivalentes |
| CA03-07 | Combinar búsqueda y tres filtros | Solo se muestran modelos que cumplen todos los criterios |
| CA03-08 | Consulta sin coincidencias | Estado vacío comprensible, con recuperación |
| CA03-09 | Quitar un filtro | Los restantes y la búsqueda se conservan |
| CA03-10 | Cambiar borrador móvil sin aplicar | Los resultados aplicados no cambian |
| CA03-11 | Cancelar o cerrar panel móvil | Se descartan cambios no aplicados |
| CA03-12 | Aplicar filtros móvil | Se actualizan resultados y se cierra panel |
| CA03-13 | Seleccionar una tarjeta o muestra de color | Se accede a la ficha mediante el enlace; la muestra no modifica foto ni variante |
| CA03-14 | Hay 0, 1 o 12 coincidencias | No aparece Cargar más |
| CA03-15 | Hay 13 coincidencias | Se ven 12; al cargar más aparece la última sin duplicados y desaparece el control |
| CA03-16 | Hay más de 24 coincidencias y varias cargas | Se acumulan resultados en orden estable sin duplicados |
| CA03-17 | Cambiar criterios tras cargar más | Se calcula el conjunto completo y se reinicia límite inicial (propuesto) |
| CA03-18 | Regresar de ficha tras buscar, filtrar y cargar más | Se recuperan criterios, cantidad y posición |
| CA03-19 | Nueva entrada desde navbar o colección | No se aplica accidentalmente estado de otra visita |
| CA03-20 | Usar teclado, tacto o movimiento reducido | Controles accesibles, foco visible, panel operable, sin desbordamiento ni solapamiento |

Ninguna prueba se ha ejecutado aún. Estos criterios deberán concretarse con datos reales y ratificarse antes de implementar.

## 5. Consideraciones técnicas (no aprobaciones arquitectónicas)

- Mantener Astro como base candidata según auditoría; fuente central tipada de modelos, lógica de filtros independiente de presentación y reutilizable en fichas.
- Búsqueda local con TypeScript como primera opción, sujeta al volumen y presupuesto de transferencia; no incorporar motor externo, base de datos o framework por defecto.
- URL candidata `/catalogo?categoria=varon`; detalle candidato `/catalogo/[slug]`. Parámetros, canonical, indexación y rutas definitivas pendientes de arquitectura y SEO.
- Carga progresiva visual no equivale a paginación de servidor: evitar descarga anticipada de fotografías no visibles; medir tamaño de datos y generación estática.
- Reservar dimensiones, imágenes responsivas, lazy loading donde corresponda, movimiento reducido y controles legibles. No sacrificar navegación por animaciones.
- Propuesta: catálogo básico navegable sin JavaScript; degradación explícita de búsqueda/filtros interactivos si falla JS. Definir estrategia en arquitectura.
- Corregir foco recortado de tarjetas e imágenes sin variantes detectados en auditoría, sin asumir que ya se corrigieron.

## 6. Dependencias y pendientes

- RF-01 navegación, RF-02 colecciones; RF-04 detalle, RF-05 WhatsApp, RF-06 estados, RF-07 mantenimiento.
- Inventario real, cantidad de modelos, códigos, slugs, fotos, nombres, colores y tallas; validación de clasificación y significado de modelo comercial ante cambios de tejido, público o talla.
- Ratificar semántica de búsqueda, selección única, comportamiento de limpieza, lote adicional de 12, desempates, retorno contextual y degradación sin JS.
- Definir modelo de datos, accesibilidad del panel, persistencia de URL/historial, estrategia SEO, límites de rendimiento y pruebas en fases correspondientes.
- No alterar mockups aprobados salvo ajustes funcionales expresamente acordados; no instalar dependencias ni modificar repositorio en esta fase.

## 7. Skills candidatas

- SK-003 `catalog-consistency-validation`: unicidad de códigos/slugs, taxonomías válidas, imágenes existentes, correspondencia tarjeta/ficha, filtros y enlaces. Crear después de aprobar modelo de datos y validar procedimiento repetible.
- Reutilizar criterios de SK-001 `responsive-interaction-validation` para filtros y búsqueda. SK-002 `accessible-content-gallery` sigue registrada para galerías.
- Las skills están identificadas, no creadas.

## 8. Cierre y trazabilidad

Ocho decisiones principales aprobadas en conversación; RF-03 documentado. Los detalles derivados y criterios candidatos no se presentan como decisiones expresamente aprobadas. No hay implementación, pruebas ejecutadas, cambios de Git ni dependencias instaladas. Siguiente bloque: RF-04 — Detalle del producto.
