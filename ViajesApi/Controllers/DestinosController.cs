using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViajesApi.Data;
using ViajesApi.Models;

namespace ViajesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DestinosController : ControllerBase
{
    private readonly AppDbContext _ctx;
    public DestinosController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Destino>>> GetAll() =>
        await _ctx.Destinos.AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Destino>> Get(int id)
    {
        var item = await _ctx.Destinos.FindAsync(id);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<ActionResult<Destino>> Create(Destino d)
    {
        _ctx.Destinos.Add(d);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = d.DestinoId }, d);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Destino d)
    {
        if (id != d.DestinoId) return BadRequest("ID mismatch.");
        _ctx.Entry(d).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Destinos.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Destinos.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }
}
