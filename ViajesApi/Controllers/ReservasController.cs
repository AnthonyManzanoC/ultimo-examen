using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViajesApi.Data;
using ViajesApi.Models;

namespace ViajesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservasController : ControllerBase
{
    private readonly AppDbContext _ctx;
    public ReservasController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Reserva>>> GetAll() =>
        await _ctx.Reservas
                  .AsNoTracking()
                  .Include(r => r.Destino)
                  .Include(r => r.Turista)
                  .ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Reserva>> Get(int id)
    {
        var item = await _ctx.Reservas
            .Include(r => r.Destino)
            .Include(r => r.Turista)
            .FirstOrDefaultAsync(r => r.ReservaId == id);

        return item is null ? NotFound() : Ok(item);
    }

    public record ReservaCreateDto(int DestinoId, int TuristaId, DateTime FechaReserva, int CantidadPersonas);

    [HttpPost]
    public async Task<ActionResult<Reserva>> Create(ReservaCreateDto dto)
    {
        var destino = await _ctx.Destinos.FindAsync(dto.DestinoId);
        var turista = await _ctx.Turistas.FindAsync(dto.TuristaId);
        if (destino is null || turista is null)
            return BadRequest("Destino o Turista no existe.");

        var monto = destino.Costo * dto.CantidadPersonas;
        var reserva = new Reserva
        {
            DestinoId = dto.DestinoId,
            TuristaId = dto.TuristaId,
            FechaReserva = dto.FechaReserva == default ? DateTime.UtcNow : dto.FechaReserva,
            CantidadPersonas = dto.CantidadPersonas,
            MontoTotal = monto
        };

        _ctx.Reservas.Add(reserva);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = reserva.ReservaId }, reserva);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Reserva r)
    {
        if (id != r.ReservaId) return BadRequest("ID mismatch.");
        // Recalcular monto si cambió el destino o cantidad
        var destino = await _ctx.Destinos.FindAsync(r.DestinoId);
        if (destino is null) return BadRequest("Destino no existe.");
        r.MontoTotal = destino.Costo * r.CantidadPersonas;

        _ctx.Entry(r).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Reservas.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Reservas.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }
}
