# F05-07 — Arquitectura técnica maestra V1.0
Fecha: 24/12/2026. 20 decisiones aprobadas en conversación; cierre pendiente de ratificación. No constituye implementación.

## Trazabilidad
- ADR-001: Stack y evolución incremental (A01–A04). Conservar Astro, Tailwind, TypeScript, Sharp, Montserrat y pnpm de la línea base auditada; evolucionar sin reescritura ni actualizaciones automáticas.
- ADR-002: SSG, rutas y responsabilidades (T01–T04). SSG con HTML primero, layout global, /, /catalogo, /catalogo/[slug] y 404 real; anclas de landing y parámetros publico, tipo, tejido, q. Una plantilla para fichas publicadas e históricas. Separar módulos de build y cliente.
- ADR-003: Fuente de datos y calidad (D01–D04). Content Collections local con glob de */datos.json, carpeta por código, esquema nativo y validación comercial/global/histórica; validar antes de publicar y excluir borradores de salida.
- ADR-004: Estado e interacciones (E01–E04). URL para criterios; History API y sessionStorage para retorno explícito; estado local para controles. Búsqueda AND parcial normalizada sobre todos los publicados, 12 +12. Enlaces HTML de WhatsApp contextuales.
- ADR-005: Recursos multimedia (M01–M04). Astro Assets y Sharp durante build, WebP inicial y variantes responsive, imágenes locales por código, originales aparte, video manual con alternativa estática.

## Contrato integrado
- Build: leer JSON, comprobar esquema e integridad global antes de proyectar datos; generar fichas published y retired, catálogo y relacionados solo published. Procesar únicamente activos autorizados, verificar dist limpio. Draft incompleto permitido si aislable; JSON ilegible, identidad duplicada o fuga bloquean publicación. Retirados conservan identidad y ficha histórica sin cotización específica. Cambio de identidad excepcional exige aprobación y reservas/redirecciones.
- Fuente única: 12 campos persistidos de F03 (code, slug, name, audience, type, fabric, presentation, colors, description, images, status, order); sizes infantil derivado. Carpeta src/content/productos/CODE/datos.json y 1–3 fotos junto a datos. src relativo confinado; comprobar archivos y symlinks. No SKU, stock, precios, backend ni panel.
- Rutas /, /catalogo, /catalogo/[slug], 404 real; anclas colecciones, calidad, fabricacion, mayoristas. HTML contiene todos los publicados; JS reduce a 12 solo tras inicialización exitosa. Sin JS todos accesibles. Canonical y WhatsApp sin filtros ni ctx. URL parámetros publico/tipo/tejido/q; ignorar inválidos individualmente. Búsqueda parcial AND insensible a caso/tildes antes de limitar; orden numérico y código como desempate. Relacionados máximo tres, prioridad público+tipo+tejido, público+tipo, público.
- Estado: URL criterios, history por entrada, sessionStorage por contexto explícito; restaurar criterios/límite antes de scroll; BFCache sin doble inicialización; navbar catálogo limpio; fallback seguro al perder contexto. Panel móvil borrador/aplicar/cancelar. Menú, galería, calidad, capítulos y footer estados locales; modales accesibles. Contacto HTML real, evento whatsapp_click único y no bloqueante, sin q ni ctx.
- Recursos: ratios 3:4 catálogo/móvil y 4:5 detalle desktop, 4 px esquinas, sin deformar producto; srcset/sizes, no ampliar fuentes, lazy fuera de vista, prioridad LCP según medición. Video manual y capítulos mismo video, fallback fotos reales. Originales fuera de artefacto. public solo activos explícitamente públicos. Repositorio público no protege borradores.
- Organización: pages, layouts, components por responsabilidad, content, config, lib, scripts, styles, assets; árbol objetivo adaptable, no mover por estética. BaseLayout, contacto centralizado y comportamiento útil existentes se reutilizan. Tokens y diseño F04 prevalecen; no generalizar secciones únicas.

## Revisión de coherencia documental
SSG y filtros URL son compatibles porque el filtrado ocurre en navegador; no prometer filtrado sin JS. La exclusión de borradores debe ocurrir antes de emitir activos, no solo al ocultar tarjetas. La tolerancia a borradores no exime integridad global. La aprobación de datos no equivale a autorización de publicación. Retorno contextual no cambia URL canónica. Identidad de producto no depende del ID interno de Astro. La validación de fotografía real requiere revisión humana además de controles automáticos. Los valores de resolución y debounce siguen siendo candidatos medibles; no son garantías de rendimiento.

## Puertas de verificación pendientes
1. Reconfirmar repositorio local de solo lectura tras autorización: rama, HEAD, estado, dependencias, scripts, árbol y diferencias respecto 18/12/2026. No instalar ni modificar. Verificar privacidad del repo antes de incorporar borradores sensibles.
2. En implementación autorizada: probar glob/IDs, JSON por estado, resolución de imágenes relativas, build limpio y ausencia de borradores, rutas y recursos. Confirmar integración obligatoria del gate comercial y diagnósticos.
3. F06: motion no bloqueante, sin autoplay en galerías/video, reduced motion y contenido accesible sin JS.
4. F07: SEO, canonical, indexación de retirados, seguridad, privacidad, proveedor de analítica, contraste, presupuestos y mediciones reales.
5. F08: hosting, dominio, 404 HTTP, video y estrategia de publicación; confirmar WhatsApp y recursos institucionales antes de producción.
6. F09/F10: skills candidatas y pruebas reproducibles, estrategia Git y plan de implementación; F11 ejecución autorizada.

## Límites
Se revisaron los cinco documentos F05 disponibles y las decisiones de conversación. No hay inspección nueva del repo ni pruebas ejecutadas. Línea base del 18/12 histórica. CC-01 fuera del MVP mientras pendiente. Fotos reales y mockup móvil independiente pendientes. No se modificó Git ni se instalaron dependencias. Nombres físicos y mecanismos exactos sujetos a verificación local, sin cambiar contratos unilateralmente.
