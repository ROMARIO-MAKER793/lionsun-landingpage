# F08-02 — Dominio, DNS, HTTPS, video y analítica
Fecha: 26/12/2026. Estado: propuesta para aprobación. HOST01–HOST04 ratificadas. Sin contratación ni cambios de infraestructura.

## Dominio y DNS
Preferencia lionsun.pe, alternativas lionsun.com y lionsun.com.pe. Disponibilidad de los tres no confirmada: consultas directas no accesibles. Verificar titularidad, marca y precio final antes de comprar. Punto.pe: .pe y .com.pe S/110 por año, 2 años S/200, 3 S/295, 4 S/385, 5 S/465, impuestos incluidos. Cloudflare Registrar .com estándar US$11.17 registro y renovación, sujeto a precio final y disponibilidad. Un dominio por un año inicialmente; titular legítimo, cuenta propia, 2FA, control de renovación y recuperación. Registrar .pe en Punto.pe; DNS en Cloudflare previa verificación de delegación y registros existentes. Apex canónico, www redirige permanentemente preservando ruta y consulta; HTTP a HTTPS. Universal SSL gratuito. DNSSEC tras comprobar soporte DS y HSTS tras validar HTTPS, sin preload ni includeSubDomains por defecto. No alterar MX/TXT existentes sin revisión. Configuración site de Astro, canonical, sitemap, OG y WhatsApp usan origen oficial. No registrar dominio todavía.

## Video
Workers Static Assets no soporta solicitudes Range parciales: devuelve archivo completo 200. Preferir Cloudflare R2 Standard como candidato condicionado a video real, aprobación de facturación y prueba de Range 206/Content-Range en dominio público de producción media.<dominio>. Bucket dedicado exclusivamente a material autorizado; sin r2.dev en producción ni credenciales en navegador. MP4 H.264/AAC como candidato, fast start, subtítulos WebVTT cuando corresponda, portada local, preload none y src asignado al solicitar reproducción; capítulos del mismo video con seek, preservando pausa/reproducción; probar Safari/Chrome, CORS si requerido, CSP media-src, subtítulos y fallback. No publicar video hasta verificar compatibilidad, derechos, accesibilidad, condiciones y costos. R2 Standard incluye 10 GB-mes, 1 millón operaciones A y 10 millones B mensuales, egress gratuito; excesos facturables. Tarifa Standard de almacenamiento cambia el 01/01/2027 según documentación; revisar antes de activar. Alertas de consumo no son límites duros. Stream alternativa de pago US$5/mes por 1000 minutos de capacidad + US$1/1000 minutos entregados. Alternativa estática de fotos reales aprobada desde F02, sin video no hay bloqueo. No activar R2/Stream ni comprar servicios.

## Analítica
Cloudflare Web Analytics no admite eventos personalizados; no satisface whatsapp_click por sí solo. Umami Cloud Hobby candidato: 1 sitio, 100000 eventos mensuales; cada propiedad cuenta como evento, sin cookies según proveedor, pero no equivale a ausencia de tratamiento de datos. Verificar elegibilidad comercial, términos, datos por defecto, transferencias, retención, privacidad y consentimiento aplicable antes de activar. Usar un solo proveedor inicialmente; desactivar auto pageviews si solo se mide contacto, excluir query/hash/referrer sensible y URLs de destino; inspeccionar payload real y no activar si no cumple. Evento whatsapp_click con source, page (tipo de página), context y product_code solo si corresponde. Sin teléfono, texto de búsqueda, mensaje, ID de sesión propio ni identificación personal. Sin identify, publicidad ni grabación. Enlace HTML real, no bloquear ni esperar respuesta, registrar una vez por activación válida, pruebas con bloqueador/sin JS. Si no se aprueba proveedor, conservar contrato pero analítica desactivada; cualquier lanzamiento sin medición aprobada requiere resolver el requisito RF05 con PO. Search Console independiente para SEO. Sin backend adicional.

## Costos
Escenario base .pe S/110/año + hosting US$0 + SSL/DNS US$0. R2 y Umami US$0 solo si elegibles y dentro de cuotas; no garantizar factura cero. Stream no autorizado. No contratar correo empresarial inicialmente.

## Decisiones candidatas
INF01: dominio preferido .pe condicionado a disponibilidad y aprobación de compra; un dominio inicialmente.
INF02: DNS Cloudflare, HTTPS, canonical y redirecciones, protección de cuentas y renovación.
INF03: video R2 Standard candidato condicionado a facturación y pruebas; alternativa estática válida.
INF04: Umami Cloud Hobby candidato condicionado a privacidad, términos, payload y prueba de eventos; Search Console independiente.

## Validaciones candidatas
INF-T01 titularidad y tarifa final; INF-T02 DNS y registros existentes; INF-T03 HTTPS/redirecciones; INF-T04 canonical y URLs; INF-T05 video Range y capítulos; INF-T06 accesibilidad, fallback y privacidad del bucket; INF-T07 cuotas y facturación; INF-T08 evento único y payload; INF-T09 fallo analítico no bloquea contacto; INF-T10 aviso de privacidad y autorización explícita.

## Referencias oficiales consultadas
- https://punto.pe/tarifas.php?v1=s
- https://pricing.registrar.cloudflare.com/?q=com
- https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/r2/pricing/
- https://developers.cloudflare.com/r2/buckets/public-buckets/
- https://developers.cloudflare.com/stream/pricing/
- https://developers.cloudflare.com/web-analytics/faq/
- https://umami.is/pricing
- https://docs.umami.is/docs/tracker-configuration
- https://docs.umami.is/docs/track-events

Limitaciones: revisión documental, no se han creado cuentas, comprado dominios, configurado DNS, ejecutado pruebas, instalado dependencias ni modificado Git. CC-01 fuera del MVP. Pendientes número oficial, identidad legal, dominio, video, privacidad y autorización de servicios.
