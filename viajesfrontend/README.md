# Viajes Frontend (Angular 20)

UI para Destinos, Turistas y Reservas.

## Requisitos
- Node 18+ (recomendado 20+)
- Angular CLI (`npm i -g @angular/cli`)

## Configuración
Edita `src/environments/environment.ts` y pon `apiUrl` al URL del backend (por defecto `https://localhost:7152`).

> Asegura CORS en el backend (ya viene con `http://localhost:4200`).

## Ejecutar
```bash
npm install
ng serve -o
```

## Estructura
- `app/destinos`, `app/turistas`, `app/reservas` (componentes standalone)
- `app/services/*` (HttpClient con `provideHttpClient()` en `main.ts`)
- Formularios reactivos + tablas simples

## Endpoints asumidos
- `/api/destinos`, `/api/turistas`, `/api/reservas`
