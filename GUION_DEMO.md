# Guion de demostración para clase

Duración sugerida: 8–10 minutos. Usar `demo / 1234` en el acceso.

## Inicio

1. Abrir `index.html` y explicar que NutriSmart es una bitácora estática: los datos
   se guardan en el navegador, no en un servidor.
2. Mostrar la guía rápida, pulsar **Entendido** y abrirla otra vez desde **?**.
3. En **?**, activar **Reducir animaciones** y explicar que queda guardado entre páginas.

## Dos ejemplos por principio

| Principio | Ejemplo 1 | Ejemplo 2 | Momento exacto |
|---|---|---|---|
| Perceptible | Guía rápida con texto, encabezados y emoji decorativo oculto para lector | Contador de vasos con texto “n de 8” además de las gotas | Inicio: guía; Dashboard: añadir vaso |
| Operable | “Saltar al contenido” y foco visible con teclado | Botón Mostrar/Ocultar clave y switch manual operables sin ratón | Inicio: pulsar Tab; luego abrir ayuda y cambiar switch |
| Entendible | Validación en vivo de usuario y clave con sugerencia clara | Mensaje de Deshacer después de agregar o quitar un alimento | Inicio: escribir valor corto; Registro: Agregar |
| Robusto | HTML semántico y navegación consistente en todas las páginas | `role="dialog"`, `role="switch"` y `aria-live="polite"` | Abrir ayuda; después demostrar anuncio con lector |

## Demostración de micro-interacciones

1. **Agua (Dashboard):** pulsar **＋ Añadir vaso**. Mostrar la gota que se llena,
   el contador y el aviso “Deshacer”. Pulsar **Deshacer** y comprobar que el estado
   vuelve atrás.
2. **Alimentos (Registro):** filtrar “Frutas y verduras”, pulsar **Agregar** y
   después **×**. Mostrar el aviso de deshacer y que no se permiten duplicados.
3. **Login:** volver a `index.html`, escribir una clave de menos de cuatro caracteres,
   corregirla y usar **Mostrar**. Explicar el mensaje de validación en vivo.

## Prueba con NVDA o VoiceOver

1. Activar NVDA (Windows) o VoiceOver (macOS), ubicar el botón **＋ Añadir vaso** y
   activarlo con Enter o Barra espaciadora.
2. Esperar la lectura del aviso `role="status"` con `aria-live="polite"`: debe anunciar
   el mensaje sin mover el foco.
3. Repetir en Registro con **Agregar**: el lector debe anunciar que el alimento fue
   agregado y ofrecer **Deshacer**.
4. Anotar el resultado real para la auditoría; no afirmar cumplimiento si el lector
   no anuncia el cambio.

## Cierre

Mostrar que el interruptor manual sigue activo al navegar a Información, mencionar
`prefers-reduced-motion` como respaldo del sistema operativo y recordar que las
pruebas de axe, Lighthouse, contraste y móvil son la validación final.
