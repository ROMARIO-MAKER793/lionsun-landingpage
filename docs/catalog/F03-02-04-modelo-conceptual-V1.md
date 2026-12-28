# F03-02 / F03-03 / F03-04 — Identidad, vocabularios y modelo conceptual
Fecha: 22/12/2026. Versión 1.0 candidata a ratificación. No implementación.

## Fuentes y precedencia
F03-01-B01, F03-01-B02, entrevistas posteriores y especificación funcional maestra F02 (RF-03/04/05/06/07). F02 permanece congelada; las precisiones comerciales aquí propuestas requieren ratificación. F03-01 tiene información suficiente para avanzar, no un inventario completo verificado.

## F03-02 — Identidad
Un Product representa una oferta pública, con tarjeta, ficha y cotización propias. Código público y slug únicos, estables después de publicar y reservados históricamente. No añadir UUID sin necesidad. Básicos de color entero agrupados, tricolor y C6 independientes, conjunto de diseño agrupado; no fichas por cada color ni talla. Código de referencia de color y programa de fabricación no requieren persistencia web. Ejemplos candidatos: TA1B, TA1B-TRI, TA1B-C6, TA1D1, TAD1B. El guion de los surtidos y el código de conjunto real están pendientes de ratificación/verificación; no deducir conjuntos automáticamente de numeraciones de máquina. El PO asigna códigos. B unifica básicos/enteros, D después del tipo indica delgado. Sin renombrar programas de máquina.

## F03-03 — Vocabularios
Público: varon, dama, ninos (etiquetas Varón, Dama, Niños; códigos 1/2/3). Tipo: talonera, tobillera (TA/TO). Tejido: felpa, delgado (sin indicador/D después del tipo). Presentación: basico, tricolor, surtido6, diseno (B, B-TRI, B-C6, D+n como convención candidata). Estado: draft, published, retired (regla F02). Valores internos propuestos; etiquetas públicas separadas. Solo público, tipo y tejido son filtros. Las doce familias existen según PO; no presupone todas las presentaciones. Medias largas fuera del lanzamiento propuesto; escolar describe básicos infantiles; deportivo/casual y detalles de tejido son descriptivos, no categorías. Sin unisex comercial. Colores básicos: 1 blanco, 2 plomo, 3 negro, 4 azul noche, 5 charcoal, 6 acero; no asumir esa paleta en diseños. Nombres y muestras reales para cada producto, tonos digitales pendientes. Tricolor fijo blanco/plomo/negro, cuatro pares por color. C6 contiene seis básicos, reparto exacto pendiente. Diseño seis combinaciones inseparables, dos pares de cada una.

## F03-04 — Modelo conceptual mínimo
Un registro Product contiene los siguientes 13 grupos de información (no 13 tablas):
| Grupo | Significado | Uso |
|---|---|---|
| code | código comercial público | visible, búsqueda, WhatsApp |
| name | nombre descriptivo | visible, búsqueda |
| audience | público | visible, filtro |
| type | tipo de media | visible, filtro |
| fabric | tejido | visible, filtro |
| presentation | presentación comercial | visible, explica colores |
| colors | lista de nombres/muestras de colores o combinaciones reales | informativa, sin selección |
| sizes | tallas aplicables | derivable del público: niños 2–5/6–9/10–13; adultos omitido |
| description | descripción breve verificable | visible |
| images | 1–3 fotos reales ordenadas con texto alternativo, primera principal | tarjeta, galería |
| status | estado de publicación | interno |
| order | prioridad comercial numérica | interno |
| slug | identificador URL | navegación |
Los nombres de campos son candidatos, no contrato técnico. Tallas pueden derivarse de una regla central en vez de repetirse en registros; son un grupo de información aunque no se almacene. Colors e images son listas de valores dependientes del producto, no entidades con identidad propia. Sin entidades de SKU, familia, inventario, fabricación, venta o cliente. No duplicar un campo para separar los colores elegibles de los componentes del conjunto: presentation permite interpretar la lista. En diseño, etiquetas y muestras deben corresponder a combinaciones reales; la representación multicolor se define en F04. Fotografía principal del conjunto preferida por PO; fotos complementarias opcionales, sin espacios ficticios.

## Reglas que pasan a F03-05
Código/slug únicos incluyendo retirados, campos completos para publicar, borradores incompletos permitidos y excluidos del artefacto público, retirados históricos sin cotización específica. Orden ascendente y desempate por código. No exigir tres fotos. Tamaño inicial 10–15 ofertas reales; carga 12 y lotes de 12 conforme F02. Validar atributos explícitos y consistencia de código sin depender de descifrarlo; política de excepciones y formato de datos pendientes. No generar productos por producto cartesiano. Búsqueda y relacionados según F02. El sitio debe crecer sin modificar plantillas.

## Ratificación propuesta
D01: una unidad Product por oferta pública, surtidos independientes, colores de básicos y combinaciones de diseño agrupados; precisa RF-03/04/05.
D02: dos identificadores estables code y slug, sin UUID ni registro de programas de máquina.
D03: vocabularios mínimos, tres filtros, sin categorías adicionales.
D04: 13 grupos, fotos y colores como valores dependientes, tallas infantiles derivadas, estado interno según F02.
D05: catálogo web representativo, catálogo comercial exhaustivo aparte, sin generación automática ni gestión de stock.
CC-01 independiente: contenido de fabricación personalizada en Mayoristas con CTA existente, sin nuevo flujo ni mínimo público hasta confirmación. Requiere aprobación expresa; no forma parte automática del modelo.

## Pendientes no bloqueantes del conceptual
Verificar un conjunto real y su código, confirmar sufijos con guion y C6, recopilar muestra real en F03-06; tono digital y composición visual en F04; selección y fotos de lanzamiento antes de producción. Condiciones de fabricación personalizada antes de anunciarla. F03-05 definirá restricciones y formato lógico; F05 elegirá almacenamiento/arquitectura. No se modificaron documentos originales, repositorio, programas de máquina, dependencias ni skills; no se ejecutaron pruebas.
