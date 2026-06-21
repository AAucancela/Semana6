using System.ComponentModel.DataAnnotations;

namespace APILogin.Models
{
    public class Usuario
    {
        [Key]
        public int? Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string? Username { get; set; }

        [Required]
        public string? Password { get; set; }

        // Estado activo/inactivo
        public bool? Estado { get; set; } = true;
    }
}
