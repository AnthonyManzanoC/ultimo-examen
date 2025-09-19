using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViajesApi.Models;

public class Reserva
{
    [Key]
    public int ReservaId { get; set; }

    [Required]
    public int DestinoId { get; set; }

    [Required]
    public int TuristaId { get; set; }

    [Required]
    public DateTime FechaReserva { get; set; } = DateTime.UtcNow;

    [Range(1, 1000)]
    public int CantidadPersonas { get; set; } = 1;

    [Column(TypeName = "decimal(12,2)")]
    public decimal MontoTotal { get; set; }

    // Navigation
    public Destino? Destino { get; set; }
    public Turista? Turista { get; set; }
}
