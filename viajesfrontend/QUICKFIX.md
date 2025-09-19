### Instalación recomendada (Windows PowerShell)
```bat
rd /s /q node_modules
del package-lock.json
npm cache clean --force

REM usar este .npmrc (ya incluido) y versiones fijas
npm i
ng serve -o
```
Si falla por red: `npm ping` y `npm config get registry` deben responder a `https://registry.npmjs.org/`.
