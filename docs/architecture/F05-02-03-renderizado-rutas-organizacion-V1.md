# F05-02/03 — Renderizado, rutas y organización del código V1
Estado: propuesta para ratificación. A01–A04 ratificadas por el PO. CC-01 pendiente, fuera del alcance. Sin implementación.

## Fuentes y límites
F02 especificación funcional maestra V1.0 (RF01, RF03–07), F03-05 modelo lógico y F03-06 validación comercial, F04-07 Design System maestro y F05-01 línea base histórica. Revisados los documentos locales F02, F03-05, F04-07 y F05-01. Referencia oficial Astro: https://docs.astro.build/en/guides/routing/ y https://docs.astro.build/en/reference/routing-reference/. No se ha inspeccionado repositorio vivo ni validado API contra la versión instalada; los nombres de archivos son candidatos, no inventario existente.

## Renderizado
SSG para todas las páginas públicas; sin SSR, API, servidor de aplicación, framework cliente ni CMS. Compilar y desplegar cada revisión aprobada. Astro genera HTML, CSS, scripts puntuales y recursos. getStaticPaths genera fichas desde los registros públicos autorizados; no inferir productos a partir de combinaciones. El HTML base del catálogo contiene enlaces a todos los publicados; mejora progresiva JS aplica filtros, orden y límite inicial 12 +12. Sin JS se muestran todos los publicados y navegación/contacto básicos; no depender de una lista descargada posteriormente. No flash artificial ni ocultar el contenido si falla inicialización. Evaluar coste de HTML y recursos si aumenta significativamente el catálogo; no imponer arquitectura de gran escala ahora.

## Rutas y estados
| Ruta | Archivo candidato | Resultado |
|---|---|---|
| / | src/pages/index.astro | Landing |
| /catalogo | src/pages/catalogo/index.astro | Catálogo |
| /catalogo/[slug] | src/pages/catalogo/[slug].astro | Ficha publicada o histórica |
| inexistente | src/pages/404.astro | HTTP 404 real, verificar en hosting |
Anclas /#colecciones, /#calidad, /#fabricacion, /#mayoristas; compensar navbar fijo, no nuevas páginas. Slug estable único, no derivarlo cada vez del nombre. Publicado: ficha HTTP 200, catálogo y relacionados, CTA específico. Retirado: ficha HTTP 200 histórica, aviso y alternativas, sin CTA específico, flotante general. Borrador/inexistente: 404; no generar ruta, metadatos, JSON público ni activos privados. Reservar identificadores históricos; cambios excepcionales autorizados con redirección permanente si cambia URL. Indexación histórica y política canonical/trailing slash se resuelven F07/F08 sin duplicar URL. No fallback SPA que devuelva 200 a rutas inexistentes.

## URL del catálogo
Parámetros candidatos publico=varon|dama|ninos, tipo=talonera|tobillera, tejido=felpa|delgado, q=texto. Ausencia equivale a todos o búsqueda vacía. Combinaciones AND, valores inválidos ignorados individualmente, no generar rutas estáticas para combinaciones. Parámetros leídos en navegador; HTML inicial general en SSG, no prometer filtrado sin JS. Colecciones enlazan categoría explícita; navbar Catálogo enlaza limpio. Evitar insertar consultas como HTML. Filtrar dataset completo antes del límite; búsqueda según RF03. F05-05 define history, restauración de cantidad/scroll y contexto original de relacionados; no usar history.back indiscriminado. Parámetros no se incluyen en cotización. Metadatos y canonical base en F07.

## Organización candidata (adaptar al árbol existente)
```
src/
  pages/
    index.astro
    404.astro
    catalogo/
      index.astro
      [slug].astro
  layouts/
    BaseLayout.astro
  components/
    layout/       # Header, Footer, FloatingContact
    ui/           # acciones, iconos, títulos, estados realmente compartidos
    landing/      # Hero, colecciones, calidad, fabricación, mayoristas
    catalog/      # ProductCard, ProductGrid, CatalogControls, ColorSwatches
    product/      # ProductGallery, ProductInfo, RelatedProducts
  content/
    productos/   # carpeta por código; ubicación y formato candidatos F05-04/06
  config/         # contact.ts y configuración institucional única
  lib/
    catalog/      # acceso/validación build, reglas puras reutilizables
    contact/      # construcción de enlaces y mensajes
  scripts/        # interacciones cliente por página/componente
  styles/         # global.css, tokens centralizados
  assets/         # imágenes institucionales procesables
public/           # solo activos explícitamente públicos (favicon, etc.)
docs/             # contratos y ADR
```
No mover archivos solo por estética; conservar nombres y ubicaciones existentes si cumplen responsabilidades. No crear carpetas vacías, barrel files, capas repository/service/controller ni layouts extra sin necesidad. BaseLayout gestiona head, estructura global, header/footer/contacto; páginas orquestan datos y componentes; componentes presentan props; reglas de negocio puras fuera de UI; scripts del navegador no importan fuentes privadas ni cargadores build. Separar módulos build-only de funciones compartibles, entregar únicamente datos públicos mínimos. No copiar el catálogo completo ni originales/borradores a public. Fuente única de productos, número y datos institucionales. Estilos globales contienen tokens; estilos específicos locales; no duplicar paleta. Reutilizar ProductCard para relacionados y no generalizar secciones cinematográficas.

## Criterios candidatos de verificación (no ejecutados)
1. Una nueva oferta válida genera una ficha sin cambiar plantilla ni rutas manuales.
2. Publicados accesibles desde catálogo incluso sin JS; retirados solo ficha histórica, borradores ausentes también de recursos y datos distribuidos.
3. URL inexistente y borrador devuelven HTTP 404 real en hosting, sin redirección SPA.
4. Colecciones enlazan filtro correcto y navbar catálogo limpio; parámetros inválidos no rompen válidos.
5. Filtros operan sobre todos los publicados, límite 12 +12 solo con mejora JS, retorno contextual según RF03.
6. Header/footer y número oficial únicos; related y catálogo comparten fuente; no dependencia cliente de archivos privados.
7. Build, check y revisión de enlaces/artefactos sin fugas; comprobaciones actuales pendientes.

## Ratificación propuesta
T01 SSG, HTML primero y JS puntual, rebuild por revisión. T02 rutas mínimas, plantilla dinámica estática y estados según F02/F03. T03 parámetros URL candidatos, mejora progresiva y contexto diferido F05-05. T04 organización por responsabilidad, reutilización incremental y frontera build/cliente. F05-04 decide formato y validación concreta, F05-05 estado, F05-06 imágenes, F05-07 ADR. Sin instalar dependencias, editar repositorio, emitir prompts de Codex, commit ni deploy.
