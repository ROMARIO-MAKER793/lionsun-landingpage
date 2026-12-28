# F05-06 — Procesamiento y organización de recursos V1
Estado: propuesta para ratificación. No implementada.

## Contrato
Preservar F03, F04 y F05-04: un JSON por producto, imágenes locales relativas a su carpeta, 1–3 fotografías reales, primera principal. Originales maestros separados del sitio. No modificar diseño tejido, colores, marca ni proporciones. Los borradores nunca se emiten al sitio público.

## Arquitectura propuesta
- M01: Astro assets y Sharp existentes, procesamiento en build estático; WebP como salida fotográfica inicial. Usar Image/getImage y metadatos importados; verificar resolución de imágenes relativas desde Content Collections JSON con la versión instalada. Si el helper image() no resuelve el contrato, usar un resolver local en compilación sin cambiar JSON. No añadir un pipeline paralelo sin necesidad.
- M02: variantes responsivas con srcset y sizes ajustados al ancho real de cada tarjeta/galería; preservar proporciones y dimensiones intrínsecas. Catálogo/relacionados 3:4, detalle móvil 3:4, desktop 4:5. Recorte controlado o contain cuando se pierda información. Visor proporcional sin ampliación artificial. Candidatos de ancho: tarjeta 320/480/600/800; detalle 480/768/900/1200; visor hasta 1500, limitados por original. No generar todas las variantes para cada uso indiscriminadamente. Hero puede requerir encuadres propios por dispositivo. Priorizar exclusivamente el recurso LCP probable; imágenes inferiores lazy; visor de alta resolución bajo demanda, enlaces a imagen funcionales sin JS. Dimensiones reservadas; sin descargar imágenes inexistentes.
- M03: src/content/productos/CODE/datos.json y fotografías; src/assets/brand, landing, fallback para recursos compartidos (nombres candidatos); public solo archivos destinados a exposición directa, como favicon y video autorizado si se elige alojamiento propio. Originales maestros fuera de dist y preferentemente fuera del repositorio web. No generar archivos manuales por resolución. Validar rutas relativas confinadas a carpeta, sin traversal, enlaces externos ni symlinks que escapen; existencia, formato decodificable, dimensiones, texto alternativo y correspondencia con producto. JPG/PNG/WebP como entradas candidatas; no agrandar fuentes pequeñas. Advertir resolución insuficiente y requerir revisión si afecta legibilidad. Borradores incompletos permitidos según F05-04, pero sin conflictos de identidad ni JSON ilegible. Procesar solo imágenes de publicados y retirados autorizados. Verificar artefacto final, incluidos recursos importados indirectamente; no asumir que filtrar registros excluye automáticamente sus archivos. Repositorio público no proporciona confidencialidad a borradores: confirmar acceso o mantener recursos privados fuera de él.
- M04: video manual, poster real, preload none como candidato, playsinline, controles accesibles, subtítulos si hay voz relevante; capítulos sobre mismo video, conservar estado de reproducción; no autoplay ni descargas pesadas iniciales. Si falta video o falla reproducción, mostrar fotos reales y contenido de fabricación. Selección de alojamiento y formatos definitivos en F08; presupuestos y mediciones en F07. Logos oficiales sin redibujar; SVG autorizado y seguro o PNG transparente, según fuente. Favicon e imagen social confirmados antes de publicar.

## Criterios de aceptación candidatos
1. Añadir producto válido con una foto genera tarjeta y ficha sin tocar componentes.
2. Añadir dos vistas permite navegación y visor sin placeholders.
3. srcset/sizes corresponden a anchos reales y no amplían el original.
4. Encuadre conserva puño, talón, puntera y logotipo en ambos ratios.
5. Imágenes inferiores y visor no compiten con el recurso LCP inicial.
6. Borradores y originales privados ausentes de dist, HTML y recursos referenciados; verificar build limpio con marcador de prueba.
7. Archivo inexistente/corrupto de producto publicado bloquea publicación; fallo runtime muestra respaldo con dimensiones reservadas.
8. Video ausente o fallido mantiene contenido real, navegación y contacto.
9. Build reproducible en entorno existente; medir duración y tamaño de salida en F07, sin prometer cifras.
10. Revisar calidad comercial y accesibilidad en mobile/desktop antes de autorización.

## Referencias y límites
Documentación oficial consultada: https://docs.astro.build/en/guides/images/ y https://docs.astro.build/en/reference/modules/astro-assets/. La compatibilidad exacta, resolución del helper, variantes emitidas y exclusión de borradores requieren prueba local. No hay ejecución de build, cambios Git, instalaciones ni pruebas reales. CC-01 sigue pendiente. Nombres físicos, anchos y formatos son propuestas; recursos reales, dominio, alojamiento de video y presupuestos pendientes.
