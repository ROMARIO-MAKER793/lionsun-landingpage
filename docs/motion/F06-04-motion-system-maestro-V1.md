# LIONSUN — Motion System V1.0
Estado: 12 decisiones aprobadas; MQ01–04 y cierre pendientes de ratificación.
Fuentes: F06-01, F06-02, F06-03 originales; F06-04 rendimiento. Prevalecen RF F02 y Design Master/Design System aprobados; arquitectura F05 cerrada. No ampliar alcance.

## Registro de decisiones
| Grupo | Decisión | Estado |
|---|---|---|
| MO01 | CSS/JS nativo; WAAPI puntual, IntersectionObserver; GSAP condicionado a ADR | Aprobado |
| MO02 | Tokens centralizados y curvas editoriales | Aprobado |
| MO03 | Movimiento con propósito y navegación libre | Aprobado |
| MO04 | Mejora progresiva y movimiento reducido | Aprobado |
| MC01 | Hero inmediato y Colecciones escalonadas | Aprobado |
| MC02 | Calidad manual, cuatro escenas, hasta 500 ms | Aprobado |
| MC03 | Fabricación manual, Mayoristas y Footer discretos | Aprobado |
| MC04 | Ejecución nativa, cancelación y fallback | Aprobado |
| MI01 | Feedback global y foco inmediato | Aprobado |
| MI02 | Catálogo funcional, sin transiciones masivas | Aprobado |
| MI03 | Galería manual, visor y relacionados | Aprobado |
| MI04 | Robustez, accesibilidad, última selección válida | Aprobado |
| MQ01–04 | Rendimiento, accesibilidad, evidencia y cierre | Propuesto |

## Tokens y coreografía
Duraciones nominales: 0/150/200 (visor)/250/500/800 ms, Hero máximo aproximado 1000 ms. Curvas editorial cubic-bezier(0.22,1,0.36,1), estándar cubic-bezier(0.4,0,0.2,1). Revelado desktop 12–24 px, móvil 8–16 px; Hero móvil hasta 12 px; stagger 60–100 ms. Valores de referencia sujetos a verificación; los tiempos específicos prevalecen.
| Sección | Contrato |
|---|---|
| Hero | Imagen/navbar inmediatos; etiqueta 0/500, titular 100/800, descripción 200/500, CTA 280/500 (inicio/duración ms); total 900 ms; CTA operativo desde inicio |
| Colecciones | 500 ms por tarjeta, retardos 0/80/160, total 660 ms; móvil conjunto visible; hover interno <=1.03 |
| Calidad | Cuatro escenas manuales, transición <=500 ms, acotada y cancelable; sin pinning obligatorio ni bloqueo vertical |
| Fabricación | Entrada <=500 ms, capítulo 150 ms; mismo video, conservar reproducción/pausa; alternativa fotográfica |
| Mayoristas | Entrada 500 ms, CTA inmediato, sin pulso |
| Footer | Sin entrada; acordeón 250 ms, Contacto abierto inicial |
| Catálogo | Hover interno <=1.02/250 ms, solo puntero fino; filtros y carga inmediatos, panel 250 ms; retorno contextual intacto |
| Detalle | Foto principal inmediata; cambio <=250 ms; visor <=200 ms; relacionados manuales, sin autoplay |
| Global | Feedback 150 ms; navbar y menú 250 ms; foco inmediato; sin transición global de rutas |

## Ejecución
Estado base visible. No animar imagen LCP desde opacidad cero; CTA legible/operativo desde inicio. Entradas una vez por documento, no repetir en BFCache. Cancelar efectos obsoletos, liberar observadores y listeners cuando corresponda. No animar layout continuamente; acordeón/panel pueden pasar a cambio inmediato. No nuevas dependencias, no router SPA, no video autoplay, no scroll personalizado. Movimiento reducido elimina efectos decorativos desde inicio y ante cambios. Sin JS conservar enlaces, fotos y escenas accesibles.

## Verificación y pendientes
Matriz MQ-T01–10 en documento F06-04; presupuestos F07, automatización F10 y ejecución F11. No se han ejecutado pruebas ni inspeccionado implementación local. Pendientes: recursos finales, mockup independiente detalle móvil, evidencia de rendimiento y accesibilidad; CC-01 fuera del MVP. No instalar bibliotecas, modificar Git ni ejecutar Codex sin autorización. Los documentos históricos conservan sus estados originales; este registro consigna las aprobaciones posteriores.
