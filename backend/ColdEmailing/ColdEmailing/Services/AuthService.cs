using ColdEmailing.Data;
using ColdEmailing.Dtos;
using ColdEmailing.Helpers;
using ColdEmailing.Models;
using Microsoft.EntityFrameworkCore;
using System.Runtime.CompilerServices;

namespace ColdEmailing.Services
{
    public class AuthService
    {

        private readonly TokenService _tokenService;
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthService(AppDbContext context, TokenService tokenService, IConfiguration config)
        {
            _context = context;
            _tokenService = tokenService;
            _config = config;
        }

        public async Task<AuthResponseDto> LoginAsync(string email, string password)
        {
            try
            {
                var user = await _context.Users
                    .FirstOrDefaultAsync(x => x.Email == email);

                if (user == null || string.IsNullOrEmpty(user.PasswordHash))
                    throw new Exception("Invalid credentials");

                if (!PasswordHasher.Verify(user.PasswordHash, password))
                    throw new Exception("Invalid credentials");

                var accessToken = _tokenService.GenerateToken(user);
                var refreshToken = RefreshTokenGenerator.Generate();

                user.RefreshToken = refreshToken;

                var refreshDays = int.TryParse(
                    _config["Jwt:RefreshTokenDays"],
                    out var days
                ) ? days : 7;

                user.RefreshTokenExpiry = DateTime.UtcNow.AddDays(refreshDays);

                await _context.SaveChangesAsync();

                return new AuthResponseDto
                {
                    AccessToken = accessToken,
                    RefreshToken = refreshToken
                };
            }
            catch (Exception ex)
            {
                // 🔴 Log the actual error (VERY IMPORTANT)
                // _logger.LogError(ex, "Login failed for email {Email}", email);

                // Re-throw a safe message to the caller
                throw new Exception(ex.Message);
            }
        }



        public async Task RegisterAsync(string email, string password)
        {
            var exists = await _context.Users.AnyAsync(x => x.Email == email);
            if (exists)
                throw new Exception("Email already registered");

            var user = new Users
            {
                Email = email,
                PasswordHash = PasswordHasher.Hash(password),
                Role = "User",
                IsActive = true,
                CreatedDate = DateTime.Now
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
        }

        public async Task LogoutAsync(int userId)
        {
            var user = await _context.Users.FindAsync(userId);
            user.RefreshToken = null;
            user.RefreshTokenExpiry = null;
            await _context.SaveChangesAsync();
        }

    }
}
