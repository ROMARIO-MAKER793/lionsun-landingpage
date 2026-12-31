# Continuidad de B06 y B07

## Respaldo

Rama: `feat/landing-v2`. Remoto: `https://github.com/ROMARIO-MAKER793/lionsun-landingpage.git`.

Mensaje del commit de este respaldo: `feat(catalog): implementar catalogo funcional y detalle de producto`.

Para obtener su hash exacto, incluso después de otros avances:

```powershell
git log -1 --format=%H -- docs/development/F11-B06-B07-continuidad.md
```

Base anterior: `dfbc0b18f1b78d1de5ff6d61fc471efebe133491` (cierre REC). El commit que incorpora esta nota consolida el avance actual; no declara el cierre definitivo de B06/B07 ni autoriza un despliegue.

## Estado funcional

- B06-01: tarjeta editorial abierta, imágenes 3:4, sin códigos visibles; cuatro columnas amplias, tres intermedias y dos mobile cuando caben. Alineación mobile de títulos de hasta dos líneas, metadatos, colores y botón Ver producto.
- B06-02: búsqueda AND insensible a mayúsculas/tildes, filtros por público/tipo/tejido, parámetros `publico`, `tipo`, `tejido`, `q`, estados sin coincidencias y limpieza independiente. Warm Editorial Filters opción B: buscador blanco, cápsulas, estados activos, SVG y contador adicional de Tipo/Tejido. Mobile conserva borrador/aplicar/cancelar/limpiar y foco del diálogo.
- B06-03: 12 resultados iniciales y Ver más de 12 en 12. Restauración de criterios, cantidad y scroll por history.state y sessionStorage contextual; navbar Catálogo inicia una consulta limpia. Sin JavaScript permanecen accesibles todos los registros publicados.
- B07: rutas estáticas de detalle, enlaces reales desde tarjetas, colores con nombres, tallas infantiles, WhatsApp contextual, visor accesible y hasta tres relacionados mediante B03. Imagen 4:5 desktop y 3:4 mobile. Una sola foto sin miniaturas ni controles falsos; estructura preparada para hasta tres existentes. Borradores/inexistentes con 404; retirados preparados para ficha histórica y contacto general.

Los quince modelos simulados se generan en memoria en `src/lib/catalog/development.ts`, importado exclusivamente en desarrollo desde `collection.server.ts`. No pertenecen a Content Collections. El registro fuente `src/content/productos/TA1B/datos.json` continúa en `draft`; su WebP aprobado está incluido en Git y se reutiliza para todas las simulaciones. No cambiar estados comerciales para habilitar la prueba. La compilación de producción debe excluir las simulaciones, sus rutas y sus imágenes; actualmente no hay productos comerciales publicados aprobados y producción muestra el estado de catálogo vacío.

## Continuar en otra computadora

Requisitos: Git, Node.js >=22.12.0 y pnpm. Conservar `pnpm-lock.yaml`; instalar las versiones bloqueadas, sin actualizar dependencias.

En una carpeta nueva (comandos para Windows):

```powershell
git clone --branch feat/landing-v2 --single-branch https://github.com/ROMARIO-MAKER793/lionsun-landingpage.git
cd lionsun-landingpage
pnpm.cmd install --frozen-lockfile
pnpm.cmd exec astro dev --background --host 127.0.0.1 --port 4321
```

Si el repositorio ya existe, revisar y conservar primero sus cambios locales; actualizar esta rama mediante `git fetch origin` y `git pull --ff-only` cuando el checkout permita la actualización segura.

Consultar AGENTS.md y los contratos antes de continuar. Gestionar el servidor con `pnpm.cmd exec astro dev status`, `logs` y `stop`, respetando cualquier servidor que el PO ya esté usando.

Rutas de revisión:

- `http://127.0.0.1:4321/catalogo`
- `http://127.0.0.1:4321/catalogo?publico=varon&tipo=talonera&tejido=felpa`
- `http://127.0.0.1:4321/catalogo/catalogo-simulacion-1`
- `http://127.0.0.1:4321/catalogo/catalogo-simulacion-3` (tallas infantiles)

## Revisiones pendientes y límites

- Revisión visual y funcional definitiva del PO para cerrar B06/B07; el respaldo no implica aceptación comercial definitiva.
- Falta el original gráfico Product Detail Mobile V1.1 en Design Master; mobile sigue los contratos RF-04/F04. No sustituirlo por una referencia histórica.
- Confirmar contenido real, códigos, colores y contacto comercial. `contact.ts` conserva un número marcado como temporal; dominio público/Astro.site y validaciones comerciales integrales siguen pendientes. No inventar un nuevo número o dominio.
- No hay muestra real retirada aprobada para prueba HTTP; las reglas de elegibilidad se validaron en memoria. La galería se probó con la única foto actual. No se declara conformidad WCAG global ni prueba física con lector de pantalla.
- B08 (integración comercial global, flotante contextual y analítica), B09, B10, B11 y B12 no están iniciados por este respaldo.
- Posible refinamiento cromático de Electric Navy pendiente según REC-C; este respaldo no contiene nuevos ajustes visuales.

## Recursos externos

Las imágenes optimizadas necesarias para ejecutar la landing y esta simulación están incluidas en Git. No hay secretos ni servicios externos nuevos requeridos para revisar el proyecto localmente.

Los originales de trabajo de `C:\Users\LIONSUN\Desktop\LIONSUN-RECURSOS\` no están en Git. Para futuras sustituciones o regeneración, trasladar por separado los originales autorizados de Hero, Colecciones, Calidad y Productos; en particular `productos\TA1B\01-principal.png`. Esa ruta es una ubicación de trabajo del PO y no una dependencia absoluta del código. Los informes y capturas temporales de `%TEMP%` tampoco viajan con el repositorio ni son necesarios para ejecutar la aplicación.

Validación de cierre solicitada: Astro check, TypeScript, build y git diff --check, en ese orden; además, comprobar que el artefacto público excluya los datos/rutas/fotografías de simulación. Las evidencias y el resultado exacto se entregan con el hash del respaldo en el informe del PO.
