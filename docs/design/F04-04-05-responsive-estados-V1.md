# F04-04 / F04-05 — Responsive, estados e interacciones visuales V1
Fecha: 22/12/2026. Estado: propuesta para ratificación. V01–V04 y C01–C04 ratificados por el PO. CC-01 pendiente, fuera de esta propuesta.

## 1. Fuentes y precedencia
F02-especificacion-funcional-maestra-V1.0.md (RF01–RF07 y resoluciones A01–A15), F03 modelo lógico ratificado, F04-01-02 y F04-03. Design Master V1 conserva dirección artística; los comportamientos ratificados prevalecen sobre controles obsoletos. No se realiza una nueva inspección gráfica ni implementación en esta ronda. Falta original independiente de detalle móvil; se conservan sus reglas aprobadas. Los umbrales numéricos de este documento son candidatos, no mediciones de navegador.

## 2. Responsive: reglas de composición
Mobile first, ancho fluido, sin altura fija para texto, sin escalado global del mockup. Breakpoints candidatos en px CSS: compacto hasta 639; intermedio 640–1023; amplio desde 1024; referencia editorial 1440. No detectar dispositivo por agente de usuario; cambiar composición por espacio disponible. Header completo y detalle en dos columnas solo si caben sin comprimir contenido; si no, mantener variante compacta. Margen 16–20 móvil, 24–32 intermedio, hasta 80 a 1440; máximo de contenido ordinario 1280. Hero y escenas a sangre pueden ocupar todo el ancho. Respetar safe areas, scroll vertical y anclas debajo de header fijo.

| Elemento | Compacto | Intermedio | Amplio |
|---|---|---|---|
| Header | Logo y menú superpuesto | Menú compacto mientras no quepan enlaces | Navegación completa si cabe |
| Hero | Composición móvil aprobada, CTA legibles | Ajustar encuadre y texto sin tapar rostros/producto | Composición editorial A.3 |
| Colecciones | Carrusel manual, siguiente parcial si desborda | 2–3 visibles según espacio | Tres visibles, sin controles si caben |
| Calidad | Una escena, swipe manual | Una escena adaptada | Una escena editorial, indicadores sincronizados |
| Fabricación | Video y capítulos debajo | Video y capítulos según espacio | Video editorial con cuatro capítulos |
| Mayoristas | Composición apilada | Apilada o lateral si cabe | Composición aprobada blanco/azul |
| Catálogo | 2 columnas por defecto; 1 si insuficiente | 2–3 columnas | 3 columnas de referencia |
| Detalle | Galería 3:4 y datos debajo | Apilado hasta disponer de ancho útil | Galería 4:5 y datos al lado, 600×750 y gap 100 a referencia 1440 |
| Relacionados | Desplazamiento manual horizontal | 2–3 visibles según espacio | Hasta 3 visibles |
| Footer | Negro compacto, acordeones | Acordeones mientras no quepan grupos | Original, grupos visibles |

Catálogo 12 iniciales +12, independientemente de columnas. Mantener nombres y códigos completos, permitir reflujo de muestras y controles. No scroll horizontal de documento; carruseles son áreas locales. Imágenes de catálogo y relacionados 3:4, radio 4 px; detalle mobile 3:4, desktop 4:5, sin deformación. Recorte solo si conserva producto; encuadres específicos en F04-06. No forzar hero 100vh ni esconder CTA al aumentar tamaño de texto. Flotante 56 px candidato, zona táctil >=44, borde seguro, no superposición con CTA, filtros, paginación, footer ni foco; reservar espacio o ajustar posición según necesidad, sin duplicar acción. Mantener contenido al rotar o redimensionar; cerrar panel si deja de aplicar, conservar filtros confirmados, descartar borrador; no reiniciar galería ni contexto por resize.

## 3. Estados de interacción
| Estado | Contrato |
|---|---|
| Reposo | Tokens y jerarquía ratificados |
| Hover | Solo si dispositivo lo admite; cambio discreto sin desplazar layout; no información exclusiva |
| Foco teclado | Contorno visible contrastado, candidato 2 px con separación 2 px, no recortado ni tapado por header/flotante |
| Activo/pulsado | Feedback inmediato sin depender de animación |
| Seleccionado | Texto/indicador además del color, estado accesible |
| Deshabilitado | No activable; flecha en límite reconocible, sin opacidad que impida comprenderla |
| Espera real | Indicador local solo si hay operación pendiente, sin skeleton global, sin retraso artificial |

