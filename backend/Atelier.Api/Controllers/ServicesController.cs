using System.Text.Json;
using Atelier.Api.Data;
using Atelier.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ServicesController : ControllerBase
{
    private readonly AtelierDbContext _db;

    public ServicesController(AtelierDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<ServiceDto>>> GetAll(CancellationToken ct)
    {
        var items = await _db.Services
            .AsNoTracking()
            .Where(s => s.IsActive)
            .OrderBy(s => s.DisplayOrder)
            .ToListAsync(ct);

        var result = items.Select(MapToDto).ToList();
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ServiceDto>> GetById(int id, CancellationToken ct)
    {
        var item = await _db.Services.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id && s.IsActive, ct);
        if (item is null) return NotFound(new { error = "Service not found" });
        return Ok(MapToDto(item));
    }

    public static ServiceDto MapToDto(ServiceEntity s) => new(
        s.Id,
        s.Category,
        s.DurationMinutes,
        s.PricePln,
        s.IsFeatured,
        new LocalizedTextDto(s.TitleUa, s.TitlePl, s.TitleEn),
        new LocalizedTextDto(s.SubtitleUa, s.SubtitlePl, s.SubtitleEn),
        new LocalizedTextDto(s.DescriptionUa, s.DescriptionPl, s.DescriptionEn),
        new LocalizedListDto(
            ParseList(s.IncludesJsonUa),
            ParseList(s.IncludesJsonPl),
            ParseList(s.IncludesJsonEn)
        )
    );

    private static string[] ParseList(string json)
    {
        try
        {
            return JsonSerializer.Deserialize<string[]>(json) ?? Array.Empty<string>();
        }
        catch
        {
            return Array.Empty<string>();
        }
    }
}
