# F03-05 — Modelo lógico y restricciones V1
Fecha: 22/12/2026. Estado: propuesta para ratificación. Sin implementación.

## 1. Base aprobada
El PO ratificó D01–D05 de F03-02-04: Product por oferta pública, código y slug estables, tres filtros, trece grupos de información (tallas derivadas), web representativa de 10–15 productos y catálogo comercial separado. CC-01 sigue pendiente. Este documento complementa F02 maestra, RF-03/04/05/06/07, F03-01 B01/B02 y F03-02-04. No modifica los originales ni autoriza implementación.

## 2. Contrato lógico candidato
Doce campos persistidos y un grupo derivado (sizes). No se decide aún JSON, YAML, TypeScript, biblioteca de esquemas ni estructura de archivos; F05 arquitectura.

| Campo | Tipo lógico | Restricción para publicado/retirado |
|---|---|---|
| code | texto | único, no vacío, mayúsculas, estable |
| slug | texto | único, minúsculas ASCII, segmentos alfanuméricos separados por guion, estable |
| name | texto | no vacío, descriptivo |
| audience | enum | varon, dama, ninos |
| type | enum | talonera, tobillera |
| fabric | enum | felpa, delgado |
| presentation | enum | basico, tricolor, surtido6, diseno |
| colors | lista de objetos | nombres reales, sin duplicados ambiguos; mínimo uno |
| description | texto | breve, verificable, no vacío |
| images | lista de objetos | 1–3, primera principal, referencias existentes, sin duplicados |
| status | enum | draft, published, retired |
| order | entero | no negativo, ascendente; empate por code |
| sizes | lista derivada | ninos: 2–5, 6–9, 10–13; adultos: no mostrar |

