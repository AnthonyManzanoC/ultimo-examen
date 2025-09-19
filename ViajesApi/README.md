# ViajesApi (.NET 8 + MySQL MAMP)

API de gestión de **Destinos**, **Turistas** y **Reservas**.

## Requisitos
- .NET 8 SDK
- MySQL (MAMP). Por defecto MAMP usa `localhost:8889`, usuario `root`, password `root`.
- (Opcional) Angular en `http://localhost:4200` — CORS ya habilitado.

## Configurar conexión
Edita `appsettings.json`:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Port=8889;Database=viajesdb;User=root;Password=root;"
}
```

> Si tu MySQL usa 3306, cambia `Port=3306`.

Crea la base (si no existe): el API ejecuta `EnsureCreated()` al arrancar.
También puedes usar migraciones:

```bash
dotnet tool install --global dotnet-ef
dotnet restore
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## Ejecutar
```bash
dotnet restore
dotnet run
```
Abrir Swagger: `https://localhost:7152/swagger` (o el URL que muestre la consola).

## Endpoints
- `GET /api/destinos` — lista
- `POST /api/destinos`
- `GET /api/turistas`
- `POST /api/turistas`
- `GET /api/reservas`
- `POST /api/reservas`  (body: `{ destinoId, turistaId, fechaReserva, cantidadPersonas }`)
- `PUT /api/*/{id}` / `DELETE /api/*/{id}`

## Notas
- `MontoTotal` de la reserva se calcula: `CostoDestino * CantidadPersonas`.
- JSON evita ciclos (`ReferenceHandler.IgnoreCycles`).
- Cambia la precisión de decimales en `AppDbContext` si lo necesitas.
