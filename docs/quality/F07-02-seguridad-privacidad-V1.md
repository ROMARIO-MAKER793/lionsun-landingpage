# F07-02 — Seguridad y privacidad V1

Estado: propuesta para ratificación SEC01–SEC04. SEO01–SEO04 aprobadas. Alcance: sitio estático comercial, sin backend propio, autenticación, pagos ni formularios. No implica certificación de seguridad o cumplimiento legal.

## SEC01 — Repositorio y cadena de suministro
- Repositorio privado, MFA en GitHub, hosting y registrador; permisos mínimos, revisión de cambios y protección de rama según plan disponible. Sin secretos en Git, HTML, JS, logs o variables públicas; rotar credenciales expuestas, incluso si se borran del último commit.
- Lockfile versionado e instalación reproducible (`pnpm install --frozen-lockfile`); auditar dependencias directas y transitivas, evaluar impacto de vulnerabilidades y actualizar de forma controlada. Hallazgos críticos/altos explotables sin mitigación bloquean publicación; excepciones documentadas, justificadas y aprobadas.
- Preview con control de acceso real, no solo noindex; publicar exclusivamente revisión aprobada por PO. Verificar número oficial de WhatsApp y dominio en cada release. Mantener rollback probado y copias de fuentes. Sin permisos generales a Codex para commit, merge o despliegue.

## SEC02 — Navegador y recursos públicos
- HTTPS válido y redirección HTTP; HSTS tras comprobar HTTPS; no preload/includeSubDomains sin revisión. Cabeceras candidatas: CSP restrictiva, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin (o más estricta), Permissions-Policy restringiendo cámara/micrófono/geolocalización, frame-ancestors 'none' y X-Frame-Options DENY como respaldo si no se necesita incrustación.
- CSP: probar política en preview, permitir únicamente orígenes necesarios; hashes para scripts inline estáticos cuando proceda; evitar unsafe-eval y autorizaciones amplias. Report-only no equivale a protección aplicada. Verificar Astro, JSON-LD, video y contacto; configuración final en hosting F08.
- Entradas URL y sessionStorage no confiables; enumeraciones, límites razonables y salida escapada/textContent; no innerHTML con datos no confiables, eval ni redirecciones arbitrarias. URLs de retorno internas y validadas. WhatsApp HTTPS a destino oficial fijo, mensaje codificado; noopener noreferrer si abre pestaña nueva. No confiar en validación cliente como control de acceso.
- Excluir borradores y sus recursos del artefacto, incluidos bundles, mapas de fuente y datos serializados. Comprobar dist limpio y acceso directo a rutas/archivos. Revisar EXIF/GPS, documentos, rostros y permisos de imágenes; originales separados. No almacenar información sensible en repositorio público ni confiar en robots.txt.

## SEC03 — Privacidad y medición mínima
- No formularios ni cuentas ni publicidad comportamental ni identificadores persistentes en MVP. sessionStorage solo contexto funcional temporal por pestaña, sin datos personales intencionales; no enviar búsquedas, URLs completas con parámetros, mensajes o identificadores de contexto a analítica.
- Evento aprobado whatsapp_click: source, page (categoría o ruta canónica sin query), context, product_code cuando corresponda. Una activación, no bloquear enlace si analítica falla. No equivale a venta o mensaje enviado. Proveedor pendiente F08; evaluar cookies, IP, registros, transferencias, retención, contratos y base jurídica antes de activar. Sin proveedor aprobado, no tracking externo; mantener contacto disponible.
- Aviso de privacidad accesible desde footer (contenido jurídico por confirmar; ruta a ratificar si necesaria). Identidad del responsable, finalidad, datos, destinatarios, conservación, derechos y canal de atención; distinguir web de conversaciones comerciales en WhatsApp. No asumir que sitio sin cookies no trata datos personales: hosting y terceros pueden registrar IP. Consentimiento previo para medición no esencial cuando corresponda; no activar hasta resolver condiciones legales. No incorporar banner genérico por defecto ni declarar cumplimiento sin evaluación.
- Marco peruano: Ley 29733 y DS 016-2024-JUS; revisar obligaciones vigentes según flujo real, incluidas conversaciones comerciales, con responsable/asesoría. El diseño no sustituye revisión legal.

## SEC04 — Quality Gate y respuesta
SEC-T01: acceso privado, MFA y permisos revisados. SEC-T02: lockfile reproducible y auditoría con hallazgos evaluados. SEC-T03: búsqueda/URL/contexto maliciosos no ejecutan código ni redirigen fuera. SEC-T04: dist sin borradores ni secretos. SEC-T05: HTTPS/cabeceras efectivos en hosting y CSP sin romper funciones. SEC-T06: contacto oficial y enlaces seguros. SEC-T07: preview protegido, revisión autorizada y rollback. SEC-T08: fotografías sin datos privados no autorizados. SEC-T09: inspeccionar solicitudes, cookies, almacenamiento y payload de analítica; comprobar fallo y ausencia de duplicados. SEC-T10: aviso y obligaciones de privacidad revisados antes de activar tratamiento correspondiente.

Incidente: contener (suspender despliegue o revertir), revocar/rotar accesos afectados, preservar evidencias, evaluar alcance y obligaciones de notificación, corregir y verificar antes de republicar. Responsable comercial PO; operadores y contactos de hosting por confirmar F08. No se crea nueva skill; ampliar web-resilience-validation y commercial-contact-validation candidatas.

## Pendientes y límites
Repositorio y plan de hosting no inspeccionados; cabeceras, auditoría, privacidad y pruebas no ejecutadas. Proveedor analítico, retención, aviso, dominio, número oficial y permisos por confirmar. CC-01 fuera de MVP. No cambios Git, instalaciones ni ejecución de Codex. Los controles anteriores son propuestas, no resultados.

## Referencias consultadas
- https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- https://www.gob.pe/institucion/anpd/normas-legales/6554453-n-016-2024-jus
