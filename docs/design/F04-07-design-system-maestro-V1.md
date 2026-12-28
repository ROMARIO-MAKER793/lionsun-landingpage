# LIONSUN — Design System maestro V1.0
Fecha: 22/12/2026. Estado: consolidado, pendiente de autorización formal de cierre F04.

## 1. Ratificación y precedencia
V01–V04, C01–C04, R01–R04 y F01–F04 aprobados expresamente por el PO en las conversaciones respectivas. Los cuatro documentos originales se conservan sin cambios; sus encabezados de propuesta son históricos y esta ratificación actualiza su estado. Los valores candidatos aprobados son referencias de implementación, sujetos a comprobación de ajuste, no mediciones ni garantías de conformidad. CC-01 sigue pendiente y queda fuera del MVP vigente. F02 maestro y resoluciones ratificadas gobiernan comportamiento; F03 gobierna datos (incluidas presentaciones surtidas independientes); F04 gobierna contratos visuales; Design Master V1 gobierna composición artística compatible. Ningún mockup prevalece sobre reglas funcionales explícitas. Cambios sustantivos requieren autorización del PO.

| Bloque | IDs aprobados | Fuente |
|---|---|---|
| Fundamentos | V01 dirección; V02 paleta; V03 tipografía; V04 geometría | F04-01-02-fundamentos-tokens-V1.md |
| Componentes | C01 reutilización; C02 tarjetas/galería; C03 navegación/contacto; C04 footer | F04-03-componentes-reutilizables-V1.md |
| Responsive | R01 composición; R02 catálogo/detalle; R03 interacciones; R04 resiliencia | F04-04-05-responsive-estados-V1.md |
| Recursos | F01 fidelidad; F02 vistas; F03 organización/optimización; F04 calidad | F04-06-direccion-fotografica-recursos-V1.md |

## 2. Tokens de interfaz
| Token | HEX |
|---|---|
| brand | #0056B8 |
| brand-deep | #07366D |
| navy | #071D39 |
| accent-light | #4CB9F2 |
| ink | #10243B |
| muted | #536171 |
| canvas | #F5F5F3 |
| white | #FFFFFF |
| footer | #080B10 |
| line | #D3D9DF |
| whatsapp | #087A36 |
Verde reservado al contacto; paleta de productos independiente. Mantener Montserrat, verificar pesos reales; titulares editoriales 800, cuerpo 400/500, acciones 600/700. Escala mobile/desktop en px de referencia: Hero 32–40/56–72, sección 28–32/40–48, ficha 28–36/40–48, tarjeta 18/20, cuerpo 16/16–18, metadatos 14/14, etiqueta 12–13/13–14, botones 14–16. Interlineados según fuente de fundamentos. Usar unidades relativas y permitir reflujo. Espaciado 4,8,12,16,24,32,48,64,80,96; margen móvil 16–20, intermedio 24–32, escritorio hasta 80 a 1440; contenido ordinario máximo 1280 de referencia. Gap detalle 100 a 1440 como excepción. Radio de foto 4px. Controles táctiles objetivo 44px; flotante 56px candidato. Contraste y fuentes requieren verificación real.

