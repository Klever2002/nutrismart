# NutriSmart

NutriSmart es una aplicación web estática para registrar alimentos y vasos de agua,
consultar un resumen diario y explorar consejos generales de bienestar. Está hecha
con HTML, CSS y JavaScript vanilla; no necesita servidor de aplicación, base de datos
ni dependencias de terceros.

## Ejecutar localmente

1. Descarga o clona el proyecto.
2. Abre `index.html` en un navegador moderno o sirve la carpeta con una extensión
   local de servidor estático, como Live Server en VS Code.
3. Para probar el inicio de sesión de demostración, usa `demo` y `1234`, completa
   los campos de perfil y pulsa **Entrar a mi espacio**.

El inicio de sesión es simulado, no protege información ni valida una cuenta real.
Los registros y preferencias se guardan en `localStorage` del navegador actual.
No ingreses contraseñas reales ni datos personales sensibles.

## Funciones

- Registro diario de alimentos e hidratación con opción de deshacer.
- Resumen de energía y nutrientes con valores orientativos.
- Preferencias locales y reinicio diario de registros.
- Guía rápida y ayuda contextual en todas las páginas.
- Interruptor manual **Reducir animaciones**, además del soporte para
  `prefers-reduced-motion`.
- Diseño adaptable y controles nativos, con etiquetas, navegación por teclado,
  foco visible y anuncios de estado `aria-live`.

## Páginas

- `index.html`: perfil local de demostración.
- `dashboard.html`: resumen diario e hidratación.
- `registro.html`: búsqueda, filtrado y registro de alimentos.
- `informacion.html`: consejos y preferencias de perfil.
- `favicon.svg`: icono compartido de las páginas.

Los archivos CSS, JavaScript y demás recursos usan rutas relativas para funcionar
en un subdirectorio de GitHub Pages.

## Accesibilidad y demostración

Consulta [AUDITORIA_WCAG.md](./AUDITORIA_WCAG.md) para criterios, ratios de contraste
orientativos y aspectos pendientes de pruebas; y [GUION_DEMO.md](./GUION_DEMO.md)
para los ejemplos de clase, incluida la prueba con NVDA o VoiceOver.

Antes de publicar, recorre las cuatro páginas con axe DevTools, Lighthouse, el
comprobador de contraste de WebAIM y solo teclado. Prueba también NVDA o VoiceOver
y un viewport móvil. Los estados de auditoría que requieren estas comprobaciones
siguen pendientes hasta observar resultados reales.

## Publicar con GitHub Pages

1. Crea en GitHub un repositorio vacío llamado `nutrismart` (sin README, licencia ni
   `.gitignore` generados por GitHub).
2. Inicializa Git desde la carpeta de este proyecto, no desde su carpeta padre.
   En este equipo Git detecta actualmente `C:\Users\ASUS` como raíz; estos comandos
   crean una raíz Git independiente solo para NutriSmart:

   ```powershell
   Set-Location C:\Users\ASUS\nutrismart
   git init -b main
   git add -A
   git status
   git commit -m "Preparar NutriSmart para GitHub Pages"
   git remote add origin https://github.com/USUARIO/nutrismart.git
   git push -u origin main
   ```

   Sustituye `USUARIO` por tu nombre de usuario de GitHub. Si ya existe `origin`,
   actualízalo en lugar de agregarlo:

   ```powershell
   git remote set-url origin https://github.com/USUARIO/nutrismart.git
   ```

3. En GitHub abre **Settings → Pages**. En **Build and deployment**, elige
   **Deploy from a branch**, selecciona `main` y la carpeta `/ (root)`, y pulsa
   **Save**.
4. Espera el despliegue. La URL tendrá el formato
   `https://USUARIO.github.io/nutrismart/`.

Los datos guardados en `localStorage` permanecen en el navegador/dispositivo y no
se sincronizan con GitHub Pages ni con otros dispositivos.
