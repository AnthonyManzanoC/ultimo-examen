using Microsoft.EntityFrameworkCore;
using ViajesApi.Models;

namespace ViajesApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Destino> Destinos => Set<Destino>();
    public DbSet<Turista> Turistas => Set<Turista>();
    public DbSet<Reserva> Reservas => Set<Reserva>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Destino>(e =>
        {
            e.Property(p => p.Costo).HasPrecision(10, 2);
        });

        modelBuilder.Entity<Reserva>(e =>
        {
            e.Property(p => p.MontoTotal).HasPrecision(12, 2);
            e.HasOne(r => r.Destino)
                .WithMany(d => d.Reservas)
                .HasForeignKey(r => r.DestinoId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(r => r.Turista)
                .WithMany(t => t.Reservas)
                .HasForeignKey(r => r.TuristaId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
