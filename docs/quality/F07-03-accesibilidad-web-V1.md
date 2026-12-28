# F07-03 — Accesibilidad web V1
Estado: propuesta para ratificación del PO. 26/12/2026.
Antecedentes: RF01–RF07, Design System V1.0, Arquitectura V1.0, Motion System V1.0; SEO01–SEO04 y SEC01–SEC04 ratificados. No modifica el alcance MVP.

## ACC01 — Estándar y percepción
Objetivo WCAG 2.2 AA (todos los criterios A y AA aplicables, no solo los enumerados aquí). No constituye certificación. Texto normal contraste >=4.5:1, grande >=3:1 (18 pt normal o 14 pt negrita, equivalentes a 24 y aproximadamente 18.67 CSS px); controles gráficos esenciales >=3:1 según criterio aplicable. No depender solo del color. Usar tokens aprobados y medir combinaciones reales incluidas fotos, transparencias, hover y foco. Celeste sobre blanco o blanco sobre celeste no sirve para texto normal; usar azul noche sobre celeste. Borde claro ornamental no debe ser única señal de control. Texto base 16 px y metadatos 14 px de referencia, unidades relativas; zoom permitido. Texto ampliable 200%; reflujo a 320 CSS px, sin desplazamiento global bidimensional salvo excepciones normativas. Verificar espaciado de texto personalizado y orientación. Objetivos principales 44 x 44 CSS px (regla interna superior al mínimo AA de 24 x 24 sujeto a excepciones); flotante 56 de referencia. Mantener separación y safe areas.

## ACC02 — Semántica y operación
HTML nativo primero: lang es-PE, títulos descriptivos, landmarks header/nav/main/footer, H1 principal y jerarquía lógica, enlace saltar al contenido visible al foco; aria-current para navegación actual, etiquetas de controles visibles o nombres accesibles claros. Links para navegar, botones para acciones. Tab/Shift+Tab en orden lógico, Enter/Space según control nativo; no tabindex positivo. Foco visible, contrastado, no recortado ni tapado por navbar fijo/flotante; no retirar outline sin reemplazo. Menú móvil no modal: aria-expanded, aria-controls, Escape y cierre coherente; no role menu para navegación ordinaria, sin trampa de foco. Filtros y visor modales: dialog nativo si viable, nombre accesible, fondo inerte, foco inicial adecuado, ciclo de Tab, Escape y cierre visible, restauración al disparador o sucesor lógico. Evitar modales simultáneos. CTA flotante oculto y no enfocable durante modales. Footer acordeones con estado expandido y Contacto inicial; contenido esencial disponible sin JS. Gestos swipe/drag nunca única vía: controles manuales equivalentes, sin autoplay. Galerías no desplazan foco al cambiar foto; anunciar posición y contenido relevante, ocultar diapositivas inactivas de la secuencia de foco cuando proceda; una sola foto sin controles innecesarios.

## ACC03 — Contenido y resiliencia
Alt descriptivo para fotos reales desde JSON, alt vacío para decoración redundante; iconos decorativos no anunciados, botones de icono con nombre. Colores de producto con nombres accesibles, visibles en ficha; muestras no interactivas. Calidad: cuatro escenas con texto equivalente y controles manuales; fallback permite leer todas sin JS. Fabricación: video manual, controles accesibles; subtítulos sincronizados para audio significativo, descripción de información visual esencial no narrada cuando aplique para AA; alternativa textual útil, sin sustituir requisitos de medios aplicables; si recursos accesibles no preparados, usar alternativa estática real aprobada. Respeto de prefers-reduced-motion incluso ante cambios en ejecución; sin flashes peligrosos ni scroll secuestrado. Catálogo: etiquetas de búsqueda/filtros, resultados y cargar más anunciados mediante status/polite sin anunciar cada pulsación; preservar foco y contexto, si desaparece control mover a destino lógico. Filtros móviles borrador no modifica resultados hasta aplicar. Sin JS todos publicados y links de contacto; almacenamiento bloqueado degrada sin error. WhatsApp como enlace real, advertir apertura externa/nueva pestaña si corresponde; no depender de color o icono solo. 404, retirados, estados vacíos y fallos fotográficos comprensibles. No modificar fotos ni inventar claims comerciales.

## ACC04 — Verificación y gate
Candidatos a pruebas (no ejecutadas):
- ACC-T01: semántica, idioma, títulos, landmarks, nombres accesibles y salto al contenido.
- ACC-T02: contraste de texto y controles, foco, estados sobre fondos reales; no solo color.
- ACC-T03: zoom 200%, reflujo 320 CSS px (incluye referencia 1280 a 400%), espaciado y orientación; targets 44 px principales.
- ACC-T04: teclado completo en landing, catálogo, detalle, retirado, 404 y aviso privacidad; sin foco oculto o recortado.
- ACC-T05: menú no modal, panel y visor modal, Escape, foco/restauración y fondo inerte.
- ACC-T06: búsqueda/filtros/resultados/carga más, estados anunciados, retorno contextual y sin JS.
- ACC-T07: galerías, Calidad, Colecciones y relacionados con alternativas a gestos, controles y anuncios.
- ACC-T08: alt, colores informativos y estados de error; contenido sin imágenes.
- ACC-T09: video/subtítulos/descripción cuando corresponda y fallback, movimiento reducido dinámico.
- ACC-T10: lector de pantalla NVDA+Chrome/Firefox en Windows, VoiceOver+Safari iOS, TalkBack+Chrome Android según disponibilidad; registrar faltantes, no declarar cobertura inexistente.
- ACC-T11: herramientas automáticas (Lighthouse/axe vía navegador, sin nueva dependencia obligatoria), revisión manual de todos los criterios aplicables, evidencia por revisión, navegador, ruta y estado.
- ACC-T12: contacto real, enlaces externos, teclado, tacto y zoom; sin JS y sin almacenamiento.
Bloquear publicación si hay incumplimientos A/AA aplicables sin resolver o falta evidencia obligatoria; no confundir puntuación automática 100 con conformidad. Corregir implementación antes de modificar diseño; cualquier cambio de dirección artística requiere PO. F07-04 consolida gate y métricas; F10 define ejecución. Reutilizar skills candidatas responsive-interaction-validation, accessible-content-gallery y web-resilience-validation; no crear skills ahora.

## Referencias
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow
- Modal: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- Carrusel: https://www.w3.org/WAI/ARIA/apg/patterns/carousel/

## Límites
Revisión documental, no auditoría del sitio ni certificación. Pruebas, recursos audiovisuales, combinaciones reales y disponibilidad de dispositivos pendientes. Estándar AA y matriz ACC01–ACC04 propuestos para ratificación. Sin cambios en repositorio, dependencias, Codex ni skills. CC-01 fuera del MVP.
