# RF-04 — Detalle del producto

**Proyecto:** LionsunLandingV2  
**Versión:** 1.0  
**Fecha:** 2026-12-21  
**Estado:** ocho decisiones aprobadas por el PO; especificación consolidada; precisiones derivadas y candidatos técnicos pendientes de ratificación e implementación.  
**Referencia visual:** Product Detail V1.2 Desktop / V1.1 Mobile, Design Master V1. El original móvil sigue pendiente de incorporación al paquete de referencias.

## 1. Objetivo y alcance

Permitir que un comprador mayorista identifique un modelo, conozca sus fotografías y características reales, explore modelos relacionados y solicite una cotización contextualizada. Mantener coherencia con el catálogo RF-03, navegación RF-01 y dirección artística congelada.

Una ficha por modelo comercial. Sin carrito, precios públicos, compra en línea, cantidad seleccionable, stock en tiempo real, cuenta de usuario ni selección de variantes de compra. No ampliar el MVP sin aprobación del PO.

## 2. Registro de decisiones aprobadas

| ID | Decisión | Valor aprobado |
|---|---|---|
| D04-01 | Galería | existing: únicamente fotografías existentes |
| D04-02 | Ampliación | viewer: visor ampliado sencillo al pulsar la imagen |
| D04-03 | Colores | named: muestras informativas con nombres visibles |
| D04-04 | Tallas | informative: información únicamente cuando corresponda |
| D04-05 | WhatsApp | context-url: nombre, código y enlace del producto |
| D04-06 | Relacionados | automatic: similitud de público, tipo y tejido |
| D04-07 | Cantidad | 3: hasta tres modelos relacionados |
| D04-08 | Regreso | contextual: recuperar navegación previa; si no existe, abrir categoría del producto |

Estas ocho decisiones son vinculantes. Las reglas operativas adicionales y criterios de aceptación siguientes son especificaciones derivadas propuestas para ratificación, no aprobaciones implícitas de arquitectura o detalles no seleccionados por el PO.

## 3. Subrequerimientos y reglas funcionales

### RF-04.01 — Identificación y acceso

- Cada modelo publicado tiene una ficha y una URL propia, accesible directamente desde un enlace compartido o un buscador, sin pasar por la landing.
- Código y nombre comercial coinciden con RF-03; usar la misma fuente de datos.
- Propuesta: slug único y estable, independiente de cambios menores de nombre; ruta candidata `/catalogo/[slug]`. Política de cambios de slug y redirecciones pendiente de arquitectura y RF-07.
- No mostrar buscador global en detalle, según RF-01; el navbar Catálogo tiene el comportamiento de nueva entrada definido como propuesta en RF-03.

### RF-04.02 — Galería y visor

- Preparar una galería para tres fotografías reales, mostrando únicamente las existentes; una sola foto es suficiente para representar la galería en el MVP.
- No duplicar imágenes ni mostrar miniaturas o mensajes de próximas fotografías. Si solo hay una, no mostrar flechas, contador ni controles de cambio innecesarios; la ampliación sigue disponible.
- Mantener proporciones aprobadas: principal desktop 4:5, mobile 3:4; composición y miniaturas según Design Master. Navegación manual, swipe móvil cuando haya más de una foto, sin autoplay ni bloqueo del scroll vertical.
- Propuesta: iniciar con la principal; miniaturas, flechas o indicadores se sincronizan con la fotografía activa, sin navegación circular por defecto.
- Visor sencillo al activar la fotografía, sin lupa avanzada ni 3D. Propuesta: mostrar la misma vista activa, conservarla al cerrar, permitir cierre visible y Escape, gestionar foco y bloquear únicamente el desplazamiento de fondo mientras el visor modal esté abierto. Si ofrece navegación entre fotos, sincronizarla con la galería al cerrar. No depender de hover.
- Distinguir una fotografía complementaria ausente (no se representa) de una imagen publicada que falla al cargar (alternativa comprensible, RF-06). Nunca sustituirla por una imagen de otro modelo.
- Propuesta: no publicar modelos sin fotografía principal real y válida; política definitiva RF-07.

### RF-04.03 — Información comercial

- Mostrar nombre descriptivo, código comercial, público/colección, tipo de media, tejido, colores, tallas cuando correspondan y descripción breve. Mantener los datos coherentes con las tarjetas.
- Propuesta de campos requeridos al publicar: nombre, código, público, tipo, tejido, fotografía principal y descripción; colores según oferta real y tallas según aplicabilidad. Validar exigencia y formato en modelo de datos/RF-07.
- Sin afirmaciones no comprobadas sobre algodón PIMA, composición, refuerzos, rendimiento ni disponibilidad de stock. No inventar atributos ni datos para rellenar espacios.

