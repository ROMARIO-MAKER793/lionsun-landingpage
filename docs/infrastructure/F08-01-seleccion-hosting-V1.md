# F08-01 — Selección de hosting V1
Fecha: 2026-12-26. Estado: propuesta pendiente de ratificación. F07 cerrada por el PO (PERF01–04).

## Contexto
LIONSUN es una vitrina comercial mayorista Astro SSG, inicialmente 10–15 productos, sin backend, base de datos ni pagos. Se preservan los requisitos F02–F07, el repositorio privado y la autorización explícita por revisión.

## Comparación documental
| Alternativa | Base mensual USD | Evaluación |
|---|---:|---|
| Cloudflare Workers Static Assets Free | 0 | Preferida, recomendación actual de Cloudflare para proyectos nuevos |
| Cloudflare Pages Free | 0 | Alternativa estática |
| Netlify Free | 0 | 300 créditos mensuales; suspensión al agotarlos |
| Vercel Pro | desde 20 | Alternativa comercial de pago, un usuario |
| Vercel Hobby | 0 | Excluir: condiciones restringen uso comercial |

## Decisiones propuestas
- HOST01: seleccionar condicionalmente Workers Static Assets Free, exclusivamente archivos estáticos de dist/, sin script Worker ni SSR. Confirmar condiciones aplicables al uso comercial y cuenta antes de activar.
- HOST02: conservar portabilidad del artefacto Astro; Pages y Vercel Pro como alternativas, sin dependencias runtime del proveedor. Wrangler podrá evaluarse como herramienta de despliegue, no dependencia de la web; instalación no autorizada.
- HOST03: minimizar costo recurrente; no contratar servicios de pago ni activar facturación automática sin autorización. Dominio, video, analítica, impuestos y renovación se cotizan separadamente. El ahorro base frente a Vercel Pro de un usuario es USD 240/año, sin extras.
- HOST04: condicionar adopción definitiva a prueba de seguridad, calidad y operación: HTTPS, dominio, 404 real, cabeceras, preview privado y noindex, rollback, integridad de dist/ y aprobación por revisión. No crear cuentas ni desplegar en esta fase.

## Límites y riesgos
Workers Free: solicitudes a assets estáticos gratuitas e ilimitadas; 20.000 archivos por versión, 25 MiB por archivo. No confundir con cuotas de ejecución de código Worker. No garantía de gratuidad perpetua ni SLA. El acuerdo self-serve contempla entidades y servicios gratuitos, sujetos a términos específicos y límites; confirmar aceptación y elegibilidad comercial efectiva. El plan Free de Application Services es distinto del plan Workers Free.
Workers Static Assets no soporta respuestas parciales Range (devuelve archivo completo); video con capítulos requiere evaluación separada F08-02. No añadir R2 ni Stream sin aprobación. Preview noindex no sustituye control de acceso. Verificar todos los aliases públicos, incluida URL de workers.dev. Mantener una copia del artefacto autorizado y su identificación para recuperación independiente del proveedor.

## Criterios candidatos
H-T01: confirmar condiciones comerciales y costo del plan.
H-T02: servir dist/ sin backend, comprobar rutas directas y 404 HTTP.
H-T03: validar HTTPS, cabeceras y privacidad de preview con acceso no autenticado denegado.
H-T04: verificar control explícito de producción, versión y rollback.
H-T05: comprobar límites de archivos y transferencia; no desplegar borradores.
H-T06: comprobar ausencia de cargos no autorizados y portabilidad.

## Pendientes
F08-02: dominio y DNS, certificados, video, analítica, privacidad y costos reales. F08-03: estrategia de despliegue, rollback y cierre. F10: integración Git/CI y pruebas. No se ha inspeccionado la cuenta ni ejecutado despliegues; CC-01 sigue excluido. El proveedor es una propuesta, no contratación.

## Referencias oficiales consultadas (2026-12-26)
- https://developers.cloudflare.com/workers/best-practices/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/headers/
- https://developers.cloudflare.com/workers/previews/custom-domains/
- https://developers.cloudflare.com/workers/versions-and-deployments/
- https://www.cloudflare.com/terms-update/
- https://vercel.com/legal/terms
- https://vercel.com/pricing
- https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/
- https://www.netlify.com/pricing/
