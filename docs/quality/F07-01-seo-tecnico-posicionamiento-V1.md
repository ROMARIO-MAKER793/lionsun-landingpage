# F07-01 — SEO técnico y posicionamiento V1

Estado: propuesta para ratificación. F06: cierre interpretado de la confirmación «LISTO SEGUIMOS» del PO; MQ01–MQ04 y Motion System V1.0. No se modifica el repositorio.

## SEO01 — Contenido comercial y metadatos
Público B2B peruano, fabricantes/proveedores de medias por mayor, taloneras y tobilleras, varón/dama/niños. Intenciones candidatas sin estudio de volumen. Textos naturales, veraces y sin promesas no verificadas. HTML inicial semántico, enlaces reales, jerarquía de encabezados sin modificar mockups, alt descriptivo para fotos y vacío para decoración. BaseLayout centraliza title, description, canonical absoluta, lang es-PE, robots, Open Graph e imagen social autorizada. Fichas derivadas del registro comercial, sin duplicar datos. Títulos y descripciones distintivos; sin límites rígidos de caracteres ni garantía de snippets.

## SEO02 — Rutas e indexación
Dominio HTTPS oficial pendiente F08; una política coherente de host y slash, sin localhost en producción. Landing, catálogo base y fichas published: indexables, canonical propia y sitemap. Parámetros de filtros/búsqueda: canonical al catálogo base, sin sitemap; no generar páginas adicionales ni prometer exclusión absoluta. Retired: HTTP 200 histórico, noindex, fuera del sitemap; permitir rastreo para leer noindex. Draft: sin ruta ni recursos públicos, 404 real para acceso directo. 404 real fuera del sitemap. Previews: acceso restringido y noindex como defensa complementaria, robots.txt no es seguridad. No bloquear CSS/JS necesarios. Redirect permanente solo para cambios excepcionales aprobados. Sitemap XML generado desde rutas autorizadas durante build, endpoint estático nativo candidato para evitar dependencia; integración oficial Astro alternativa pendiente de justificación. robots.txt generado con referencia absoluta al sitemap. No inventar lastmod.

## SEO03 — Datos estructurados y compartir
JSON-LD en HTML inicial: Organization y WebSite en landing, BreadcrumbList en fichas cuando represente jerarquía real. Product semántico opcional con nombre, imagen, descripción, marca y sku reales; no inventar Offer, precio, stock, reseñas, GTIN ni ratings. Sin requisitos reales de rich results de producto, no exigir elegibilidad ni Merchant Center. Validar sintaxis y coherencia; pruebas de resultados enriquecidos solo para tipos compatibles. Open Graph con URL e imagen absoluta pública; ficha usa foto real y landing/catálogo imagen institucional autorizada. Compartir URL limpia, sin token de sesión.

## SEO04 — Quality Gate y seguimiento
Antes de producción: dominio y contacto confirmados, metadatos únicos y no vacíos en páginas indexables, enlaces internos resolubles, sitemap solo URLs canónicas HTTP 200 indexables, robots coherente, noindex en históricos y previews, borradores ausentes del artefacto, 404 real, datos estructurados veraces y recursos sociales válidos. Verificar HTML sin JS y enlaces de producto completos; prueba HTTP real después de despliegue. Search Console: verificar propiedad, enviar sitemap, inspeccionar muestra de URLs, observar indexación, impresiones, clics y consultas; no prometer ranking ni plazo. Analítica y privacidad F07-02; dominio y titularidad F08; pruebas y responsables F10. Sin nuevas dependencias autorizadas.

## Criterios candidatos
S01 metadatos y canonical; S02 enlaces y semántica sin JS; S03 sitemap/robots; S04 filtros y navegación; S05 retired/draft/404; S06 previews; S07 JSON-LD veraz; S08 imagen social y URL limpia; S09 inspección HTTP y Search Console. No ejecutados.

## Referencias oficiales consultadas
- https://developers.google.com/search/docs/appearance/title-link
- https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites
- https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
- https://developers.google.com/search/docs/specialty/ecommerce/include-structured-data-relevant-to-ecommerce
- https://docs.astro.build/en/guides/integrations-guide/sitemap/

Limitaciones: revisión conceptual; no inspección local ni mediciones de demanda. Política retired noindex, sitemap nativo y metadatos candidatos requieren ratificación. CC-01 fuera del MVP. Sin instalaciones, Git, Codex o skills creadas.
