# F04-01 / F04-02 — Fundamentos visuales y tokens V1
Fecha: 22/12/2026. Estado: propuesta para ratificación del PO. F03 cerrada por autorización expresa. CC-01 pendiente.

## Fuentes y precedencia
Design Master V1: composición desktop y mobile, detalle desktop V1.2 y catálogo desktop V2.1 inspeccionados visualmente; inventario de seis referencias consultado. No se afirma inspección visual de las otras dos referencias en esta ronda. RF maestro F02 y modelo F03 ratificados prevalecen en comportamiento. Las referencias son mockups, no assets finales ni mediciones CSS. Falta original independiente de detalle móvil; footer dedicado y composición móvil requieren conciliación F04-03. No se copian diagonales, controles obsoletos ni textos provisionales de mockups.

## Dirección aprobada
Editorial cinematográfica, fotografía protagonista, mobile first, facilidad comercial, movimiento ligero. Hero azul, colecciones claro, calidad azul noche, fabricación blanco, mayoristas composición blanco/azul con fotografía, footer negro compacto móvil. Sin diagonales ornamentales. No alterar logo ni usar texto como sustituto del archivo oficial. Mantener foto real y marca autorizada.

## Propuesta de tokens de color (no identidad cromática oficial medida)
| Token | HEX | Uso |
|---|---|---|
| brand | #0056B8 | Azulino de interacción sobre claro |
| brand-deep | #07366D | Navbar/superficie azul |
| navy | #071D39 | Calidad y superficies oscuras |
| accent-light | #4CB9F2 | Acento de texto en fondo oscuro |
| ink | #10243B | Texto principal sobre claro |
| muted | #536171 | Texto secundario sobre claro |
| canvas | #F5F5F3 | Blanco humo, catálogo y colecciones |
| white | #FFFFFF | Fabricación, texto sobre oscuro |
| footer | #080B10 | Footer |
| line | #D3D9DF | Divisores decorativos, no único límite de controles |
| whatsapp | #087A36 | CTA WhatsApp con texto blanco |

Colores de medias separados de tokens UI; verificar contra fotos y PO. Verde exclusivo del contacto; rojo del logo no se redefine. Fondo fotográfico con contraste local verificado; no depender de promedio. Contrastes calculados para pares planos: brand/blanco 6.87 aprox, brand/canvas 6.3 aprox, whatsapp/blanco 5.45 aprox, muted/canvas 5.8 aprox; verificar cifras exactas y estados en F07. Objetivo texto normal 4.5:1 y controles relevantes 3:1; foco visible y no recortado. No afirmar conformidad por paleta sola.

## Tipografía candidata
Conservar Montserrat local ya reportada en auditoría F00; comprobar archivos y pesos reales en arquitectura. Titulares editoriales 800, itálica real donde disponible; si no, revisar alternativa sin sintetizar como decisión definitiva. Cuerpo 400/500; botones 600/700. Sin nueva fuente por ahora. No redibujar logo. Mayúsculas para titulares cortos, no textos extensos. Escala en px de referencia (implementar con unidades relativas):
| Rol | Mobile | Desktop | Interlineado |
|---|---|---|---|
| Hero H1 | 32–40 | 56–72 | 1.05–1.12 |
| H2 sección | 28–32 | 40–48 | 1.1–1.2 |
| H1 ficha | 28–36 | 40–48 | 1.1–1.2 |
| H3 tarjeta | 18 | 20 | 1.25 |
| Cuerpo | 16 | 16–18 | 1.5 |
| Metadatos | 14 | 14 | 1.4 |
| Eyebrow | 12–13 | 13–14 | 1.4 |
| Botón | 14–16 | 14–16 | 1.25 |
No truncar nombres críticos, permitir zoom y reflujo. Ajustar escala contra mockups en F04-04, no usar altura fija de texto.

## Espaciado y geometría candidatos
Escala 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 px. Padding lateral móvil 16–20, tablet 32, desktop hasta 80 a 1440. Contenido máximo 1280 como referencia (1440 menos 160). Separación secciones móvil 48–64 y desktop 80–96; escenas fotográficas a sangre pueden tener padding interno diferente. Gap de tarjetas móvil 12–16 y desktop 24; detalle desktop conserva referencia de 100 entre columnas como excepción específica, revisar ajuste. Imágenes catálogo y relacionados 3:4, detalle desktop 4:5 y móvil 3:4; dimensiones de referencia 600×750 y 400×533 no obligan tamaño render fijo. Radio fotos 4px aprobado; botones compactos 4–8 o píldora según componente aprobado, controles circulares donde corresponde. Área táctil objetivo 44×44; sin sombras pesadas. No definir aún breakpoints definitivos ni duración de motion.

## Ratificación solicitada
V01 dirección y precedencia; V02 paleta candidata; V03 Montserrat y escala editorial; V04 espaciado y geometría. Próximo F04-03 componentes y F04-04 responsive. CC-01 evaluar en Mayoristas; no incorporar sin autorización. No se ha modificado repositorio ni probado CSS, fuentes, imágenes finales o accesibilidad en navegador.
