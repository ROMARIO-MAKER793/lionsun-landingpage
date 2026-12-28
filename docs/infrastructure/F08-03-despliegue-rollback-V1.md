# F08-03 — Despliegue, rollback y mejora continua
Fecha: 26/12/2026. Propuesta para ratificación. HOST01–04 e INF01–04 aprobadas. El PO confirma disponibilidad de lionsun.pe y comunica intención de comprarlo; registro aún no confirmado. R2 y Umami aprobados como candidatos condicionados, no como autorización de facturación.

## Entornos y ciclo de entrega
- Local: desarrollo y pruebas, sin servicios de producción ni credenciales compartidas.
- Preview: acceso autenticado (Cloudflare Access), noindex adicional, verificar todos los alias/version URLs y workers.dev con usuario no autenticado antes de cargar datos sensibles. Usar recursos separados o exclusivamente públicos aprobados; no enviar analítica a producción. Si no se garantiza protección, revisión local únicamente.
- Producción: lionsun.pe una vez registrado y verificado; solo dist/ de una revisión aprobada, HTTPS, canonical coherente y 404 real. No desplegar la V1 histórica automáticamente.
- Revisar mejoras semanalmente si existen; publicar solo si superan el gate. No publicación programada automática. Cambios de alcance requieren aprobación; mejoras compatibles no reabren fases completas.

## Protocolo candidato
1. Identificar commit exacto, árbol limpio, versiones Node/pnpm y lockfile; reconfirmar auditoría histórica.
2. Ejecutar instalación reproducible, validación comercial, check, pruebas y build limpio; comprobar dist/ sin secretos, borradores ni recursos privados.
3. Guardar artefacto, manifiesto SHA-256, versión, configuración no secreta y evidencias. No recompilar después de aprobación sin repetir gate.
4. Cargar versión sin promover tráfico, proteger URL de revisión y comprobar identidad de artefacto. Preview separado si necesario; no confundir Version URL con aislamiento de recursos.
5. Ejecutar Quality Gate F07, incluyendo comprobación móvil por PO, rutas directas, 404, cabeceras, WhatsApp, SEO, accesibilidad, rendimiento, privacidad y costos. Verificar discrepancias de entorno y dominio.
6. PO autoriza explícitamente versión/commit/hash; promover exactamente esa versión al 100%, sin publicación automática por push. Si la herramienta no permite preservar identidad, verificar equivalencia del artefacto y solicitar nueva aprobación ante cambios.
7. Smoke test de producción: landing, catálogo, ficha, 404, HTTPS, canonical, contacto, imágenes y analítica si autorizada. Registrar versión activa, fecha, resultado y costos. Search Console tras publicación.

## Implementación futura
Cloudflare Workers Static Assets: assets.directory=./dist, not_found_handling=404-page; no SPA fallback ni backend. Alinear trailing slash, redirecciones y canonical. _headers y _redirects según necesidad. Wrangler como herramienta de despliegue candidata, versión fijada y revisada, sin instalación autorizada hoy. versions upload separa carga de activación; versions deploy permite promoción explícita; comprobar comandos y permisos en F10. No configurar Git Builds con deploy automático a producción. CI y estrategia de ramas se detallan en F10. Mantener tokens de mínimo alcance fuera del repositorio; no compartir contraseñas. Versionar recursos con hash; HTML revalidable; verificar navegación de pestañas antiguas y recuperación de recursos tras cambio de versión. No asumir propagación instantánea.

## Rollback
Ante contacto incorrecto, filtración, regresión grave, 404 generalizado o incumplimiento crítico: contener, identificar última revisión segura, autorizar recuperación y restaurar versión de Cloudflare, comprobar producción y registrar incidente. Conservar copia independiente de dist, manifiesto y configuración; probar rollback antes del lanzamiento. Si hay exposición, rollback no elimina copias ni cachés: retirar accesos y recursos afectados, revisar purga, credenciales y obligaciones de notificación. DNS, R2, analítica y configuraciones externas no se revierten con la versión Worker; mantener registro separado y recursos R2 versionados, sin sobrescribir archivos usados por una versión recuperable. No usar rollback si versión anterior contiene vulnerabilidad conocida. Autorización de emergencia se definirá en F10; no se concede permiso automático a Codex.

## Versionado y costos
V2.0.0 como candidato a lanzamiento estable; V2.0.1 correcciones; V2.1.0 mejoras compatibles; cambios mayores evaluados aparte. Identificar también commit y fecha para cambios de contenido. S/110/año estimado del dominio .pe; hosting/DNS/HTTPS US$0 base; R2 y Umami condicionados a términos, privacidad, cuotas y autorización separada. Confirmar precio final y compra. Sin video, alternativa fotográfica válida; si analítica no cumple, desactivar y resolver RF05 con PO antes de publicar sin medición. No activar servicios ni modificar Git/DNS en esta fase.

## Decisiones propuestas
DEP01: entornos local, preview privado y producción separados; revisión semanal opcional.
DEP02: promoción manual de artefacto identificado y aprobado; sin despliegue automático por push.
DEP03: rollback ensayado, copia independiente, smoke tests y registro de incidentes; dependencias externas recuperadas por separado.
DEP04: cierre documental con pendientes explícitos y control de costos; no autorización de compra, instalación, facturación ni publicación.

## Criterios candidatos
DEP-T01 aislamiento y acceso privado; DEP-T02 build reproducible e integridad; DEP-T03 gate completo por revisión; DEP-T04 ausencia de publicación automática; DEP-T05 promoción exacta; DEP-T06 smoke test HTTP/contacto/SEO; DEP-T07 rollback y recuperación externa; DEP-T08 caché y pestañas antiguas; DEP-T09 costos y permisos; DEP-T10 trazabilidad y aprobación. No ejecutados.

## Referencias oficiales consultadas
- https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/
- https://developers.cloudflare.com/workers/versions-and-deployments/
- https://developers.cloudflare.com/workers/previews/
- https://developers.cloudflare.com/workers/previews/compare-workflows/
- https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- https://developers.cloudflare.com/workers/static-assets/headers/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/
