using Atelier.Api.Data;
using Atelier.Api.Models;
using Atelier.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AtelierDbContext _db;
    private readonly AuthService _auth;

    public AuthController(AtelierDbContext db, AuthService auth)
    {
        _db = db;
        _auth = auth;
    }

    [EnableRateLimiting("login")]
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponseDto>> Login([FromBody] LoginRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var normalizedUser = req.Username.Trim().ToUpperInvariant();
        var user = await _db.AdminUsers.FirstOrDefaultAsync(
            u => u.Username.ToUpper() == normalizedUser, ct);

        if (user is null || !AuthService.VerifyPassword(req.Password, user.PasswordHash))
            return Unauthorized(new { error = "Invalid username or password." });

        return Ok(_auth.GenerateToken(user));
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult Me() => Ok(new
    {
        username = User.Identity?.Name,
        roles = User.Claims.Where(c => c.Type == System.Security.Claims.ClaimTypes.Role).Select(c => c.Value)
    });
}
