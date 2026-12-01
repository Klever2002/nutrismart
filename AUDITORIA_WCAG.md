# Auditoría WCAG 2.2 de NutriSmart

Esta tabla registra la implementación observada en el código. Los resultados de axe,
Lighthouse, contraste y lector de pantalla deben confirmarse en el navegador; por eso
no se declara conformidad definitiva sin esas pruebas.

| Criterio | Nivel | Estado | Justificación |
|---|---:|---|---|
| 1.1.1 Contenido no textual | A | Pendiente de verificar | Los emojis decorativos tienen `aria-hidden`; falta confirmar cualquier recurso visual futuro. |
| 1.3.1 Información y relaciones | A | Pendiente de verificar | Se usan `main`, `nav`, `section`, `article`, `label` y encabezados; validar con axe. |
| 1.3.2 Secuencia significativa | A | Pendiente de verificar | El DOM sigue el orden visual principal; revisar cada página con lector de pantalla. |
| 1.4.3 Contraste mínimo | AA | Pendiente de verificar | Se documentan combinaciones principales abajo; confirmar con WebAIM y estados de foco. |
| 1.4.11 Contraste de componentes | AA | Pendiente de verificar | Bordes y controles usan colores verdes con contraste visible; medir controles concretos. |
| 1.4.13 Contenido al pasar el puntero o foco | AA | Cumple en código | La ayuda es activada por botón y se cierra con botón, fondo o Escape; no depende solo de hover. |
| 2.1.1 Teclado | A | Pendiente de verificar | Los controles son enlaces, botones, campos y selects nativos; probar recorrido completo. |
| 2.4.1 Evitar bloques | A | Cumple en código | Existe “Saltar al contenido” en todas las páginas. |
| 2.4.3 Orden del foco | A | Pendiente de verificar | El DOM define un orden lógico; confirmar después de inyectar navegación y ayuda. |
| 2.4.7 Foco visible | AA | Cumple en código | Se usa un contorno sólido de 3 px en enlaces, campos y botones. |
| 2.4.11 Foco no oculto | AA | Pendiente de verificar | El foco es visible, pero debe comprobarse que no quede cubierto por tarjetas o el botón de ayuda. |
| 2.5.8 Tamaño del objetivo | AA | Pendiente de verificar | El botón de ayuda y el interruptor superan 24 px; medir todos los chips y botones en móvil. |
| 3.2.6 Ayuda consistente | A | Cumple en código | El botón “?” se crea con el mismo componente y posición en cada página. |
| 3.3.1 Identificación de errores | A | Cumple en código | Login muestra mensajes junto a los campos y un resumen con `role="alert"`. |
| 3.3.2 Etiquetas o instrucciones | A | Cumple en código | Los formularios tienen etiquetas visibles, ayudas y `autocomplete`. |
| 4.1.2 Nombre, función, valor | A | Pendiente de verificar | Dialog, switch, progressbar y estados ARIA están declarados; validar con axe y lector. |
| 4.1.3 Mensajes de estado | AA | Pendiente de verificar | Toasts y contadores usan `aria-live="polite"`; demostrarlo con NVDA o VoiceOver. |
| 1.4.6 Contraste mejorado | AAA | Pendiente de verificar | Se busca contraste alto en texto principal, pero AAA completo requiere medición de cada estado. |
| 2.5.5 Tamaño del objetivo mejorado | AAA | Pendiente de verificar | Se priorizan objetivos de 44 px, pero algunos controles compactos pueden requerir medición. |

## Combinaciones principales

Ratios aproximados calculados con las fórmulas WCAG 2.x; deben confirmarse con
WebAIM Contrast Checker:

| Texto y fondo | Ratio aprox. | Uso |
|---|---:|---|
| `#34483d` sobre `#ffffff` | 9.8:1 | Texto principal y navegación |
| `#263c35` sobre `#f7f8f2` | 11.0:1 | Página de acceso y enlace “Saltar” |
| `#ffffff` sobre `#477451` | 5.4:1 | Botones principales y guía rápida |
| `#315d3c` sobre `#ffffff` | 7.6:1 | Interruptor manual |
| `#ffffff` sobre `#34483d` | 9.8:1 | Avisos y estados |

## AAA no aplicables o fuera del alcance

- 1.2.x (alternativas para multimedia): no hay audio ni video.
- 1.4.8 Presentación visual: la aplicación no ofrece un modo de presentación configurable completo.
- 2.2.3 Sin límite de tiempo: no hay contenido con tiempo límite.
- 2.3.2 Tres destellos: no se usan destellos; las animaciones son suaves y se pueden reducir.
- 3.1.5 Nivel de lectura: el contenido educativo usa lenguaje sencillo, pero no se puede garantizar el nivel AAA para todo contenido futuro.
