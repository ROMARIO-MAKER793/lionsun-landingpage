# RF-01 — Navegación global

**Proyecto:** LionsunLandingV2 (`landingLionsun`)  
**Versión:** 1.0  
**Fecha:** 2026-12-20  
**Estado:** decisiones principales aprobadas por el propietario; especificación derivada y criterios candidatos pendientes de revisión; no implementado ni validado.  
**Fase:** 02 — Requerimientos funcionales y comerciales.

## 1. Objetivo y alcance

Facilitar el acceso a la landing, catálogo y detalle de producto, así como a las secciones comerciales y al contacto por WhatsApp. Público principal: compradores mayoristas y revendedores adultos (aproximadamente 30–50+ años); priorizar claridad, legibilidad, rapidez y navegación predecible para cualquier visitante. Aplicable a escritorio, móvil y tamaños intermedios. Preservar Design Master V1: no reinterpretar la dirección artística.

## 2. Decisiones aprobadas

| ID | Decisión | Justificación |
|---|---|---|
| RF-01.01 | Navegación simple: Inicio, Catálogo, Calidad, Fabricación, Mayoristas. | Reducir opciones y facilitar acceso a destinos principales. |
| RF-01.02 | Navbar fijo y compacto durante el scroll. | Acceso permanente sin volver al inicio. |
| RF-01.03 | Menú móvil desplegable hacia abajo, superpuesto al contenido. | No desplazar la página al abrirlo. |
| RF-01.04 | Buscador disponible exclusivamente en el catálogo. | Evitar elementos innecesarios en landing y detalle. |
| RF-01.05 | WhatsApp flotante global y acceso dentro del menú móvil. | Facilitar la conversión desde cualquier página. |

Las cinco decisiones corresponden a la selección explícita del propietario. Los detalles siguientes concretan estas decisiones como propuesta de especificación, no como autorización de implementación.

## 3. Comportamiento funcional propuesto

- El logo enlaza al inicio. Los destinos principales son consistentes entre páginas. Colecciones y Contacto no son opciones principales adicionales; pueden conservar sus accesos propios en la landing y footer.
- En escritorio, mostrar navegación principal según el diseño congelado; en móvil, logo y hamburguesa. La lupa aparece solo en la página de listado del catálogo, no en el detalle. La ubicación exacta de elementos en escritorio y breakpoints quedan por reconciliar con los mockups, sin añadir funciones.
- El navbar permanece visible al bajar y subir, sin cubrir destinos de anclas ni contenido importante. Preservar su aspecto integrado sobre el Hero y asegurar contraste al desplazarse por secciones claras; tratamiento cromático exacto pendiente del Design System.
- Menú móvil inicialmente cerrado; abrir mediante hamburguesa, cambiar icono a X, desplegar bajo navbar sin mover el contenido. Cerrar al volver a pulsar, seleccionar destino, pulsar fuera, usar Escape o pasar a distribución escritorio. Si la altura disponible no basta, permitir desplazamiento interno del panel sin ocultar opciones.
- Al navegar dentro de la landing, enfocar destino cuando corresponda; al cerrar con Escape, devolver foco al botón. No dejar elementos ocultos accesibles mediante Tab. No atrapar foco como si fuera un diálogo modal cuando el panel no sea modal. Mantener estado accesible sincronizado.
- WhatsApp: un único botón flotante global por página (no uno por sección); además, enlace de cotización en menú móvil. No cubrir controles, contenido ni otros CTA; mantener los CTA comerciales aprobados en los mockups. Usar configuración centralizada; mensajes, número definitivo, apertura y flujo comercial se detallarán en RF-05.
- El buscador pertenece al catálogo; interacción, coincidencias y estados se definirán en RF-03. No añadir búsqueda global, cuentas, carrito ni página independiente de contacto en este bloque.

## 4. Destinos lógicos y rutas candidatas

