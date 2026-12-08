# Reloj

Aplicación de escritorio (Windows) con reloj mundial en globo 3D, cronómetro, pomodoro, temporizador, alarmas y registro de tiempo por categorías.

## Instalar
Descarga `Reloj-Setup-X.Y.Z.exe` desde la sección **Releases** de este repositorio y ejecútalo.
La app se actualiza sola cuando se publica una versión nueva.

## Desarrollo
```
npm install
npm start        # abre la app
npm run dist     # crea el instalador en /dist
```
El código de la interfaz está en `src/index.html`.

## Publicar una versión nueva
1. Cambia el número `version` en `package.json` (por ejemplo 1.0.0 → 1.0.1).
2. Sube los cambios a GitHub.
3. Pestaña **Actions** → **Publicar versión** → **Run workflow**.
