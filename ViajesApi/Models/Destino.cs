using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViajesApi.Models;

public class Destino
{
    [Key]
    public int DestinoId { get; set; }

    [Required, MaxLength(120)]
    public string Nombre { get; set; } = string.Empty;

    [Required, MaxLength(80)]
    public string Pais { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Descripcion { get; set; }

    [Column(TypeName = "decimal(10,2)")]
    [Range(0, 1_000_000)]
    public decimal Costo { get; set; }

    public ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();
}
