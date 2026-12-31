# F11-B07-C — Refinamiento aprobado del detalle de producto

El PO aprueba la composición desktop y mobile y autoriza su consolidación local en `feat/landing-v2`, sin push. Base: `df70316814c6758b0aea02004fc9b369b24d8818`.

## Decisiones visuales aprobadas

- Retorno al catálogo mediante cápsula editorial marfil, chevron izquierdo, hover y foco visible; se conserva el retorno contextual existente.
- Imagen principal completa, sin editar el recurso: proporciones 4:5 desktop y 3:4 mobile, tamaño desktop limitado y bloque editorial elevado. Los relacionados comienzan dentro de la primera pantalla a 1440 × 900.
- Colores con nombres visibles: seis columnas en desktop amplio y tres en mobile. Acero `#849EAD` y Charcoal `#34383D` se aplican solo a la presentación provisional en desarrollo; no cambian los datos comerciales ni las muestras del catálogo general.
- CTA de WhatsApp verde `#087A36`, icono, hover y foco; destino y mensaje existentes conservados.
- Ampliar imagen permanece sobre la foto, con fondo azul grisáceo `#E0E9EE` y separación inferior/derecha de 24 px desktop y 12 px mobile.
- Visor centrado con overlay oscuro, cierre visible en rojo sobrio `#93343A`, Escape y clic exterior. Conserva bloqueo/restauración de scroll, foco inicial y restitución del foco.
- Relacionados: información alineada para títulos de hasta dos líneas; tarjetas desktop de hasta 18 rem y fotos 3:4, sin alterar la tarjeta del catálogo general. Navegación Anterior/Siguiente centrada en mobile.
- El menú mobile se recupera al contener las etiquetas accesibles absolutas dentro de los relacionados, evitando el desbordamiento que desplazaba el header. No se modifica el header compartido.

## Alcance y evidencia

Implementación limitada a `ProductDetail.astro` y `ProductGallery.astro`, más este registro. Se conservan fotografías, catálogo general, Calidad, paleta global, arquitectura de datos y cambios previamente aprobados.

Se reutilizan las revisiones visuales y funcionales aprobadas de las intervenciones anteriores: desktop 1440 × 900; mobile 390 × 844 y 360 × 800 para el refinamiento inicial, y 390 × 844 para el pulido final. No se generan nuevas capturas ni se repiten auditorías visuales.

Validación técnica de consolidación, una vez y en orden: `pnpm.cmd exec astro check`, `pnpm.cmd exec tsc --noEmit`, `pnpm.cmd run build`, `git diff --check`. El resultado ejecutado y el hash exacto se entregan en el informe de cierre; esta nota no acredita conformidad WCAG global ni publicación comercial.

Se preservan los pendientes comerciales y de accesibilidad documentados en `F11-B06-B07-continuidad.md`. No se inicia B08 ni se autoriza merge, despliegue o publicación remota.
