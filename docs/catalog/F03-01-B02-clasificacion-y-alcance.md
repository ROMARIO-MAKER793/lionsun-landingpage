# F03-01 / B02 — Clasificación comercial y alcance de publicación

Versión 1.0 — 22/12/2026. Levantamiento comercial; no implementación.

## Evidencia confirmada por el PO
- Público comercial: varón, dama y niños. No añadir unisex como categoría; el uso físico no restringe la clasificación comercial. Cartón varón azulino, dama fucsia.
- Tipo principal: talonera y tobillera. Las medias largas tienen producción reducida; no se confirma fabricación de invisibles. Escolares es una denominación de básicos infantiles.
- Tejido: felpa y delgado. El PO confirma las doce combinaciones de los tres públicos, dos tipos y dos tejidos. Esto no confirma que cada presentación exista en todas las familias.
- Diferencia física: altura de puño y pierna. Parámetros orientativos de fabricación relatados: talonera 22/20/190 y tobillera 70/60/190 (puño/pierna/pie); unidades no confirmadas. Excluir del esquema web.
- Dentro de una familia básica cambia el color del algodón, no la construcción. Deportivo y casual son denominaciones descriptivas, no filtros. Malla, coquitos y detalles se pueden apreciar en fotos complementarias o descripción; no requieren campos propios.
- Adultos sin tallas públicas; niños: 2–5, 6–9, 10–13, informativas. No SKU adicional por talla.
- Básicos agrupados por familia; tricolor y C6 con visibilidad propia según B01; diseños vendidos en conjuntos de seis combinaciones, dos pares de cada una.
- Nueva precisión sobre fabricación: el PO describe numeraciones individuales de diseños en grupos 1–6, 7–12, etc.; dentro de cada grupo cambian colores de rayas y entre grupos puede cambiar la construcción visual (p. ej. elástico central). La transcripción TA1 T1 no se considera un código definitivo. No equiparar automáticamente numeración individual de fabricación con código público del conjunto. No asumir que todos los grupos son consecutivos ni que se pueden deducir por fórmula.
- No existen actualmente diseños reservados a un cliente fijo según el PO. No implica autorización automática de publicar futuros diseños personalizados.
- Cualquier mayorista puede consultar fabricación personalizada; precio superior y mínimo aproximado de diez docenas, no ratificado como política pública.

## Alcance comercial
La web es un escaparate representativo y canal de contacto; el catálogo comercial complementario, elaborado aparte, mostrará referencias y colores individuales y servirá para concretar pedidos. No añadir generación automática de ese catálogo, inventario, configurador o cotizador al MVP.
Lanzamiento objetivo: unos 10–15 registros públicos representativos, con fotos y datos reales; no es un límite técnico ni una cuota rígida. Crecimiento incremental desde el repositorio, sin cambiar plantillas. Mantener filtros de público, tipo y tejido, orden comercial, WhatsApp contextual y carga de 12 más lotes según RF-03.

## Datos mínimos ratificados en conversación
Código público, nombre, público, tipo, tejido, presentación, colores/combinaciones, tallas infantiles informativas, descripción breve, fotografías (1–3), estado interno, orden comercial, slug. El PO expresa duda sobre la necesidad de estado; conservarlo como recomendación interna coherente con RF-06/07 ya aprobados (borrador/publicado/retirado), no mostrarlo como campo comercial ordinario. Modelo lógico y almacenamiento pendientes.

## Precisiones propuestas para ratificar sin ampliar el alcance
- Una ficha por conjunto comercial de diseño; identificarla con un código público estable asignado por el PO, distinto del código de cada combinación de fabricación si es necesario. No registrar todas las referencias de fabricación en la web ni derivar códigos automáticamente de grupos de seis.
- Colores informativos: distinguir colores elegibles de básicos frente a combinaciones inseparables de surtidos/diseños. No implementar selección.
- Mantener medias largas fuera del lanzamiento inicial y no ampliar taxonomías sin necesidad comercial.
- Solicitud de cambio candidata CC-01: mencionar fabricación personalizada en Mayoristas con el CTA WhatsApp existente; sin formulario, nueva ruta ni precio/mínimo público. Requiere ratificación del texto y alcance; no modifica por sí sola F02.

## Pendientes mínimos
1. Confirmar código público de conjunto de diseño, verificando un ejemplo real y evitando colisiones con referencias de fabricación.
2. Recopilar una muestra pequeña de productos reales para validar el modelo y, posteriormente, los 10–15 de lanzamiento.
3. Confirmar contenido de fotos y condiciones de fabricación personalizada antes de publicar; no bloquear diseño conceptual por falta de inventario completo.
4. B01: confirmar formato final de sufijos TRI/C6 y reparto C6 si se pretende informar cantidades.

## Criterio de cierre del levantamiento
Suficiente información para avanzar a identidad y clasificación del modelo de datos, sin repetir entrevistas sobre asuntos resueltos. Los ocho bloques de entrevista pueden consolidarse en conjunto; dudas puntuales se resuelven con ejemplos reales en F03-02 a F03-06. No se modificaron RF originales, código, repositorio ni programas de máquinas.