| Destino | Ruta candidata |
|---|---|
| Logo / Inicio | `/` |
| Catálogo | `/catalogo` |
| Calidad | `/#calidad` |
| Fabricación | `/#fabricacion` |
| Mayoristas | `/#mayoristas` |
| Colecciones (acceso contextual) | `/#colecciones` |
| Detalle de producto (desde catálogo) | `/catalogo/[slug]` |

Las URL exactas se ratificarán en arquitectura. Las anclas deben funcionar desde cualquier página y mediante acceso directo. No se necesita un router SPA para estos destinos.

## 5. Calidad y decisiones técnicas candidatas

- Evaluar reutilización del comportamiento Dark Minimal de Header.astro, validado históricamente por Codex; no asumir que su código se puede trasladar intacto.
- Usar HTML semántico (`nav`, enlaces y botones reales), nombre accesible, `aria-expanded` y mecanismo para excluir el panel cerrado de la navegación. Probar teclado, foco visible y lectores de pantalla.
- Objetivo de área táctil 44 × 44 px; texto móvil preferentemente 16 px; ajustar en Design System. Contraste suficiente sobre fondos claros y oscuros.
- Transición de apertura candidata de 200–250 ms, sin espera obligatoria, preferentemente CSS y sin dependencias nuevas inicialmente. Respetar `prefers-reduced-motion`; contenido y controles utilizables sin animación.
- Evaluar `position: sticky` o equivalente según composición; reservar espacio y compensar anclas (p. ej. `scroll-margin-top`). Evitar saltos de layout y desbordamiento horizontal.
- Definir alternativa utilizable si JavaScript falla o está desactivado; la auditoría histórica identificó esta limitación en el menú móvil.

## 6. Criterios de aceptación candidatos

| ID | Escenario / prueba | Resultado esperado |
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

Estos criterios no han sido ejecutados. Proponer validación en Chrome, Firefox y Safari, teclado, dispositivo táctil y tamaños 320, 375, 390, 768, 1024, 1280 y 1440 px, ajustables a los breakpoints definitivos. Incluir pruebas reproducibles en la futura estrategia de calidad.

## 7. Dependencias, discrepancias y pendientes

- RF-02: destinos internos y CTA de la landing.
- RF-03: comportamiento del buscador y filtros.
- RF-05: número comercial, mensajes y flujo WhatsApp.
- Design System: tamaños, colores, tipografía, comportamiento visual del header y breakpoints.
- Arquitectura: rutas definitivas y estrategia de implementación del navbar fijo.
- Design Master V1: la lupa visible en el mockup de detalle queda superada funcionalmente por RF-01.04. Los mockups de navbar no tienen exactamente las mismas opciones en todas las páginas; reconciliar con navegación simple aprobada sin regenerar imágenes. El CTA WhatsApp de escritorio de la landing se conserva como referencia visual; su presencia exacta en otras páginas no fue decidida.
- Referencia visual Product Detail Mobile V1.1 pendiente de incorporar al paquete de archivos según inventario previo.

## 8. Candidata de skill para Codex

`responsive-interaction-validation` (nombre provisional): procedimiento reutilizable para menú, filtros, búsqueda, galerías y acordeones. Incluir pruebas de teclado, foco, estados visibles/ocultos, breakpoints, interacción táctil, movimiento reducido y fallos de JS. No crear aún: primero consolidar criterios comunes y estrategia de pruebas.

## 9. Control de cambios y trazabilidad

- 2026-12-20 — V1.0: cinco decisiones principales aprobadas por el propietario; se documentan criterios candidatos y dependencias.
- Fuentes de proyecto: selección explícita RF-01 en conversación; Design Master V1; auditoría Codex del 18-12-2026 (secciones 5, 8 y 11, comportamiento histórico del Header y validaciones).
- No se ha inspeccionado nuevamente ni modificado el repositorio. No se han creado ramas, instalado dependencias, implementado funcionalidades, ejecutado pruebas ni creado skills.
- Cierre funcional del bloque: revisar detalles derivados, registrar pendientes sin ampliar el MVP y ratificar la especificación. El cierre de implementación y validación será posterior.
