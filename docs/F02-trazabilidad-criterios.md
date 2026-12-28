# F02 — Índice de trazabilidad de criterios originales

151 criterios candidatos extraídos literalmente de los RF V1.0. Los bloques indicados son dependencias a nivel de RF, no mapeos de cobertura individual. Aplicar la especificación maestra y resoluciones si un criterio original contiene una propuesta superada. No son pruebas ejecutadas. F10 deberá consolidar duplicados, precisar casos y añadir verificaciones de resoluciones no cubiertas.

## RF-01 — [RF-01-navegacion-global.md](requirements/RF-01-navegacion-global.md)
Bloques relacionados: P3, P6. Criterios: 12.

| ID original | Escenario | Resultado esperado |
|---|---|---|
| CA-01.01 | Navegar desde landing, catálogo y detalle. | Los cinco destinos principales están disponibles; logo vuelve al inicio. |
| CA-01.02 | Desplazarse hacia arriba y abajo en las tres páginas. | Navbar visible, compacto, legible y sin ocultar contenido relevante. |
| CA-01.03 | Abrir/cerrar hamburguesa repetidamente. | Panel superpuesto; página conserva su posición y no hay salto de layout; icono y estado coinciden. |
| CA-01.04 | Elegir opción del menú, pulsar fuera o Escape. | Panel se cierra; navegación correcta si corresponde; foco restaurado o dirigido apropiadamente. |
| CA-01.05 | Tabular con menú cerrado/abierto. | Solo controles visibles reciben foco, orden lógico y foco visible. |
| CA-01.06 | Cambiar viewport con menú abierto. | Estado se adapta sin enlaces ocultos enfocados ni panel residual. |
| CA-01.07 | Abrir landing, catálogo y detalle en desktop/móvil. | Buscador presente exclusivamente en catálogo. |
| CA-01.08 | Activar WhatsApp flotante y enlace móvil. | Ambos usan configuración comercial válida y flujo RF-05; no hay duplicación de botones flotantes. |
| CA-01.09 | Navegar a Calidad/Fabricación/Mayoristas desde catálogo y detalle; abrir URL con ancla. | Se llega a sección correcta sin quedar tapada por navbar. |
| CA-01.10 | Activar movimiento reducido. | Menú y navegación siguen funcionando sin animación innecesaria. |
| CA-01.11 | Probar pantallas estrechas, horizontal y zoom. | Opciones legibles y accesibles; panel ajustable; sin overflow horizontal de página. |
| CA-01.12 | Desactivar JavaScript o simular fallo del script. | Existe alternativa de navegación utilizable, sin controles inertes engañosos. |

## RF-02 — [RF-02-comportamiento-landing.md](requirements/RF-02-comportamiento-landing.md)
Bloques relacionados: P3, P6. Criterios: 15.

| ID original | Escenario | Resultado esperado |
|---|---|---|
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

## RF-03 — [RF-03-catalogo-comercial.md](requirements/RF-03-catalogo-comercial.md)
Bloques relacionados: P1, P2, P5. Criterios: 20.

| ID original | Escenario | Resultado esperado |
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

## RF-04 — [RF-04-detalle-producto.md](requirements/RF-04-detalle-producto.md)
Bloques relacionados: P1, P2, P3, P4, P5. Criterios: 23.

| ID original | Escenario | Resultado esperado |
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

## RF-05 — [RF-05-cotizaciones-whatsapp.md](requirements/RF-05-cotizaciones-whatsapp.md)
Bloques relacionados: P1, P4, P6. Criterios: 23.