Color candidato: label (texto no vacío) y swatches (lista de 1 o más colores #RRGGBB, sin duplicados dentro de la lista). Permite color entero y combinación sin crear variantes ni SKU. No asumir que los diseños usan la paleta básica. Tonos y forma visual de indicadores en F04. Cada objeto representa una opción de color del básico o componente del surtido; no representa stock ni selección. Foto: src (referencia local a recurso autorizado), alt (texto descriptivo no vacío). Dimensiones/optimización verificadas en pipeline posterior; sin deformar. No añadir timestamps, UUID, metadatos de máquina, precios o inventario. Orden de listas explícito.

## 3. Identidad y coherencia
Convención candidata: prefijo TA|TO + D opcional (delgado) + 1|2|3 + sufijo B, B-TRI, B-C6 o D seguido de entero positivo sin ceros iniciales. Ejemplo TA1B, TAD1B, TO3B-TRI, TA1D1. Los guiones TRI/C6 y el código real de conjuntos se verificarán F03-06; no convertir la convención en bloqueo definitivo antes de ratificar esos casos. Comparar código con atributos explícitos; no inferir clasificación en ejecución. No autogenerar ofertas a partir de combinaciones teóricas. Una referencia de color TA1B1 no es un producto público. Excepciones históricas documentadas y autorizadas, no aceptar silenciosamente discrepancias. Reservar código/slug incluso tras retiro o cambio excepcional; registro histórico mínimo, mecanismo técnico en F05. Duplicados se comparan después de normalizar espacios/caso para detectarlos, no corregir silenciosamente.

## 4. Reglas de presentación
- Básico: colores que se venden individualmente, únicamente colores reales de la familia; hasta seis básicos del estándar actual, no obligar a ofrecer todos. Orden canónico 1 blanco, 2 plomo, 3 negro, 4 azul noche, 5 charcoal, 6 acero.
- TRI: exactamente blanco, plomo, negro (4 pares de cada uno).
- C6: exactamente seis colores básicos; reparto de pares pendiente, no guardar cantidades ni publicarlas como hecho.
- Diseño: seis combinaciones reales del conjunto, no seis opciones de compra; dos pares por combinación. Etiquetas distinguibles incluso si comparten color base. No fabricar etiquetas o muestras ficticias.
- La presentación controla el significado de la lista, no añade filtros ni selectores. Mostrar nombres accesibles; ficha con nombres visibles. Los conteos son reglas comerciales, no módulo de empaques. Fotografía principal del conjunto preferida para diseño; criterio visual F04.

## 5. Integridad por estado
Draft: status válido obligatorio; demás campos pueden faltar mientras se prepara. Si code/slug se asignan, deben ser válidos y únicos; ningún borrador ni sus recursos privados en artefacto público. Si hay valores presentes inválidos, registrar error de datos del borrador; no bloquear publicación de otros modelos salvo integridad global/privacidad comprometida. Borrador nunca publicado puede eliminarse. Published: validar todos los campos y referencias; disponible en catálogo, búsqueda, relacionados y cotización. Retired: conservar identidad, contenido y fotografía histórica válida; sin listado ni cotización específica, ficha HTTP 200 y flotante general. No eliminar registros históricos ni volver ordinariamente a draft. Reactivar mismo modelo previa revalidación y aprobación. Si el histórico carece de recurso declarado, reparar o autorizar una sustitución histórica veraz antes de publicar; no tratar respaldo runtime como foto real. Borrador/inexistente 404.

## 6. Quality Gate y comportamiento derivado
Bloquear salida por identidad duplicada/reservada, datos obligatorios publicados/históricos inválidos, recursos declarados inexistentes, incoherencia comercial confirmada, exposición de borradores o errores críticos. Permitir borradores incompletos, 1–2 fotos válidas, orden empatado y cero relacionados. Verificación humana de exactitud comercial, fotografía, colores, destinatario WhatsApp y aprobación de revisión exacta; no confundir con validación de esquema. Mantener reglas globales F02 (número oficial, rutas, build, aprobación). Filtrar publicados antes de búsqueda/relacionados, ordenar por order y code, 12 iniciales y +12; buscar nombre/código/público/tipo/tejido. Ficha y WhatsApp usan el mismo registro público. Tallas derivadas no persistidas. No JS: acceso básico a todos los publicados. Implementación de rutas, serialización pública mínima y validadores en F05/F07/F10.

## 7. Casos candidatos para F03-06 (no ejecutados)
| ID | Caso | Resultado esperado |
|---|---|---|
| ML01 | Básico con una foto y colores reales | Aceptar |
| ML02 | Tricolor con blanco/plomo/negro | Aceptar |
| ML03 | C6 con cinco colores | Rechazar publicación |
| ML04 | Diseño con seis combinaciones verificadas | Aceptar si código validado |
| ML05 | Niño sin sizes persistido | Derivar tres tallas |
| ML06 | Adulto | No mostrar tallas |
| ML07 | Código duplicado con retirado | Bloquear |
| ML08 | Slug duplicado con borrador asignado | Bloquear |
| ML09 | Código TA1B con fabric delgado | Rechazar, salvo excepción autorizada documentada |
| ML10 | Borrador incompleto sin código | Permitir internamente, excluir salida |
| ML11 | Publicado sin foto | Bloquear |
| ML12 | Foto complementaria declarada ausente | Bloquear |
| ML13 | Una foto válida, complementarias no declaradas | Aceptar |
| ML14 | Dos productos con mismo order | Aceptar, desempatar por code |
| ML15 | Retirado | Ficha histórica, no candidato ni CTA específico |
| ML16 | Diseño con combinaciones ficticias | No aprobar publicación |

## 8. Ratificación solicitada
L01: doce campos persistidos y tallas derivadas; objetos mínimos de color y foto.
L02: reglas de identidad, unicidad histórica, vocabularios y consistencia; formato de códigos de conjuntos/sufijos sujeto a muestra real.
L03: composición comercial de listas y ausencia de SKU/stock/selectores.
L04: validación por estado, Quality Gate, orden y comportamiento derivado de F02.

## 9. Límites y siguiente paso
F03-06 requiere muestra pequeña real (básico, TRI o C6, diseño, infantil; pueden solaparse); no exige fotografiar los 15 productos iniciales ahora. Verificar código público de conjunto, guiones y etiquetas/colores reales. Si no hay fotos aún, casos quedan como borradores. No hay validadores ejecutados, cambios de repositorio, dependencias, skills ni autorización de publicación. CC-01 pendiente de fase visual.
