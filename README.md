# Marea

App privada para seguir el ciclo menstrual, con predicciones, registro diario, posturas, juegos para pareja y vista de pareja.

- Web: GitHub Pages
- Datos: Firebase (Firestore) con inicio de sesión de Google, limitado a las cuentas de `config.js` y `firestore.rules`.
- Cada persona solo puede leer sus propios datos. La pareja solo ve lo que se comparte en `marea_shares`.

## Puesta en marcha

1. Crear un proyecto en Firebase, añadir una app web y copiar su configuración en `config.js`.
2. Authentication > Sign-in method: activar **Google**. En Settings > Authorized domains añadir `ethan3232.github.io`.
3. Firestore Database: crearla y pegar el contenido de `firestore.rules` en la pestaña Reglas.
4. GitHub: Settings > Pages > Deploy from a branch > `main` / root.

## Instalar en el móvil

- Android (Chrome): menú ⋮ > "Instalar aplicación".
- iPhone (Safari): Compartir > "Añadir a pantalla de inicio".
