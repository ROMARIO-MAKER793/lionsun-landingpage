---
name: commercial-contact-validation
description: "Comprueba contacto WhatsApp oficial, mensajes contextuales, enlaces externos y evento whatsapp_click; usar ante cambios de CTA, configuración o analítica."
---

# commercial-contact-validation

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F05-07-arquitectura-maestra-V1.md`, `F07-04-calidad-tecnica-maestra-V1.md`, `F08-03-infraestructura-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Localizar fuente central de contacto y confirmar número oficial con evidencia del PO; si falta, BLOCKED. Revisar enlaces HTML reales y mensajes general/mayoristas/catálogo/producto.
2. Producto publicado: nombre, código y URL pública canónica; retirado: solo contacto general. No incluir filtros, búsqueda ni contexto temporal; codificar mensajes y validar destino WhatsApp. No enviar mensajes reales.
3. Verificar flotante contextual, ocultación en modales, contacto alternativo y ausencia de CTA por tarjeta. Probar sin JS y fallo de analítica; apertura externa preserva página.
4. Validar evento whatsapp_click único por activación, source/page/context/product_code según corresponda, sin texto de búsqueda, teléfono, conversación ni identificador temporal; no activar proveedor sin autorización de privacidad. Usar mock o entorno de prueba autorizado; no generar eventos de producción.
5. Inspeccionar datos efectivamente enviados por el proveedor si está autorizado; reportar BLOCKED si no se puede comprobar. Clic no equivale a venta.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. No modificar código ni datos; proponer correcciones separadas.
