# RF-05 — Consultas y cotizaciones por WhatsApp

- Proyecto: LionsunLandingV2
- Versión: 1.0
- Fecha: 2026-12-21
- Estado: ocho decisiones principales aprobadas por el PO; implementación y pruebas pendientes.
- Dependencias: RF-01, RF-02, RF-03, RF-04; futuras RF-06, RF-07, arquitectura, privacidad, rendimiento y despliegue.

## 1. Objetivo y alcance

Facilitar consultas comerciales mayoristas desde landing, catálogo y detalle, mediante enlaces de WhatsApp con mensajes prellenados. El usuario revisa, modifica y envía el mensaje voluntariamente. La negociación de precios, cantidades, disponibilidad y venta ocurre fuera de la web. No se garantiza apertura de la aplicación, envío, respuesta ni venta.

## 2. Decisiones aprobadas

| ID | Decisión | Valor aprobado |
|---|---|---|
| D05-01 | Número | single: un único número oficial centralizado |
| D05-02 | Mensajes | contextual: general, mayorista, catálogo y producto |
| D05-03 | Flotante | contextual: según página y producto actual |
| D05-04 | Apertura | external: apertura externa conservando LIONSUN |
| D05-05 | Filtros | exclude: no incluir filtros activos en el mensaje |
| D05-06 | Comportamiento | discrete: sin animaciones repetitivas; oculto durante diálogos modales |
| D05-07 | Analítica | clicks: medición de clics desde MVP; herramienta posterior |
| D05-08 | Alternativa | visible: número oficial visible en Footer y correo corporativo si existe |

## 3. Subrequerimientos

### RF-05.01 — Configuración centralizada

Un único número comercial oficial alimentará todos los enlaces. Se propone reutilizar el principio de `contact.ts` de V1, sin imponer todavía su estructura definitiva. No duplicar números ni plantillas en componentes. El número público debe coincidir con el destino de WhatsApp. No publicar números ficticios, temporales no autorizados ni correos inexistentes. WhatsApp Business es preferible, no requisito técnico. La confirmación del número y una prueba real de contacto son condiciones propuestas para liberar producción; una validación sintáctica no demuestra titularidad ni disponibilidad de la cuenta.

### RF-05.02 — Puntos de acceso

| Punto | Contexto | Identificador de ubicación candidato |
|---|---|---|
| Hero | Mayorista | hero |
| Mayoristas | Mayorista | wholesale_section |
| Menú móvil | Mayorista | mobile_menu |
| Footer | General | footer |
| Flotante en landing | General | floating |
| Flotante en catálogo | Catálogo | floating |
| Flotante en detalle | Producto | floating |
| CTA de detalle | Producto | product_detail |

No agregar CTAs de WhatsApp a Colecciones, Calidad, Fabricación, tarjetas del catálogo ni tarjetas relacionadas. Las tarjetas enlazan a la ficha; las colecciones al catálogo filtrado. La matriz concreta el alcance discutido; identificadores técnicos candidatos.

### RF-05.03 — Mensajes contextualizados

Cuatro contextos aprobados. Plantillas de redacción propuestas, pendientes de ratificar:

- General: Hola, LIONSUN. Estoy interesado en conocer sus productos. ¿Podrían brindarme más información?
- Mayorista: Hola, LIONSUN. Estoy interesado en comprar medias por mayor para mi negocio. ¿Podrían brindarme información sobre sus modelos, precios y condiciones comerciales?
- Catálogo: Hola, LIONSUN. Estuve revisando su catálogo y me gustaría recibir información sobre sus productos y precios por mayor.
- Producto:

```text
Hola, LIONSUN. Estoy interesado en cotizar el siguiente modelo para venta mayorista:

Producto: [nombre comercial]
Código: [código comercial]

Me gustaría conocer sus precios y condiciones comerciales.

Referencia: [URL pública del producto]
```

Nombre, código y enlace del modelo son obligatorios en el contexto producto (RF-04). Los valores se obtienen de la fuente única de productos y deben corresponder a la ficha actual, incluso tras navegar a un relacionado. Usar la URL pública estable, sin estado temporal de navegación ni parámetros de seguimiento. No incluir filtros, búsquedas, tallas o colores inferidos del usuario. No preseleccionar pedidos ni enviar mensajes automáticamente. La redacción exacta y el dominio siguen pendientes.

### RF-05.04 — Apertura externa

