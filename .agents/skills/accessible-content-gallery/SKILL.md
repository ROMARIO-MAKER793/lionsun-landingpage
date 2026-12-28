---
name: accessible-content-gallery
description: "Valida galerías de producto, escenas de Calidad, visor y video de Fabricación, incluyendo teclado, multimedia y alternativas accesibles."
---

# accessible-content-gallery

Consultar AGENTS.md y los contratos pertinentes en docs: `F02-especificacion-funcional-maestra-V1.0.md`, `F04-07-design-system-maestro-V1.md`, `F06-04-motion-system-maestro-V1.md`, `F07-04-calidad-tecnica-maestra-V1.md`. Si faltan, reportar BLOCKED para reglas no verificables.

## Procedimiento
1. Revisar galería con 1 y 3 fotos reales: primera visible, controles solo si hay varias, swipe no exclusivo, límites sin vuelta automática, alt fiel y fallback no ampliable.
2. Verificar visor modal con foco inicial, fondo inerte, Escape, cierre visible, restitución de foco y scroll; flotante oculto mientras modal activo. Comprobar selecciones rápidas y ausencia de controles duplicados.
3. Calidad: cuatro escenas manuales, inicio 01, texto/indicadores sincronizados, transición hasta 500 ms, sin autoplay ni scroll secuestrado.
4. Fabricación: reproducción manual, capítulos del mismo video conservan pausa/reproducción, sin descarga inicial del audiovisual, subtítulos y audiodescripción cuando aplique; si falta video, fotos reales sin falso play. Verificar fallo de carga y alternativa.
5. Probar teclado, touch, reduced motion y sin JS. No generar fotos ficticias, no alterar contenido comercial ni sustituir pruebas de lector de pantalla por inspección.

## Entrega
Registrar alcance, revisión, entorno, pasos/comandos, esperado, observado, evidencia y PASS/FAIL/BLOCKED/N/A por criterio. No afirmar pruebas no ejecutadas. No modificar código ni datos; proponer correcciones separadas.
