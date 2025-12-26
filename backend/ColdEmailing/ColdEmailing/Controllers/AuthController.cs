using ColdEmailing.Data;
using ColdEmailing.Dtos;
using ColdEmailing.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ColdEmailing.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : Controller
    {
        private readonly AuthService _authService;
        private readonly AppDbContext _context;
        private readonly TokenService _tokenService;

        public AuthController(AuthService authService,AppDbContext context,TokenService tokenService)
        {
            _authService = authService;
            _context = context;
            _tokenService = tokenService;
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh(TokenRefreshDto dto)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(x =>
                    x.RefreshToken == dto.RefreshToken &&
                    x.RefreshTokenExpiry > DateTime.UtcNow);

            if (user == null)
                return Unauthorized();

            var newAccessToken = _tokenService.GenerateToken(user);
            return Ok(new { accessToken = newAccessToken });
        }


        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var token = await _authService.LoginAsync(dto.Email, dto.Password);
            return Ok(new { token });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            await _authService.RegisterAsync(dto.Email, dto.Password);
            return Ok("Registration successful");
        }

    }
}