Solución candidata: enlaces HTML `https://wa.me/NUMERO?text=MENSAJE_CODIFICADO`, número internacional en dígitos (51 seguido del número peruano confirmado), mensaje codificado una sola vez mediante mecanismo equivalente a `encodeURIComponent`. Enlaces funcionales sin JavaScript para los puntos disponibles. Abrir un contexto externo; en escritorio normalmente otra pestaña, en móvil según navegador y sistema operativo. Se propone `target="_blank"` y `rel="noopener"` cuando corresponda. No prometer que el sistema operativo conservará siempre la pestaña ni detectar de forma fiable si existe WhatsApp instalado. Informar accesiblemente que es un enlace externo. No usar detección de dispositivo innecesaria ni redirecciones automáticas.

### RF-05.05 — Botón flotante

Disponible en landing, catálogo y detalle, esquina inferior derecha, verde, con nombre accesible. Mensaje según matriz. No sonidos, vibraciones, burbujas automáticas, animaciones repetitivas ni chat simulado. No tapar información o controles. Respetar áreas seguras y tamaños táctiles. Ocultarlo temporalmente durante diálogos modales (visor de fotos, filtros cuando sean modales) y restaurarlo al cerrar, sin cambiar su contexto. La gestión de foco, capas y dimensiones se definirá en Design System; si un menú superpuesto se implementa como modal se aplica la misma regla. La interacción normal no debe depender de la analítica.

### RF-05.06 — Analítica comercial

La medición de clics forma parte del MVP; herramienta, configuración y requisitos de privacidad pendientes. Evento candidato `whatsapp_click`:

| Campo | Valor candidato |
|---|---|
| event | whatsapp_click |
| source | identificador de ubicación de la matriz |
| page | landing, catalog, product |
| context | general, wholesale, catalog, product_quote |
| product_code | código comercial únicamente en contexto producto; omitido en otros |

Medir activaciones del enlace, no aperturas confirmadas, mensajes, compradores únicos ni ventas. Una persona puede pulsar varias veces. Evitar doble registro de una misma activación por listeners duplicados o por medición automática y manual. El envío de eventos debe ser no bloqueante y respetar la configuración de privacidad/consentimiento que corresponda. No incluir texto completo de WhatsApp, teléfono del comprador, consultas escritas, filtros ni URL externa completa con mensaje y teléfono. Revisar también la captura automática de enlaces salientes por el proveedor de analítica. No introducir identificadores personales en el evento. No impedir contacto si la analítica falla, está bloqueada o no está autorizada. No hay seguimiento de conversaciones ni atribución de ventas en MVP. Los indicadores y denominadores de tasas comerciales quedan para la estrategia de analítica.

### RF-05.07 — Errores y contacto alternativo

Mostrar número comercial legible y seleccionable en Footer; correo corporativo únicamente confirmado. Si WhatsApp no está instalado, no hay sesión o falla la conexión, el destino externo gestiona sus opciones; LIONSUN ofrece el contacto visible sin afirmar que detectó el error. Si falta configuración válida, proponer impedir publicación comercial a producción y no generar enlaces ficticios en previsualización. Los casos de errores de interfaz se completarán en RF-06. Mantener navegación esencial y contacto sin depender de JavaScript o del proveedor analítico.

## 4. Reglas transversales y límites

- Sin carrito, checkout, cotizador automático, CRM, chatbot, envío automático, Business API ni almacenamiento de conversaciones.
- Sin precios públicos ni stock en tiempo real (RF-03/RF-04).
- No inventar número, dominio, código, redes o correo de producción.
- Mantener diseño aprobado; las reglas funcionales de RF-01 a RF-04 prevalecen sobre elementos decorativos de mockups.
- Accesibilidad: nombre de enlace comprensible, teclado, foco visible, contraste, área táctil y movimiento reducido; medidas exactas pendientes.

## 5. Criterios candidatos de aceptación

Pendientes de implementación y ejecución. Los criterios derivados de precisiones propuestas se ratificarán antes de implementación.

