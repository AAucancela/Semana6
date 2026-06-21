using Microsoft.AspNetCore.Mvc;
using APILogin.Data;
using APILogin.Models;
using Microsoft.EntityFrameworkCore;

namespace APILogin.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _db;
        public AuthController(ApplicationDbContext db)
        {
            _db = db;
        }

     
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] Usuario dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
                return BadRequest(new { message = "Username and password required" });

            var exists = await _db.Usuarios.AnyAsync(u => u.Username == dto.Username);
            if (exists) return Conflict(new { message = "Usuario ya existe" });

            var user = new Usuario
            {
                Username = dto.Username,
                Estado = true,
                Password = dto.Password
            };

            _db.Usuarios.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new { message = "Usuario creado", userId = user.Id });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] Usuario dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
                return BadRequest(new { message = "Username and password required" });

            var user = await _db.Usuarios.SingleOrDefaultAsync(u => u.Username == dto.Username);
            if (user == null) return Unauthorized(new { message = "Credenciales inválidas" });
            if ((bool)!user.Estado) return Forbid();

            if (user.Password != dto.Password)
                return Unauthorized(new { message = "Credenciales inválidas" });

            // Por defecto no devolvemos token, sólo información básica
            return Ok(new { message = "Login exitoso", userId = user.Id, username = user.Username });
        }
    }
}
