# LionsunLandingV2 — instrucciones de repositorio

## Alcance y autoridad
Sitio mayorista peruano, Astro SSG, Tailwind, TypeScript, Sharp, pnpm; sin backend propio, CMS, precios, stock ni checkout. CC-01 fuera del MVP. PO autoriza alcance, cambios de diseño, dependencias y publicación. No realizar cambios fuera de la tarea, commits, merges, cambios de rama, compras, despliegues ni activaciones externas sin autorización específica. No revertir cambios ajenos. No revelar secretos. Ante contradicción entre contratos o falta de autorización, informar y detener la acción afectada.

## Antes de trabajar
Inspeccionar instrucciones aplicables, estado Git, scripts y archivos reales; conservar cambios existentes. Consultar solo contratos relevantes por nombre dentro de docs; no asumir que rutas objetivo ya existen. Si no se encuentra una fuente necesaria, reportar BLOCKED para el criterio afectado. Los maestros y ratificaciones posteriores prevalecen sobre propuestas históricas; el diseño aprobado no se sustituye por preferencias del agente. No leer todos los documentos si la tarea es acotada.

## Contratos de referencia
- RF: `F02-especificacion-funcional-maestra-V1.0.md`
- DATA: `F03-05-modelo-logico-restricciones-V1.md`
- UI: `F04-07-design-system-maestro-V1.md`
- ARCH: `F05-07-arquitectura-maestra-V1.md`
- MOTION: `F06-04-motion-system-maestro-V1.md`
- QUALITY: `F07-04-calidad-tecnica-maestra-V1.md`
- INFRA: `F08-03-infraestructura-maestra-V1.md`

## Ejecución
Preservar HTML primero, mejora progresiva, fuente única, accesibilidad WCAG 2.2 AA y contacto real no bloqueante. No exponer borradores ni recursos privados. Reutilizar código útil, sin reescritura innecesaria. Usar las skills locales según alcance. Las cinco skills de validación son de solo lectura respecto al código y datos; se permiten verificaciones locales y artefactos temporales autorizados, no correcciones implícitas. SK006 modifica solo contenido expresamente autorizado. Ninguna skill sustituye pruebas ni autoriza publicación.

## Evidencia
Comprobar package.json antes de ejecutar comandos. `pnpm check`, `pnpm build`, `pnpm validate:catalog` son candidatos/contratos; no inventar scripts ausentes ni instalar herramientas sin autorización. Ejecutar solo verificaciones pertinentes y seguras; build en entorno autorizado, sin sobrescribir artefactos ajenos. Registrar revisión, entorno, comando o pasos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A justificado. No marcar PASS por inspección cuando se exige ejecución. Distinguir resultados parciales de gate global. Reportar cambios, limitaciones y próximos pasos; no publicar automáticamente.

---

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
