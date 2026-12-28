# F05-01 — Revisión del stack y arquitectura existente
Fecha: 24/12/2026. Estado: propuesta para ratificación. F04 cerrada por autorización del PO en conversación. CC-01 pendiente y excluida.

## Evidencia y límites
Fuente: informe original de Codex del 18/12/2026 (`Markdown pegado.md`), secciones 1–5 y auditorías de SEO/rendimiento/pruebas; actas F03-07 y F04-07, aprobadas posteriormente por el PO. No se dispone del árbol fuente ni acceso al equipo local en esta revisión. No se ha ejecutado ninguna comprobación del repositorio ni de versiones actuales. Los resultados históricos no certifican el estado al 24/12. No se propone actualización de paquetes ni ejecución de Codex sin autorización.

## Línea base histórica
- Rama feat/v2-mobile-menu, 6dc44ff, limpia, tres commits delante de main c98be5c; fix/v1-functional a2f6515, mismo árbol que ea80afd. Remotos coincidentes en fecha de auditoría.
- Astro 7.3.2, Tailwind y plugin Vite 4.3.3, Montserrat Variable 5.3.0, Sharp 0.35.4, Astro Check 0.9.10, TS 5.9.3, Node 22.23.2, pnpm 10.34.5. Son versiones reportadas, no últimas verificadas. Node >=22.12.0 según informe.
- Salida estática y única ruta `/`. BaseLayout utilizado, index compone secciones, Header con script de cliente, contact.ts centralizado, global.css, assets/images. Datos aún incrustados en secciones.
- Build, Astro Check, TypeScript y diff --check pasaron históricamente. Sin scripts check/lint/test; packageManager no fijado.

## Propuesta de reutilización
Conservar Astro, Tailwind, TS, Sharp, Montserrat y pnpm. Aprovechar BaseLayout, contacto centralizado, organización por secciones y comportamiento accesible del menú; revisar contratos y estilos, no copiar sin verificar. Adaptar Header, Footer, Hero, CategorySection y ProductCard; reorganizar ProductSection/WhyLionsun según la nueva secuencia. No eliminar plantillas antiguas sin comprobar referencias. Mantener salida estática como hipótesis para F05-02; JS puntual, sin framework cliente por defecto. No backend, CMS, BD, inventario, SKU ni panel. Un modelo Product, doce campos persistidos, tallas derivadas, carpetas por código candidatas, borradores excluidos del artefacto público. F05-04 decidirá mecanismo concreto.

## Brechas y destino
| Evidencia histórica | Prioridad propuesta | Resolución |
|---|---|---|
| Solo ruta raíz; tarjetas sin fichas; colecciones enlazan WA | Alta | F05-02/04 rutas y catálogo |
| Hero recortado 1024/1280 por traslaciones negativas; CTA móvil oculto | Alta | Implementación UI y regresión F10 |
| Foco de tarjeta recortado | Alta | F07/F10 accesibilidad |
| Datos embebidos | Alta | F05-04 fuente única y validación |
| Sin srcset/sizes; 10 WebP 1.65 MiB en conjunto, Hero 337.5 KiB | Media | F05-06/F07 imágenes y mediciones |
| Canonical/og:url localhost, imagen social inexistente | Alta | F07/F08 SEO y dominio |
| URL histórica 404 DEPLOYMENT_NOT_FOUND, dashboard no verificado | Alta para publicar | F08 |
| Sin scripts de comprobación/pruebas, gestor sin fijar | Media | F05/F10 reproducibilidad |
| Recursos finales, contacto y dominio no confirmados | Bloqueante publicación según contrato | F07/F08 |

## Decisiones candidatas
A01 conservar stack auditado como línea base, sin upgrades automáticos. A02 evolución incremental sobre código existente, preservar comportamiento útil y sustituir solo lo necesario según F02/F04. A03 salida estática como hipótesis, JS mínimo y no nuevos frameworks/backends sin ADR justificado. A04 verificar baseline local antes de implementar y registrar brechas, sin modificar ramas ni dependencias. No son ADR definitivos hasta ratificación; F05-02 a F05-07 concretan mecanismos.

## Verificación local pendiente (solo tras autorización)
Solicitar a Codex inventario local de solo lectura: rama, HEAD, estado, diferencias, manifiesto y lockfile, versiones runtime, scripts, rutas, configuraciones y árbol relevante; redactar resultados con evidencia de archivo/línea y diferencias frente a 18/12. No instalar, ejecutar build, actualizar refs, editar, hacer commit, merge o deploy en esa revisión inicial. Comprobaciones que produzcan archivos o requieran dependencias se autorizan aparte. Si diverge de baseline, revisar impacto antes de congelar arquitectura. No se ha emitido prompt de ejecución.

## Dictamen
Base históricamente recuperable, apta para análisis de arquitectura sin reescritura. Estado actual no verificado; ninguna prueba nueva. F05-02/03 siguientes: rutas/renderizado y responsabilidades de módulos. No se modificó repositorio ni se crearon skills. Mantener alcance congelado y decisiones de fases previas.
