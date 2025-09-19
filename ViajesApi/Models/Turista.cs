using System.ComponentModel.DataAnnotations;

namespace ViajesApi.Models;

public class Turista
{
    [Key]
    public int TuristaId { get; set; }

    [Required, MaxLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Apellido { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(200)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(30)]
    public string? Telefono { get; set; }

    public ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();
}