Enlaces para destinos; botones para acciones. Área táctil objetivo 44×44 CSS px. Sin hover obligatorio, sin scroll hijack ni reproducción automática de video/carruseles. No desplazar layout con hover/foco. Movimiento reducido elimina desplazamientos decorativos, mantiene contenido visible y feedback funcional; duraciones/easing F06. Contraste objetivo 4.5:1 texto normal y 3:1 controles relevantes; verificación F07.

## 4. Estados por experiencia
- Header: menú no modal superpuesto, cerrar al elegir, fuera, Escape o cambio a modo amplio; devolver foco cuando corresponde, nunca ocultar foco bajo overlay. Lupa solo catálogo. Alternativa móvil sin JS.
- Catálogo: búsqueda y filtros combinados, desktop inmediato; accesos rápidos de público en mobile aplican directamente fuera del panel; panel inferior modal conserva borrador separado, aplicar confirma, cancelar/escape/fuera descarta. Limpiar panel afecta borrador; limpiar búsqueda conserva filtros; limpiar filtros conserva búsqueda; ver todos elimina ambos. Cambiar criterios reinicia 12; cargar más preserva posición y anuncia cantidad sin mover foco arbitrariamente; si botón desaparece, foco a destino lógico. Regreso contextual conserva búsqueda, filtros, cantidad, scroll y contexto a través de relacionados. Nueva entrada navbar general; colección aplica público.
- Galerías: una foto sin navegación, varias manuales y limitadas; visor solo fotografía real, conserva índice/foco al cerrar. Controles solo si corresponden. Calidad cuatro escenas manuales desde 01; puntos informativos, sincronización de texto/imagen/indicadores. Colecciones/relacionados sin controles si no desbordan. Swipe no sustituye controles accesibles ni impide scroll vertical.
- Fabricación: video manual, capítulos conservan estado previo de reproducción; si falla, portada/fotos y reintento manual, capítulos desactivados. Si no existe video, alternativa estática real sin play ficticio.
- Footer móvil: Contacto inicialmente abierto, máximo un grupo, se pueden cerrar todos. Desktop grupos visibles. Enlaces reales y vuelta arriba de página actual.
- Modales (visor/filtros): foco inicial adecuado, fondo inerte, Escape y cierre visible, restaurar foco; impedir scroll de fondo sin perder posición; flotante oculto y no enfocable. No aplicar patrón modal al menú no modal. No abrir modales simultáneos.

## 5. Estados especiales y microcopy candidato
| Caso | Mensaje candidato | Acción |
|---|---|---|
| Sin coincidencias | No encontramos modelos con estos criterios. | Limpiar búsqueda / filtros / Ver todos, según criterios activos |
| Catálogo vacío | Nuestro catálogo se está preparando. | Consultar por WhatsApp (general) |
| Retirado | Este modelo ya no forma parte de nuestro catálogo actual. | Explorar alternativas o catálogo; flotante general, sin cotización específica |
| 404 | No encontramos esta página. | Ir al catálogo / Volver al inicio; contacto general; HTTP 404 real |
| Imagen falla | Imagen no disponible. | Respaldo de marca no ampliable; texto si respaldo falla; mantener datos/contacto |
| Video falla | No pudimos reproducir el video. | Reintentar; fotos reales; capítulos inactivos |

No confundir ausencia de coincidencias con catálogo vacío. Borradores no públicos, 404 para ruta directa. Retirado histórico HTTP 200. Parámetros inválidos ignoran solo incorrectos. No mostrar imágenes pendientes, precios ni stock ficticio. No exigir JavaScript para contenido, rutas, contacto y acceso básico a todos los publicados; filtros/visor/motion pueden degradarse. Reservar proporciones de imágenes para evitar saltos; no esconder contenido a la espera de animación. Analítica no bloquea contacto.

## 6. Matriz candidata de revisión (no ejecutada)
320, 360, 390, 430, 639/640, 768, 1023/1024, 1280, 1440 y 1920 px; retrato y paisaje relevante. Probar especialmente clipping del hero en 1024/1280 detectado en F00, nombres largos, zoom 200%, reflujo equivalente a 320 px, navegación teclado, touch, movimiento reducido, una/tres fotos, cero/12/13/15 productos, filtros sin coincidencias, retorno contextual, falla imagen/video, sin JS, modal y flotante, footer y links. No declarar conformidad ni métricas sin pruebas reales. F07 define presupuestos y validación técnica; F10 matriz trazable a CA originales.

## 7. Ratificación
R01 composición responsive y umbrales candidatos; R02 catálogo y detalle, preservación de contexto; R03 estados y feedback accesibles; R04 estados especiales y resiliencia. No cambios de alcance, repositorio, CSS, dependencias ni skills. CC-01 pendiente. Próximo F04-06 fotografía y recursos: encuadres, proporciones, recursos oficiales, respaldo y faltantes.
