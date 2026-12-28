# F05-05 — Gestión de estado e interacciones V1
Estado: propuesta para ratificación. 24/12/2026.
Base: RF01–RF06, F04 responsive, F05-02/03 T01–T04 y F05-04 D01–D04 aprobados. No cambia alcance; CC-01 pendiente.

## E01 — Estado mínimo y mejora progresiva
Astro SSG, navegación HTML nativa, scripts TypeScript locales. Sin SPA, router cliente, Redux, cookies propias ni localStorage. URL fuente de verdad para publico, tipo, tejido, q. History API para estado de entrada; sessionStorage como respaldo temporal por contexto de retorno explícito, nunca restaurar indiscriminadamente último catálogo. Menú, panel borrador, galería, calidad, video, footer y visor en memoria/DOM. Datos públicos mínimos; no importar colección privada al cliente. HTML inicial incluye todos los publicados y enlaces reales; JS solo reduce a 12 tras inicialización exitosa. Si falla, restituir acceso a todos; sin JS filtros no disponibles, imágenes accesibles y WhatsApp funciona.

## E02 — Búsqueda y filtros
Normalizar espacios, mayúsculas y tildes; dividir consulta en términos AND, coincidencia parcial sobre nombre, código, público, tipo, tejido. Una opción por dimensión, AND entre dimensiones y búsqueda. Orden comercial ascendente y código como desempate; filtrar todo antes de limitar. 12 inicialmente y +12 por acción, sin scroll automático al cargar más. Cambio efectivo de criterios reinicia límite a 12 y lleva al comienzo de resultados; limpiar filtros conserva q; limpiar todo elimina q y filtros. Sin resultados conserva criterios y permite corregirlos. URLSearchParams para serializar/leer; valores inválidos se ignoran individualmente, no interpolar HTML. Propuesta: replaceState para escritura de búsqueda (debounce corto, orientativo 150–250 ms), pushState para cambios discretos aplicados de filtros si cambian efectivamente; no entrada por tecla ni por carga adicional. popstate reconstruye estado de la entrada. Desktop inmediato; pestañas de público rápidas según C03; panel móvil copia criterios aplicados y aplica en conjunto sus dimensiones editables; cerrar/cancelar descarta; limpiar dentro del panel solo cambia borrador. Cambio de orientación no pierde criterios aplicados; cerrar panel incompatible descartando borrador sin aplicar.

## E03 — Retorno contextual
Snapshot candidato versionado: id opaco de contexto, URL normalizada de catálogo, límite visible, scrollY, código de tarjeta de origen si existe. Guardar antes de navegación ordinaria desde tarjeta, preservar history.state ajeno; sessionStorage con clave por contexto, acceso protegido try/catch, tamaño acotado. Propagar referencia opaca de retorno por parámetro candidato ctx en enlaces de detalle y relacionados (solo navegación contextual, nunca canonical ni WhatsApp); enlaces de ficha siguen siendo reales, sin JS vuelta a catálogo general. Resolver únicamente contexto válido de la misma pestaña, destino reconstruido desde criterios permitidos, nunca URL arbitraria de retorno. No history.back() indiscriminado. Al pulsar Volver al catálogo, navegar a URL original con contexto de retorno explícito candidato; consumir referencia al restaurar y limpiar parámetro auxiliar con replaceState. Historial de navegador conserva su propio snapshot por entrada; no sobrescribirlo con último contexto global. Desde navbar Catálogo iniciar limpio; Colecciones aplica categoría explícita sin restaurar snapshot anterior. Acceso directo a ficha sin contexto vuelve a catálogo general o categoría del producto según RF04 (propuesta: categoría si disponible). Contexto perdido, inválido o storage bloqueado: conservar criterios disponibles, retorno seguro; sin contexto no inventar scroll. Restaurar primero criterios y límite, después posición con dimensiones reservadas; si cambió contenido, usar tarjeta origen si sigue disponible o posición acotada. Si BFCache conserva DOM/scroll, no resetear ni duplicar listeners; pageshow persisted para verificar. Coordinar restauración nativa/manual solo en catálogo para evitar doble scroll. No usar unload. Probar cadena catálogo > A > relacionado B > regreso, atrás/adelante, recarga, enlace directo, pestañas y datos cambiantes. Contexto no garantiza persistencia entre pestañas ni sesiones.

## E04 — Interacciones independientes y contacto
Menú móvil conserva accesibilidad existente: overlay, escape, cierre exterior/enlace, foco restaurado cuando corresponde; no desplaza contenido. Panel/visor modal: fondo inerte, foco confinado, escape, restaurar foco/scroll, flotante oculto. Una galería 1–3 imágenes; controles manuales acotados solo si varias, ampliación accesible, sin autoplay. Colecciones y relacionados scroll manual solo si overflow; Calidad cuatro escenas manuales; fabricación video manual, capítulos buscan posición del mismo video y conservan reproducción/pausa; fallback estático. Footer acordeón móvil un grupo abierto inicialmente Contacto, permite cerrar todos. Cambios de tamaño no acumulan listeners; inicialización idempotente; reduced motion respeta preferencias. WhatsApp enlaces HTML centralizados, contexto general/mayorista/catálogo/producto según RF05; retirado general. URL producto pública sin ctx ni filtros. Analítica futura whatsapp_click una vez por activación, source/page/context/product_code; sin q, datos privados ni bloqueo de navegación, proveedor pendiente F07. No incorporar cookies propias para estado ni persistencia de datos personales; q visible en URL, no enviar a analítica y limitar referrer según política F07.

## Pruebas candidatas (no ejecutadas)
1. Sin JS o storage bloqueado: enlaces y todos publicados accesibles; degradación segura.
2. AND búsqueda parcial sin tildes y filtros sobre todo el catálogo, orden estable.
3. 12 +12, reinicio al cambiar criterios, cero resultados conserva criterios.
4. Panel aplicar/cancelar/limpiar, orientación y foco.
5. URL directa válida e inválida, historial atrás/adelante y escritura sin historial por tecla.
6. Restaurar criterios, cantidad y scroll después de ficha y cadena de relacionados.
7. Navbar limpio, Colecciones explícita, enlace directo sin contexto, pestañas y contexto corrupto.
8. BFCache/recarga, contenido cambiado, no listeners duplicados ni saltos innecesarios.
9. Modales, galerías, capítulos, footer, teclado y reduced motion.
10. WhatsApp contextual sin parámetros internos, analítica única sin datos privados, fallback sin JS.

## Referencias técnicas
- https://developer.mozilla.org/en-US/docs/Web/API/History_API
- https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState
- https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event
- https://web.dev/articles/bfcache

## Ratificación
E01 estado mínimo y HTML primero; E02 búsqueda, filtros y URL; E03 retorno contextual e historial; E04 interacción local, accesibilidad y contacto. Identificador ctx, snapshot, política history y debounce son propuestas técnicas, no código implementado. Validar en navegador antes de cerrar implementación; no modificaciones al repositorio, dependencias, commits ni despliegue. Próximo F05-06 recursos y procesamiento.
