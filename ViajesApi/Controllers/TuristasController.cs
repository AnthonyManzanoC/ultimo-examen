using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViajesApi.Data;
using ViajesApi.Models;

namespace ViajesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TuristasController : ControllerBase
{
    private readonly AppDbContext _ctx;
    public TuristasController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Turista>>> GetAll() =>
        await _ctx.Turistas.AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Turista>> Get(int id)
    {
        var item = await _ctx.Turistas.FindAsync(id);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<ActionResult<Turista>> Create(Turista t)
    {
        _ctx.Turistas.Add(t);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = t.TuristaId }, t);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Turista t)
    {
        if (id != t.TuristaId) return BadRequest("ID mismatch.");
        _ctx.Entry(t).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Turistas.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Turistas.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }
}
