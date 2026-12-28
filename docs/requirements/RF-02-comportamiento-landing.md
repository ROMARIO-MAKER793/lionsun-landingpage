# RF-02 — Comportamiento funcional de la landing

- Proyecto: LionsunLandingV2 (`landingLionsun`)
- Versión: 1.0 | Fecha de consolidación: 21/12/2026
- Estado: seis decisiones principales aprobadas por el propietario; implementación y validación pendientes.
- Referencias: Design Master V1, RF-01 y auditoría FASE 00 del 18/12/2026.
- Ubicación propuesta: `docs/requirements/RF-02-comportamiento-landing.md`.

## 1. Objetivo y alcance

Presentar la marca, facilitar la exploración del catálogo, demostrar la fabricación propia y generar consultas mayoristas por WhatsApp. Priorizar una experiencia sencilla, legible, rápida y accesible para compradores adultos, en escritorio y móvil. Mantener los mockups aprobados; no rediseñar ni añadir funcionalidades fuera del MVP.

## 2. Registro de decisiones explícitas

| ID | Decisión del propietario | Valor aprobado |
|---|---|---|
| D02-01 | Hero | Entrada breve, aproximadamente 1 segundo (`short`) |
| D02-02 | Colecciones | Controles solo con desplazamiento real (`overflow`) |
| D02-03 | Calidad | Manual, con principio y final (`manual`) |
| D02-04 | Video | Reproducción manual (`manual`) |
| D02-05 | Miniaturas | Capítulos interactivos del mismo video (`chapters`) |
| D02-06 | Footer | Un acordeón abierto a la vez, Contacto abierto inicialmente (`contact`) |

D02-04 sustituye la propuesta anterior de autoplay al entrar en viewport. No iniciar reproducción por visibilidad, scroll o carga de página. Las reglas detalladas siguientes consolidan la propuesta previa; los detalles técnicos adicionales se identifican como candidatos, no como nuevas decisiones explícitas del propietario.

## 3. Especificación funcional

### RF-02.01 — Hero (Cinematic Balance A.3)

- Explorar catálogo / Conoce nuestros productos: acceso al catálogo completo.
- Cotizar por mayor / Solicitar cotización: acceso a WhatsApp con contexto mayorista (mensaje y número en RF-05).
- Descubre más: navegación a Colecciones, respetando el navbar fijo de RF-01.
- Fotografía y beneficios informativos, sin interacción obligatoria.
- Entrada cinematográfica breve (~1 s), sin pantalla de carga artificial ni bloqueo de navegación. Mantener fotografía principal prioritaria y texto esencial visible si falla JavaScript. Sin párrafo largo en móvil conforme al diseño aprobado.
- Candidato técnico: CSS transform/opacity; tiempos por elemento pendientes de sistema de movimiento. No retrasar artificialmente la imagen LCP.

### RF-02.02 — Colecciones (Cinematic Editorial Gallery V2)

- Orden: Varón, Dama, Niños. Tarjeta completa enlaza al catálogo filtrado; Ver todas las colecciones abre catálogo completo. Rutas exactas pendientes de RF-03 y arquitectura.
- Escritorio: tres tarjetas simultáneas cuando quepan. Móvil: desplazamiento horizontal manual, una principal y parte de la siguiente.
- Mostrar flechas, contador y progreso únicamente si existe desplazamiento real; actualizar su estado al desplazar o redimensionar. Sin autoplay.
- Candidato: deshabilitar controles en límites, sincronizar indicador con posición real y utilizar scroll nativo con CSS scroll-snap si procede. No capturar el scroll vertical.
- Si no existe desbordamiento, ocultar el conjunto de controles aunque figure en el mockup. Esta adaptación funcional está aprobada.

### RF-02.03 — Calidad (Product Anatomy Experience V1)

- Cuatro escenas, una activa; iniciar en 01/04. Cambiar conjuntamente imagen, título, descripción, indicadores y puntos técnicos.
- Navegación manual mediante flechas, indicadores y swipe en móvil; sin autoplay ni navegación circular. Deshabilitar anterior en primera y siguiente en última.
- Puntos técnicos informativos, no botones en MVP. No impedir desplazamiento vertical.
- Candidato técnico: estado local `activeScene`, sin framework adicional por defecto; transición breve y alternativa sin movimiento.
- Escena 03/04: Talón y puntera, según referencia visual. Textos, imágenes y características de las cuatro escenas requieren confirmación comercial; no inventar materiales ni prestaciones.

### RF-02.04 — Fabricación (Cinematic Film V1.1)

- Un video con portada, CTA Ver nuestra historia, controles de reproducción y cuatro miniaturas de capítulos (hilo, tejido, acabados, preparación/embolsado; denominaciones finales pendientes del material real).
- Reproducción exclusivamente por acción del visitante. Las miniaturas navegan al punto temporal del mismo video, no a cuatro archivos distintos.
- Propuesta de detalle: seleccionar un capítulo cambia la posición y conserva el estado previo de reproducción; si aún no estaba reproduciendo, queda listo para iniciar manualmente. Ratificar este comportamiento antes de implementar.
- Candidatos técnicos: elemento HTML video, poster, carga diferida, currentTime, controles nativos; gestionar errores de carga y evitar reproducción fuera de vista o pestaña oculta, sin reanudar automáticamente. Definir subtítulos/transcripción según audio final.
- Pendientes: grabación real, edición, tiempos de capítulos, portada, formatos y presupuesto de transferencia. No publicar video ficticio ni controles que no funcionen.

