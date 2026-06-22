using CogniFlow.Api.Data;
using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/ai")]
public class AIController : ControllerBase
{
    private readonly AppDbContext _context;

    public AIController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("insight/{id}")]
    public async Task<IActionResult> GetInsight(int id)
    {
        var insight = await _context.AIInsights.FindAsync(id);

        if (insight == null)
            return NotFound("AI Insight not found");

        return Ok(insight);
    }
}