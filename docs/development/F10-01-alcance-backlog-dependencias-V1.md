# F10-01 — Alcance, backlog y dependencias V1
26/12/2026 — propuesta para ratificación. F09 cerrada documentalmente por PO; validación operativa pendiente. No autoriza cambios de repositorio.

## Alcance congelado
Landing Hero → Colecciones → Calidad → Fabricación → Mayoristas → Footer; catálogo único y ficha dinámica, 404 real, aviso de privacidad (ruta candidata /privacidad); contacto WhatsApp contextual, sin precios ni carrito. 10–15 productos iniciales como objetivo comercial, con fotos reales. SSG Astro, Content Collections JSON por código, CSS/JS nativo, Sharp. No backend, CMS, autenticación, stock, ERP, cotizador, fabricación personalizada CC-01 ni catálogo comercial completo externo dentro del MVP. Video opcional con alternativa real; analítica whatsapp_click obligatoria según RF05, activación condicionada a privacidad, cualquier lanzamiento sin medición exige resolución expresa PO. No compra, instalación, commit, merge o publicación implícitos.

## Backlog candidato (IDs estables)
| ID | Entrega | Dependencias | Criterio de salida |
|---|---|---|---|
| B00 | Inspección solo lectura y reconciliación base | ninguna | HEAD/rama/estado/scripts/versiones e instrucciones existentes registrados; diferencias y bloqueos reportados |
| B01 | Contratos, AGENTS y skills | B00 | referencias resueltas, instrucciones previas preservadas, descubrimiento explícito/automático comprobado cuando disponible |
| B02 | Fundamentos UI y layout | B01 | tokens, header/footer/contacto base, semántica y responsive conforme F04 |
| B03 | Datos y validación | B01 | esquema por estado, identidad, fotos, catálogo publicado, rutas históricas, draft excluido, pruebas con fixtures aislados |
| B04 | Pipeline multimedia | B03 | variantes autorizadas, proporciones, fallback, sin fuga de borradores |
| B05 | Landing | B02,B04 | seis secciones aprobadas, contenido esencial, escenas manuales, fallback fabricación |
| B06 | Catálogo | B02,B03,B04 | búsqueda AND normalizada, filtros, 12+12, sin JS todos publicados |
| B07 | Ficha y retorno contextual | B06 | galería 1–3, relacionados hasta 3, retorno incluso cadena, retired histórico, 404 |
| B08 | Contacto y analítica | B02,B05,B06,B07 | enlaces reales, mensajes y evento único sin datos privados; proveedor pendiente de gate |
| B09 | Motion y ajustes responsive | B05,B06,B07 | coreografía aprobada, reduced motion, no bloqueo |
| B10 | Calidad integrada | B08,B09 | SEO, privacidad, seguridad, WCAG, rendimiento y regresión con evidencia |
| B11 | Infraestructura y preview | B10 | hosting validado, preview protegido, DNS/HTTPS y rollback comprobados; configuración externa autorizada separadamente |
| B12 | Candidato comercial y publicación | B11 | datos oficiales, fotos reales, gate completo, autorización revisión exacta y smoke postpublicación |

Dependencias representan puertas de cierre, no prohíben preparación paralela autorizada; B11 puede investigar sin cambios antes de B10. B02 y B03 pueden avanzar independientemente tras B01. Cada bloque incluye sus pruebas y documentación; B10 no sustituye validaciones incrementales. No se estiman horas ni se promete fecha. B00 primero, sin instalación. IDs de backlog no son casos de prueba. F10-02 definirá Git y orden operativo; F10-03 matriz trazable; F10-04 hitos y autorización.

## Fuentes y precedencia
F02 especificación funcional maestra y resoluciones ratificadas; F03 modelo lógico; F04 design system y mockups; F05 arquitectura/ADR; F06 motion; F07 calidad; F08 infraestructura; F09 paquete skills. Aprobaciones de conversación posteriores prevalecen sobre estados históricos de propuesta. Ante contradicción material, registrar y elevar al PO, no resolver unilateralmente. Menú móvil no modal; filtros y visor modales. Aviso privacidad no amplía comercio. Contraste final medir sobre composiciones reales.

## Dependencias externas y bloqueos
Dominio lionsun.pe disponible según PO, compra no confirmada; no bloquea desarrollo local. Número oficial, identidad legal, aviso privacidad, fotos reales de productos y secciones y logos autorizados bloquean publicación según aplicabilidad; usar fixtures aislados no publicables durante desarrollo. Video opcional; R2 y Umami condicionados a términos, privacidad, cuotas y autorización de activación. Hosting Free condicionado a pruebas y elegibilidad. Referencia independiente detalle móvil pendiente; respetar reglas aprobadas y revisar fidelidad con PO. Repo privado y preview protegido antes de datos sensibles. Estado actual del repo, compatibilidad de versiones, skills operativas y capacidad de ejecutar pruebas aún no comprobados.

## Decisiones para ratificar
- BL01: MVP congelado, sin expansión ni cambios de diseño unilaterales.
- BL02: backlog B00–B12 y dependencias como base de planificación.
- BL03: separar bloqueos de desarrollo y publicación; fixtures aislados, recursos oficiales antes de producción.
- BL04: entregas incrementales, evidencia por bloque, aprobación exacta y cero publicación automática.

Revisión documental basada en contratos y aprobaciones disponibles. No se inspeccionó repo local ni ejecutó Codex. Las dependencias y agrupación son propuestas de ingeniería.