### RF-02.05 — Mayoristas (Business Growth V1)

- Beneficios informativos: compra por docena, variedad de modelos, atención directa; validar afirmaciones con el propietario.
- CTA Cotizar por WhatsApp abre consulta mayorista. Configuración y mensaje definitivos en RF-05.
- Sin formulario de cotización, carrito, cuentas ni pagos en el MVP.

### RF-02.06 — Footer (Minimal Brand Signature)

- Escritorio: grupos de enlaces visibles. Móvil: Explora, Negocios y Contacto mediante acordeones; Contacto abierto al inicio; máximo uno abierto, permitiendo cerrar el activo.
- Explora: inicio, colecciones, calidad y fabricación. Negocios: mayoristas, catálogo y cotizaciones. Contacto: WhatsApp, Lima, Perú y envíos a todo el Perú (validar información comercial).
- Redes y enlaces legales solo cuando existan destinos oficiales; no usar enlaces ficticios. Flecha de retorno al inicio de la página actual, no necesariamente a la landing.
- Mantener footer móvil compacto y negro según referencias; resolver diferencias entre montaje largo y referencia independiente mediante especificación UI/UX, sin reinterpretar el diseño.
- Candidatos técnicos: controles semánticos, estado expandido accesible, foco visible, teclado y transición ligera.

## 4. Requisitos transversales y excepciones

- Respetar RF-01: navbar fijo, menú superpuesto y WhatsApp global; no duplicar widgets flotantes por sección. Buscador solo en catálogo.
- Movimiento reducido: eliminar movimiento no esencial; conservar todos los contenidos y acciones.
- Sin JavaScript: contenido esencial y enlaces comerciales disponibles; definir alternativas para galerías, capítulos y acordeones antes de implementar.
- No introducir desbordamiento horizontal del documento; no cubrir controles con WhatsApp o navbar.
- Optimizar imágenes por dispositivo; reservar dimensiones; no descargar video completo en entrada. Medir rendimiento posteriormente; no prometer puntuaciones sin pruebas.
- No publicar imágenes, testimonios o características provisionales como evidencia real de fabricación.
- No instalar dependencias ni elegir GSAP en esta fase. No modificar repositorio, Git o despliegue.

## 5. Criterios de aceptación candidatos (pendientes de ejecución)

| ID | Verificación esperada |
|---|---|
| CA-02.01 | Hero ofrece dos acciones comerciales funcionales y Descubre más llega a Colecciones sin quedar oculto por navbar. |
| CA-02.02 | Entrada breve sin bloquear interacción ni ocultar contenido esencial; movimiento reducido funciona. |
| CA-02.03 | Cada colección abre el catálogo con la clasificación correcta; enlace general abre todos los productos. |
| CA-02.04 | Cuando caben las tres colecciones, no existen controles de desplazamiento decorativos. |
| CA-02.05 | Con desbordamiento, swipe/flechas/indicadores funcionan y se sincronizan al cambiar tamaño; no hay autoplay. |
| CA-02.06 | Calidad inicia 01/04, permite recorrer las cuatro escenas manualmente y sincroniza imagen, texto e indicadores. |
| CA-02.07 | Calidad no vuelve circularmente al inicio; controles de límite no realizan acciones inválidas. |
| CA-02.08 | Video no reproduce al cargar ni entrar en viewport; usuario puede iniciar, pausar y controlar reproducción. |
| CA-02.09 | Las cuatro miniaturas apuntan a capítulos válidos del mismo video, según tiempos confirmados. |
| CA-02.10 | Si falla el video, se muestra alternativa comprensible y el resto de la página funciona. |
| CA-02.11 | CTA mayorista abre WhatsApp con el contexto definido en RF-05. |
| CA-02.12 | Footer escritorio muestra grupos; móvil abre Contacto inicialmente y admite máximo un grupo abierto. |
| CA-02.13 | Enlaces de redes/legales inexistentes no se muestran; retorno superior funciona en la página actual. |
| CA-02.14 | Controles accesibles por teclado y tacto, con foco visible y nombres comprensibles; no se bloquea scroll vertical. |
| CA-02.15 | No hay desbordamiento del documento, solapamiento de CTA ni duplicación del botón flotante en resoluciones de prueba. |

## 6. Dependencias y pendientes

RF-01 (navegación global); RF-03 (catálogo y filtros); RF-05 (contacto y mensajes); RF-06 (estados especiales); RF-07 (gestión de contenido); Design System, Motion System, arquitectura, SEO/rendimiento/accesibilidad y estrategia de pruebas. Confirmar textos y activos reales, enlaces oficiales, exactitud de escenas y estados de capítulos. El material visual aprobado es referencia de diseño, no prueba de funcionamiento.

## 7. Skills candidatas

- 001 `responsive-interaction-validation` (RF-01): resoluciones, teclado, foco, tacto, estados y movimiento reducido.
- 002 `accessible-content-gallery` (RF-02): patrones de galerías, navegación manual, swipe, límites, indicadores, teclado y fallback. Reutilizable para Colecciones, Calidad, galería de ficha y relacionados. No implica compartir código obligatoriamente.

Ambas identificadas, no creadas. Definir patrón técnico y estrategia de pruebas antes de formalizar skills.

## 8. Cierre y trazabilidad

Decisiones principales RF-02 aprobadas y documentadas. Criterios de aceptación candidatos, no ejecutados. No hay implementación, instalación, commit, push ni despliegue autorizado. Siguiente bloque: RF-03 — Catálogo comercial. Mantener registro de cualquier cambio posterior aprobado por el propietario.