## 3. Composición y componentes
Hero Cinematic Balance A.3 → Colecciones Cinematic Editorial Gallery V2 → Calidad Product Anatomy Experience V1 → Fabricación Cinematic Film V1.1 → Mayoristas Business Growth V1 → Footer Minimal Brand Signature. Alternancia azul/claro/azul noche/blanco/blanco y azul/negro; sin diagonales ornamentales. Catálogo V2.1; detalle desktop V1.2 y mobile V1.1 (original móvil pendiente). No rediseñar ni copiar controles obsoletos.
Inventario conceptual: SiteHeader, ActionLink, WhatsAppLink, FloatingContact, SectionHeading, CollectionCard, ProductCard, ColorSwatches, GalleryControls, ProductGallery, CatalogControls, ProductGrid, FeedbackState, SiteFooter. No obliga a 14 archivos. Secciones cinematográficas específicas; evitar abstracciones universales.
Header fijo compacto, integrado en Hero si contraste suficiente, sólido al salir y en catálogo/detalle. Lupa solo catálogo. Menú móvil superpuesto sin desplazar contenido. Tarjetas enlace único, sin CTA anidados ni precios. Colores informativos: básicos disponibles individualmente; surtidos y diseños composición del conjunto, nombres visibles en ficha y accesibles en tarjetas. Galería 1–3 fotos, primera principal, una sola sin controles de cambio; visor solo foto real. Footer desktop cuatro áreas y marca inferior; mobile negro compacto sin segunda marca grande, Explora/Negocios/Contacto, Contacto inicialmente abierto, máximo uno abierto, permitir cerrar todos. Solo contactos/enlaces reales.

## 4. Responsive e interacción
Umbrales de referencia compactos <640, intermedios 640–1023, amplios >=1024 CSS px; ajustar a espacio real. Catálogo 2 columnas compactas (1 si insuficiente), 2–3 intermedias, 3 amplias. 12 iniciales +12; filtros público/tipo/tejido y búsqueda; desktop inmediato, móvil panel borrador con aplicar/cancelar y accesos rápidos de público. Restaurar contexto de catálogo al regresar incluso a través de relacionados; entrada navbar general. Catálogo/relacionados 3:4, detalle mobile 3:4, desktop 4:5, referencia 600×750 y relacionados 400×533. Detalle apilado hasta que quepan dos columnas. Relacionados hasta 3, scroll horizontal móvil. No scroll horizontal global ni recorte de textos/CTA. Hero sin altura forzada; comprobar 1024/1280.
Calidad cuatro escenas manuales, empieza 01; Fabricación video manual y cuatro capítulos preservan reproducción previa; alternativa real si falta video. Colecciones manuales y controles solo si hay desborde. Hover discreto, foco visible, no depender solo del color; respetar movimiento reducido. Modales: fondo inerte, Escape, foco restaurado y flotante oculto/no enfocable. Menú no modal según RF01. Sin resultados conserva criterios, catálogo vacío tiene estado distinto, 404 real, retirado histórico sin cotización específica y flotante general. Respaldo de imagen no ampliable, texto si falla; video con reintento y alternativa real. Contenido inmediato, dimensiones reservadas, acceso básico a todos los publicados sin JS. Detalles y microcopy en F04-04-05.

## 5. Recursos
Principal real frontal o lateral obligatoria, dos complementarias opcionales, sin marcadores de imágenes pendientes. Conjunto real preferido cuando disponible para surtidos/diseños, no exigido al inicio; composición explícita sin sugerir venta separada. Fidelidad al tejido, logo y colores; retoque de luz/fondo/encuadre permitido sin alterar producto. Original preferente 1500×2000 o superior; derivados orientativos 360/600/900/1200 de ancho, WebP candidato, no ampliar artificialmente. Reservar encuadres, prioridad solo recurso crítico, lazy inferiores, video sin descarga pesada prematura. Carpeta por código, originales separados, referencias y alt; ubicación/formato/pipeline F05. Borradores y sus recursos privados excluidos de distribución pública. Verificar derechos y metadatos sensibles. Mockups no son activos comerciales finales.

## 6. Revisión y handoff
Matriz candidata: 320,360,390,430,639/640,768,1023/1024,1280,1440,1920; orientación, zoom/reflujo, teclado/touch, contraste, movimiento reducido, fallos multimedia, no JS, filtros, retorno y modales. No ejecutada. F05 decide estructura, renderizado, datos, recursos, estado/rutas y reutilización; F06 motion; F07 presupuestos, SEO, seguridad y accesibilidad comprobada; F08 publicación; F09 skills; F10 pruebas y trazabilidad. Reutilizar skills candidatas existentes, ninguna nueva creada. Mantener alcance congelado.