### RF-04.04 — Colores y tallas

- Mostrar círculos informativos y nombres de color visibles; no son botones ni modifican fotografías, código, precio o variante.
- Los colores representan la oferta comercial del modelo, no stock confirmado en tiempo real. Propuesta: aclaración comercial discreta cuando sea necesaria; evitar comunicar existencia inmediata.
- Tallas informativas, no seleccionables ni obligatorias para cotizar. Mostrar solo las que correspondan al modelo; omitir bloque si no aplica, sin inventar tallas.
- Ejemplos infantiles por validar: 2–5, 6–9, 10–13. No interpretar automáticamente estos rangos como edad o talla de calzado; confirmar unidad comercial. Validar tallas de adultos y si las diferencias de talla implican códigos distintos.
- Nombres visibles, contraste y presentación que no dependan únicamente del color.

### RF-04.05 — Cotización contextualizada

- CTA de la ficha abre conversación WhatsApp con nombre, código y enlace del producto actual prellenados. No exige elegir color o talla y no envía el mensaje automáticamente.
- Ejemplo ficticio: «Hola, LIONSUN. Estoy interesado en cotizar Tobillera deportiva, código LS-001. Referencia: https://lionsun.example/catalogo/tobillera-deportiva-ls001».
- Propuesta: usar URL pública canónica de la ficha, sin parámetros de restauración ni datos privados; codificar correctamente el texto y mantener configuración de contacto centralizada. RF-05 definirá número oficial, plantilla y comportamiento de los otros CTA, incluido el flotante.
- No afirmar que se completó una cotización al abrir WhatsApp. Si el destino no está configurado, aplicar la política de RF-05/RF-06; no publicar números ficticios.

### RF-04.06 — Productos relacionados

- Selección automática por similitud de público, tipo y tejido, hasta tres modelos. Excluir modelo actual, duplicados y modelos no publicados.
- Propuesta de prioridad determinista: (1) mismo público, tipo y tejido; (2) mismo público y tipo; (3) mismo público. Dentro de cada nivel, orden comercial RF-03 y desempate estable por identificador único. No duplicar resultados entre niveles. No incluir otro público sin aprobación.
- Mostrar uno o dos si son los únicos elegibles; ocultar sección si no hay relacionados. No inventar modelos para completar tres.
- Tarjetas con fotografía 3:4, nombre y público/tejido según referencia aprobada; enlazan a ficha correspondiente. Desktop simultáneo cuando caben; móvil desplazamiento manual, controles solo si hay desbordamiento (patrón RF-02).

### RF-04.07 — Regreso contextual al catálogo

- Respetar D03-08: restaurar búsqueda, filtros, cantidad de resultados cargados y posición anterior cuando exista un contexto válido de catálogo.
- Si se accede directamente desde buscador, enlace compartido o sin contexto recuperable, abrir catálogo con categoría del modelo actual, no enviar al usuario fuera del sitio.
- Propuesta: mantener contexto original durante navegación por relacionados dentro de la misma exploración; si no existe, usar categoría de ficha actual. No reutilizar estados de visitas no relacionadas. Diferenciar regreso contextual y enlace global Catálogo.
- Evitar `history.back()` indiscriminado. Definir estrategia segura de URL/historial/sesión en arquitectura; restaurar posición tras recuperar resultados y dimensiones, con degradación razonable ante cambios del catálogo.
- Propuesta: si modelo no existe o se retira, resolver página no encontrada o política de retirada según RF-06/RF-07; no ofrecer CTA de producto inexistente.

## 4. Criterios candidatos de aceptación

