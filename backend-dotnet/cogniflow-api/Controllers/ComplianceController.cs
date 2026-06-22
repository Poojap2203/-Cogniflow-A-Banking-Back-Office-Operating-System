using CogniFlow.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/compliance")]
public class ComplianceController : ControllerBase
{
    private readonly AppDbContext _context;

    public ComplianceController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("{loanId}")]
    public async Task<IActionResult> GetReview(string loanId)
    {
        var review = await _context.ComplianceReviews
            .FirstOrDefaultAsync(x => x.LoanId == loanId);

        if (review == null)
            return NotFound();

        return Ok(review);
    }

    [HttpPost("decision")]
    public async Task<IActionResult> SubmitDecision([FromBody] ComplianceReview model)
    {
        var review = await _context.ComplianceReviews
            .FirstOrDefaultAsync(x => x.Id == model.Id);

        if (review == null)
            return NotFound();

        review.Decision = model.Decision;
        await _context.SaveChangesAsync();

        return Ok(new { message = "Decision updated successfully" });
    }
}