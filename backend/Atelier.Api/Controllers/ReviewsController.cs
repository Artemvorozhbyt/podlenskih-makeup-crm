using Atelier.Api.Data;
using Atelier.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReviewsController : ControllerBase
{
    private readonly AtelierDbContext _db;

    public ReviewsController(AtelierDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<ReviewsSummaryDto>> GetAll(CancellationToken ct)
    {
        var items = await _db.Reviews
            .AsNoTracking()
            .Where(r => r.IsApproved)
            .OrderByDescending(r => r.CreatedAtUtc)
            .Take(100)
            .ToListAsync(ct);

        var dtos = items.Select(MapToDto).ToList();
        var avg = items.Count > 0 ? Math.Round(items.Average(r => r.Rating), 2) : 5.0;
        return Ok(new ReviewsSummaryDto(avg, items.Count, dtos));
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("admin")]
    public async Task<ActionResult<List<ReviewDto>>> GetAllAdmin(CancellationToken ct)
    {
        var items = await _db.Reviews
            .AsNoTracking()
            .OrderByDescending(r => r.CreatedAtUtc)
            .ToListAsync(ct);

        return Ok(items.Select(MapToDto).ToList());
    }

    [EnableRateLimiting("reviews")]
    [HttpPost]
    public async Task<ActionResult<ReviewDto>> Create([FromBody] CreateReviewRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var tag = string.IsNullOrWhiteSpace(req.ServiceTag) ? null : req.ServiceTag.Trim();
        var entity = new ReviewEntity
        {
            AuthorName = req.Name.Trim(),
            Rating = req.Rating,
            Text = req.Text.Trim(),
            ServiceTagUa = tag ?? "Клієнтка візажиста",
            ServiceTagPl = tag ?? "Klientka wizażystki",
            ServiceTagEn = tag ?? "Makeup Client",
            IsApproved = true,
            CreatedAtUtc = DateTime.UtcNow
        };

        _db.Reviews.Add(entity);
        await _db.SaveChangesAsync(ct);

        return CreatedAtAction(nameof(GetAll), MapToDto(entity));
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<ReviewDto>> Update(int id, [FromBody] UpdateReviewRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var review = await _db.Reviews.FirstOrDefaultAsync(r => r.Id == id, ct);
        if (review is null) return NotFound();

        review.AuthorName = req.Name.Trim();
        review.Rating = req.Rating;
        review.Text = req.Text.Trim();
        if (!string.IsNullOrWhiteSpace(req.ServiceTagUa)) review.ServiceTagUa = req.ServiceTagUa.Trim();
        if (!string.IsNullOrWhiteSpace(req.ServiceTagPl)) review.ServiceTagPl = req.ServiceTagPl.Trim();
        if (!string.IsNullOrWhiteSpace(req.ServiceTagEn)) review.ServiceTagEn = req.ServiceTagEn.Trim();
        review.IsApproved = req.IsApproved;
        review.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        return Ok(MapToDto(review));
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var review = await _db.Reviews.FirstOrDefaultAsync(r => r.Id == id, ct);
        if (review is null) return NotFound();

        _db.Reviews.Remove(review);
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static ReviewDto MapToDto(ReviewEntity r) => new(
        r.Id,
        r.AuthorName,
        r.Rating,
        r.Text,
        new LocalizedTextDto(r.ServiceTagUa, r.ServiceTagPl, r.ServiceTagEn),
        r.CreatedAtUtc.ToString("yyyy-MM-dd"),
        r.IsApproved
    );
}
