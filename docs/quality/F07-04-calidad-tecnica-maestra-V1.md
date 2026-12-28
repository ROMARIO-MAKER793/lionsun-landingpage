# Calidad técnica maestra V1.0 — LionsunLandingV2
26/12/2026. Cierre propuesto; 12 decisiones ratificadas, 4 pendientes. Contrato documental, no certificación ni ejecución.

## Registro de decisiones
- SEO01–04 aprobadas: B2B, metadata centralizada, indexación publicada, retired 200 noindex, filtros canonical base, draft ausente, 404 real, sitemap/robots, JSON-LD veraz, Open Graph y Search Console.
- SEC01–04 aprobadas: repositorio privado/MFA, dependencias, permisos mínimos, revisión exacta autorizada, HTTPS/headers, XSS, recursos privados, privacidad y analítica mínima, incidentes/rollback.
- ACC01–04 aprobadas: WCAG 2.2 AA, 44 px principales, contraste, semántica, teclado, foco, multimedia, movimiento reducido, mejora progresiva, auditoría manual y automática.
- PERF01–04 propuestos: métricas y presupuestos, optimización nativa, protocolo de prueba, gate maestro. Ver F07-04 para valores y condiciones.

## Coherencia y dependencias
Se preservan RF01–07, modelo F03, Design System F04, ADR F05 y Motion F06. No se amplía MVP comercial. Aviso privacidad aprobado en SEC03: ruta /privacidad propuesta, enlace footer, contenido e indexación por confirmar con PO y requisitos legales; no inventar datos. Noindex histórico requiere rastreo permitido. Sitemap solo canónicas indexables; preview acceso restringido. Analítica solo si proveedor y privacidad aprobados; contacto nunca bloqueado. CSP verificar scripts/JSON-LD y hosting, no relajar sin justificación. Recursos draft ausentes en dist y repo privado. AA no se acredita con Lighthouse. Sin datos reales CWV antes de producción, usar laboratorio y seguimiento. Menú móvil no modal; filtros/visor modales, fondo inerte. No modificar diseño sin autorización. No video si falta alternativa accesible, utilizar fotografías reales.

## Trazabilidad y gate
F07-01: SEO-T01–09 (en original S01–09). F07-02: SEC-T01–10. F07-03: ACC-T01–12. F07-04: PERF-T01–10. Total 41 grupos candidatos de esta fase, no casos ejecutados; puede haber solapamientos. Gate acumulativo con requisitos y Motion anteriores, no duplicar pruebas si una evidencia cubre varios criterios. Registrar revisión, responsable, resultado PASS/FAIL/BLOCKED/N/A justificado, evidencia y excepciones permitidas. Preproducción: todos controles obligatorios aplicables con evidencia y aprobación explícita; objetivos de rendimiento no alcanzados necesitan corrección o excepción aprobada con motivo/impacto. Postproducción: smoke y seguimiento campo, revertir si crítico. F10 concreta matriz y responsables.

## Pendientes trasladados
F08: proveedor/plan, dominio, DNS, HTTPS, CSP/headers, repositorio y preview, rollback, video, analítica y aviso con datos reales. F10: versiones/estado local, pruebas, automatización y dispositivos; F11 implementación. Recursos finales, contacto oficial y referencia mobile pendiente. CC-01 fuera MVP. No dependencias, Git ni Codex autorizados. Skills candidatas existentes, ninguna creada. No se garantiza ranking, cumplimiento legal, conformidad WCAG o rendimiento medido.