| ID | Escenario | Resultado esperado |
|---|---|---|
| CA05-01 | Cambiar número oficial en configuración | Todos los enlaces y número visible usan el nuevo valor |
| CA05-02 | Pulsar Hero o Mayoristas | Mensaje mayorista |
| CA05-03 | Pulsar contacto del menú móvil | Mensaje mayorista y cierre conforme a RF-01 |
| CA05-04 | Pulsar Footer o flotante en landing | Mensaje general |
| CA05-05 | Pulsar flotante en catálogo filtrado | Mensaje de catálogo sin filtros ni búsqueda |
| CA05-06 | Pulsar CTA o flotante de una ficha | Nombre, código y URL pública del modelo correcto |
| CA05-07 | Navegar a otro producto relacionado | Ambos accesos de ficha actualizan contexto sin datos residuales |
| CA05-08 | Nombre con tildes, ampersand, signos y saltos | El mensaje llega prellenado sin truncamiento ni doble codificación |
| CA05-09 | Abrir enlace en escritorio | Apertura externa según navegador; LIONSUN conserva estado cuando el entorno lo permite |
| CA05-10 | Abrir enlace en móvil | El navegador/sistema gestiona WhatsApp sin redirección automática adicional |
| CA05-11 | Revisar mensaje prellenado | Usuario puede editarlo y decide si enviarlo |
| CA05-12 | Abrir visor o panel modal | Flotante oculto y no enfocable durante el modal; vuelve al cerrar |
| CA05-13 | Revisar tamaños y scroll | Flotante no tapa controles ni contenido crítico |
| CA05-14 | Navegar con teclado | Enlaces identificables y activables; foco visible |
| CA05-15 | Activar contacto con analítica habilitada y autorizada | Un evento por activación con contexto correcto |
| CA05-16 | Repetir clic voluntariamente | Cada activación puede contarse; no presentarla como comprador único |
| CA05-17 | Analítica bloqueada, fallida o no autorizada | Enlace de WhatsApp funciona sin espera |
| CA05-18 | Inspeccionar datos analíticos | Sin texto de mensaje, teléfono del comprador, filtros ni URL externa con payload |
| CA05-19 | Deshabilitar JavaScript | Enlaces HTML de contacto disponibles siguen funcionando |
| CA05-20 | WhatsApp sin sesión, sin aplicación o sin conexión | No prometer éxito; número oficial accesible en Footer |
| CA05-21 | Correo no confirmado | No se muestra correo ficticio |
| CA05-22 | Configuración de producción inválida | No liberar enlaces inválidos; validación de publicación propuesta |
| CA05-23 | Revisar métricas e interfaz | Clics etiquetados como intención de contacto, no como ventas |

## 6. Candidatos técnicos (no decisiones arquitectónicas)

HTML nativo, configuración centralizada, función pura de construcción de mensajes y enlaces, pruebas unitarias de codificación y contexto, pruebas de integración por ubicación y dispositivos, medición desacoplada del contacto. No se justifican nuevas dependencias para los enlaces por sí solos. La plataforma analítica podría requerir integración posterior, sujeta a evaluación.

## 7. Skill candidata

SK-004 `commercial-contact-validation`: comprobar configuración, mensajes, enlaces, contexto actual, codificación, fallos de analítica, privacidad y ausencia de datos ficticios. Pendiente decidir si será independiente o parte de validación comercial general. Reutilizar SK-001 para accesibilidad e interacción responsive y SK-003 para coherencia de datos del producto. No se ha creado ninguna skill.

## 8. Pendientes y condiciones de cierre

- Número oficial y autorización de uso; comprobar manualmente que llega a la cuenta comercial correcta.
- Correo corporativo si existe, dominio público definitivo y URLs canónicas.
- Ratificar textos de mensajes y precisiones de apertura, matriz, capas y fallback.
- Elegir plataforma de analítica, esquema final de eventos, estrategia de privacidad/consentimiento, evitar duplicados de medición automática.
- Definir y ejecutar pruebas reales en escritorio y móvil, incluyendo entorno sin WhatsApp y sin analítica.
- Incorporar documento al repositorio posteriormente.

## 9. Trazabilidad y estado

RF-01: contacto global y menú móvil. RF-02: CTA Hero, Mayoristas y Footer. RF-03: catálogo sin precios/carrito, filtros y tarjetas. RF-04: mensaje contextual con nombre, código y enlace, visor y navegación. RF-06: errores. RF-07: configuración y mantenimiento de contenido.

Registro: PO aprobó single, contextual, contextual, external, exclude, discrete, clicks, visible el 2026-12-21. Las plantillas exactas, criterios candidatos y mecanismos técnicos son propuestas. No hay código implementado, dependencias instaladas, pruebas ejecutadas ni cambios de repositorio realizados en esta sesión.