| ID | Escenario | Resultado esperado |
|---|---|---|
| CA04-01 | Abrir URL directa de modelo publicado | Ficha correcta sin requerir navegación previa |
| CA04-02 | Comparar ficha con tarjeta del mismo código | Datos comerciales coherentes |
| CA04-03 | Modelo con una sola foto | Solo foto existente; sin controles de cambio; ampliación disponible |
| CA04-04 | Modelo con dos o tres fotos reales | Solo vistas existentes, navegación manual sincronizada |
| CA04-05 | Deslizar galería móvil | Cambia vista sin bloquear desplazamiento vertical normal |
| CA04-06 | Activar ampliación de foto | Visor muestra la vista seleccionada |
| CA04-07 | Cerrar visor por control o Escape | Regresa a ficha, restaura foco y posición |
| CA04-08 | Foto complementaria ausente | No aparece miniatura pendiente ni duplicada |
| CA04-09 | Falla carga de fotografía publicada | Alternativa comprensible; resto de ficha utilizable |
| CA04-10 | Consultar colores | Nombres visibles; no hay selección ni cambio de imagen |
| CA04-11 | Consultar modelo con tallas | Solo tallas reales, sin selección obligatoria |
| CA04-12 | Modelo sin talla aplicable | Bloque omitido |
| CA04-13 | Pulsar CTA de producto | WhatsApp recibe texto prellenado con nombre, código y enlace público; no envío automático |
| CA04-14 | Cambiar de ficha y cotizar | Mensaje corresponde al nuevo modelo, no al anterior |
| CA04-15 | Existen más de tres relacionados | Máximo tres, orden determinista según prioridad propuesta, sin actual ni duplicados |
| CA04-16 | Existen uno o dos relacionados | Mostrar solo elegibles, sin relleno |
| CA04-17 | No existen relacionados | Sección omitida |
| CA04-18 | Seleccionar relacionado | Abre ficha correcta y conserva contexto válido según propuesta |
| CA04-19 | Regresar después de filtrar y cargar más | Restaura búsqueda, filtros, cantidad y posición RF-03 |
| CA04-20 | Abrir ficha directa y regresar | Catálogo filtrado por público del modelo |
| CA04-21 | Solicitar URL inexistente o retirada | Estado definido en RF-06/RF-07, sin datos ni CTA engañosos |
| CA04-22 | Usar teclado, tacto o movimiento reducido | Controles accesibles, foco visible, sin solapamientos ni animaciones forzadas |
| CA04-23 | JavaScript no disponible | Información esencial y enlaces comerciales accesibles; degradación de visor/galería según arquitectura |

Ningún criterio ha sido probado en una implementación. Ratificar las precisiones propuestas y concretar fixtures reales antes de ejecutar pruebas.

## 5. Consideraciones técnicas (candidatas)

- Astro SSG con una plantilla y fuente central tipada de productos; `getStaticPaths()` como candidato para generar fichas durante build. No exige por sí mismo backend ni base de datos.
- HTML semántico para información y enlaces; JavaScript localizado para galería/visor y restauración. Evaluar elemento `dialog` nativo u opción equivalente accesible; no instalar dependencia por defecto.
- Imágenes responsive, dimensiones reservadas, prioridad de foto principal según rendimiento medido, carga diferida de imágenes inferiores y ampliadas cuando proceda. No descargar todas las vistas de alta resolución innecesariamente.
- SEO: URL canónica, metadatos y datos estructurados coherentes con información real; no inventar precios ni stock. Definición en fase de SEO.
- Mantener CSS y movimiento reducido; preservar proporciones y sistema visual aprobado. Validar referencia móvil pendiente antes de implementar.

## 6. Dependencias y pendientes

- RF-01 navegación; RF-02 patrones de galerías; RF-03 organización, orden y restauración; RF-05 WhatsApp; RF-06 errores; RF-07 publicación y retirada.
- Confirmar inventario de modelos, códigos, slugs, imágenes originales, colores, tallas y unidad de tallas infantiles. Validar descripciones y atributos comerciales.
- Recuperar original Product Detail Mobile V1.1 y consolidar referencias visuales. No rediseñar por esta ausencia.
- Ratificar detalles de visor, algoritmo y desempates, conservación de contexto entre relacionados, campos obligatorios y publicación con fotografía principal, degradación sin JS y tratamiento de retirada.
- Pendientes arquitectura, pruebas, accesibilidad, SEO y rendimiento. No hay cambios de repositorio ni instalación de dependencias.

## 7. Skills candidatas

- SK-001 `responsive-interaction-validation`: teclado, foco, visor modal, tacto, movimiento reducido y restauración.
- SK-002 `accessible-content-gallery`: galería, ampliación, navegación manual, límites y productos relacionados.
- SK-003 `catalog-consistency-validation`: códigos/slugs únicos, datos tarjeta/ficha, imágenes reales, enlaces y elegibilidad de relacionados.
- Reutilizar y ampliar criterios de las tres candidatas; no crear otra skill por este bloque. Ninguna ha sido creada todavía.

## 8. Cierre y trazabilidad

Ocho decisiones principales aprobadas; RF-04 documentado. Precisiones derivadas y candidatos técnicos pendientes de ratificación. Sin implementación ni pruebas ejecutadas. Siguiente bloque: RF-05 — Consultas y cotizaciones por WhatsApp.