| ID original | Escenario | Resultado esperado |
|---|---|---|
| CA05-01 | Cambiar número oficial en configuración | Todos los enlaces y número visible usan el nuevo valor |
| CA05-02 | Pulsar Hero o Mayoristas | Mensaje mayorista |
| CA05-03 | Pulsar contacto del menú móvil | Mensaje mayorista y cierre conforme a RF-01 |
| CA05-04 | Pulsar Footer o flotante en landing | Mensaje general |
| CA05-05 | Pulsar flotante en catálogo filtrado | Mensaje de catálogo sin filtros ni búsqueda |
| CA05-06 | Pulsar CTA o flotante de una ficha | Nombre, código y URL pública del modelo correcto |
| CA05-07 | Navegar a otro producto relacionado | Ambos accesos de ficha actualizan contexto sin datos residuales |
| CA05-08 | Nombre con tildes, ampersand, signos y saltos | El mensaje llega prellenado sin truncamiento ni doble codificación |
| CA05-09 | Abrir enlace en escritorio | Apertura externa según navegador; LIONSUN conserva estado cuando el entorno lo permite |
| CA05-10 | Abrir enlace en móvil | El navegador/sistema gestiona WhatsApp sin redirección automática adicional |
| CA05-11 | Revisar mensaje prellenado | Usuario puede editarlo y decide si enviarlo |
| CA05-12 | Abrir visor o panel modal | Flotante oculto y no enfocable durante el modal; vuelve al cerrar |
| CA05-13 | Revisar tamaños y scroll | Flotante no tapa controles ni contenido crítico |
| CA05-14 | Navegar con teclado | Enlaces identificables y activables; foco visible |
| CA05-15 | Activar contacto con analítica habilitada y autorizada | Un evento por activación con contexto correcto |
| CA05-16 | Repetir clic voluntariamente | Cada activación puede contarse; no presentarla como comprador único |
| CA05-17 | Analítica bloqueada, fallida o no autorizada | Enlace de WhatsApp funciona sin espera |
| CA05-18 | Inspeccionar datos analíticos | Sin texto de mensaje, teléfono del comprador, filtros ni URL externa con payload |
| CA05-19 | Deshabilitar JavaScript | Enlaces HTML de contacto disponibles siguen funcionando |
| CA05-20 | WhatsApp sin sesión, sin aplicación o sin conexión | No prometer éxito; número oficial accesible en Footer |
| CA05-21 | Correo no confirmado | No se muestra correo ficticio |
| CA05-22 | Configuración de producción inválida | No liberar enlaces inválidos; validación de publicación propuesta |
| CA05-23 | Revisar métricas e interfaz | Clics etiquetados como intención de contacto, no como ventas |

## RF-06 — [RF-06-estados-especiales-errores.md](requirements/RF-06-estados-especiales-errores.md)
Bloques relacionados: P1, P2, P3, P4. Criterios: 30.

| ID original | Escenario | Resultado esperado |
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

## RF-07 — [RF-07-gestion-productos-contenido.md](requirements/RF-07-gestion-productos-contenido.md)
Bloques relacionados: P1, P4, P5. Criterios: 28.

| ID original | Escenario | Resultado esperado |
|---|---|---|
| CA07-01 | Incorporar modelo desde repositorio | No requiere panel ni modificación individual de plantilla |
| CA07-02 | Cambiar información de un modelo | Catálogo, ficha y mensaje correspondiente permanecen coherentes |
| CA07-03 | Crear borrador incompleto | No aparece en catálogo ni ficha pública; no impide generar contenido válido |
| CA07-04 | Inspeccionar recursos públicos | Datos y fotografías privadas de borradores no se exponen |
| CA07-05 | Publicar modelo válido | Aparece en catálogo, búsqueda y ficha después de aprobación/despliegue |
| CA07-06 | Código duplicado | Quality Gate bloquea publicación |
| CA07-07 | Slug duplicado | Quality Gate bloquea publicación |
| CA07-08 | Campo obligatorio ausente | No se autoriza publicar el modelo |
| CA07-09 | Fotografía principal ausente | No se autoriza publicar el modelo |
| CA07-10 | Modelo con una sola fotografía | Publicación permitida si cumple lo demás; no hay vistas ficticias |
| CA07-11 | Incorporar vista adicional | Galería se adapta sin cambiar plantilla |
| CA07-12 | Recursos optimizados | Se conservan proporciones y apariencia real; originales separados |
| CA07-13 | Actualizar nombre | Código y slug permanecen estables |
| CA07-14 | Intentar cambio excepcional de identidad | Exige autorización y evaluación de compatibilidad |
| CA07-15 | Retirar modelo publicado | Desaparece de catálogo, búsqueda y recomendaciones elegibles |
| CA07-16 | Abrir URL histórica | Ficha informativa sin cotización específica y con alternativas vigentes |
| CA07-17 | Reactivar mismo modelo válido | Recupera visibilidad y cotización sin cambiar identidad |
| CA07-18 | Reactivar con datos inválidos | No se publica hasta corregir y validar |
| CA07-19 | Eliminar borrador nunca publicado | Operación permitida con cambios trazables |
| CA07-20 | Eliminar un modelo histórico | Operación ordinaria rechazada |
| CA07-21 | Cambiar prioridades numéricas | Catálogo sigue orden comercial definido |
| CA07-22 | Empate de prioridad | Mismos datos producen mismo orden |
| CA07-23 | Modificar contacto o contenido institucional | No requiere alterar lógica de filtrado ni duplicar configuración |
| CA07-24 | Validación crítica fallida | No se autoriza producción |
| CA07-25 | Validaciones correctas sin aprobación explícita | No se realiza despliegue de producción |
| CA07-26 | Previsualización aprobada | Se conserva evidencia del cambio revisado en desktop y mobile |
| CA07-27 | Cambio posterior a aprobación | Propuesta: renovar validación y autorización |
| CA07-28 | Recuperación de versión anterior | Cambios trazables; recuperación autorizada y comprobada |
