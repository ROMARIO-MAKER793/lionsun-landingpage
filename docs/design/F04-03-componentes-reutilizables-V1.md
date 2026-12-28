# F04-03 — Componentes reutilizables V1
Fecha: 22/12/2026. Estado: propuesta para ratificación. V01–V04 aprobadas por el PO. CC-01 pendiente.

## 1. Fuentes y alcance
F02 especificación funcional maestra, F03 modelo lógico ratificado, F04-01-02 tokens ratificados y Design Master V1. Se inspeccionaron en esta ronda V1LIONFOOTER.webp, catálogo mobile V2.1 y composición landing mobile; los otros mockups siguen como referencias de la fase anterior. Falta original independiente detalle mobile. No son activos de producción. Las reglas funcionales prevalecen sobre adornos y controles obsoletos. Nombres de componentes son conceptuales, no archivos ni arquitectura decididos. No implementar aún.

## 2. Inventario y contratos visuales
| Componente candidato | Uso | Contrato |
|---|---|---|
| SiteHeader | Todas las páginas | Logo oficial enlaza Inicio; cinco destinos aprobados; compacto fijo; transparente integrado sobre Hero si contraste suficiente, sólido brand-deep en catálogo/ficha y tras salir de Hero; móvil menú desplegable superpuesto, sin desplazar contenido. Lupa solo catálogo si activa buscador real. |
| ActionLink | Hero, secciones, fichas | Variantes visuales primaria, secundaria, enlace editorial; destino real como enlace, acción local como botón. Sin enlaces anidados. |
| WhatsAppLink | Hero, Mayoristas, menú, footer, ficha | Verde whatsapp para CTA comercial; Hero secundario puede conservar contorno blanco de referencia. Contextos RF05, número central, sin lógica duplicada. |
| FloatingContact | Todas las páginas públicas | Verde circular, discreto, 56 px candidato; zona táctil >=44; respeta borde seguro y no tapa controles. Oculto y no enfocable en modales; general en retirado/404. |
| SectionHeading | Landing y catálogo cuando corresponda | Etiqueta superior opcional, título y descripción opcional, tokens aprobados; semántica según página, no imponer alineación o cursiva universal. |
| CollectionCard | Colecciones | Imagen protagonista, nombre público, explorar y flecha integrados en un enlace a categoría. Sin CTA WhatsApp. |
| ProductCard | Catálogo y relacionados | Imagen 3:4, radio 4 px, nombre, público/tejido, código, colores informativos en catálogo; relacionados variante compacta con nombre y público/tejido, enlace único. Sin precio, botón de compra ni WhatsApp propio. |
| ColorSwatches | Tarjeta y ficha | Círculos discretos, borde visible en blanco, combinaciones por segmentos cuando sea legible; nombres accesibles siempre, visibles en ficha. No botones, selección ni cambio de foto; permitir reflujo. |
| GalleryControls | Colecciones, Calidad, galería, relacionados | Flechas/contador/progreso según escena; estado sincronizado y límites no circulares; controles de overflow solo si aplica. Calidad siempre cuatro escenas manuales. No imponer carrusel universal. |
| ProductGallery | Ficha | 1–3 fotos reales, 4:5 desktop / 3:4 móvil, radio 4; una foto sin controles de cambio; swipe manual si varias; visor accesible para foto real, cierre restaura foco. |
| CatalogControls | Catálogo | Búsqueda real, público/tipo/tejido; desktop inmediato; móvil público como accesos rápidos y panel inferior de filtros con borrador, aplicar/cancelar; un solo estado confirmado y sin controles duplicados contradictorios. |
| ProductGrid | Catálogo / relacionados | Reutiliza tarjeta; listado completo filtrado y ordenado antes de limitar; 12 iniciales +12 en catálogo; relacionados hasta 3, sin carga adicional. Columnas exactas F04-04. |
| FeedbackState | Catálogo/ficha/404 | Sin resultados, catálogo vacío, retirado, fallo de imagen y 404 diferenciados; acciones útiles; no skeleton global. |
| SiteFooter | Todas las páginas | Marca oficial, grupos Explora/Negocios/Contacto, enlaces reales, número oficial, correo si existe, redes verificadas, retorno al inicio de página; legal solo si existe. Desktop referencia dedicada; móvil negro compacto con tres acordeones, Contacto abierto inicialmente, máximo uno abierto. |

## 3. Secciones específicas (no abstracciones genéricas)
Hero: composición familia, CTA catálogo y mayorista, Descubre más, sin lupa. Colecciones: tres tarjetas y navegación manual. Calidad: cuatro escenas propias, puntos informativos no botones, imagen/texto/indicadores sincronizados. Fabricación: un video manual, cuatro capítulos, estado previo de reproducción conservado; alternativa estática real si falta recurso, sin play ficticio. Mayoristas: fotografía y copy final «Vas a hacer crecer tu negocio», CTA existente. CC-01 propuesta de mención breve «¿Tienes tu propio diseño? Consultemos las posibilidades de fabricación.» sin mínimo no confirmado, página, formulario o CTA adicional; solo incorporar tras aprobación expresa. Footer compartido, no recrear por página.

## 4. Composición y accesibilidad
Utilizar tokens V01–V04: Montserrat, brand #0056B8, brand-deep #07366D, navy #071D39, canvas #F5F5F3, footer #080B10, whatsapp #087A36. Área táctil objetivo 44 px, foco visible no recortado, etiquetas accesibles, contraste local sobre fotos, no depender exclusivamente de color, texto no truncado en datos críticos. Botones/links según semántica; no controles de compra ficticios. Modales: foco inicial apropiado, Escape, restauración de foco, fondo no interactivo. Menú no modal con cierre RF01; no confundir con visor/panel. Alternativa sin JS conforme F02. Estados y responsive detallados F04-04/05, motion F06, pruebas F07/F10.

## 5. Conciliación de referencias
V1LIONFOOTER muestra desktop cuatro áreas (marca y tres grupos), marca inferior amplia y línea legal; mobile tres acordeones con Contacto abierto y marca inferior. La composición móvil completa muestra solo Contacto y omite segunda marca grande. Propuesta: referencia dedicada para estructura y desktop; composición móvil para densidad compacta y negro. Mantener tres grupos plegables en móvil; omitir segunda marca grande en móvil para evitar redundancia; conservar marca inferior desktop. No copiar texto de mockup que contradiga copy ratificado. No copiar redes, legales o datos ficticios. Catálogo móvil mockup tiene esquinas más redondeadas y omite código; prevalecen 4 px y código visible. Lupa solo catálogo. Ficha móvil original pendiente; usar reglas aprobadas sin afirmar equivalencia visual exacta.

## 6. Ratificación
C01 inventario y reutilización pragmática; C02 tarjetas, indicadores y galerías; C03 navegación, filtros y contacto; C04 footer conciliado. CC-01 decisión independiente pendiente. No se añaden filtros ni entidades, no se modifica alcance salvo eventual CC-01 aprobada. Próximo F04-04/05 responsive y estados. No cambios en repo, CSS, dependencias, skills o pruebas en navegador.
