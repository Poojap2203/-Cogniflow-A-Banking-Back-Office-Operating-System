using CogniFlow.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/risk")]
public class RiskController : ControllerBase
{
    private readonly AppDbContext _context;

    public RiskController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("{assetId}")]
    public async Task<IActionResult> GetRisk(string assetId)
    {
        var risk = await _context.RiskAssessments
            .FirstOrDefaultAsync(x => x.AssetId.ToLower() == assetId.ToLower());

        if (risk == null)
            return NotFound("Risk data not found");

        var breakdown = await _context.RiskBreakdowns
            .FirstOrDefaultAsync(x => x.RiskAssessmentId == risk.Id);

        var flags = await _context.RiskFlags
            .Where(x => x.RiskAssessmentId == risk.Id)
            .ToListAsync();

        var response = new RiskResponseDTO
        {
            AssetId = risk.AssetId,
            Branch = risk.Branch,
            SubmittedBy = risk.SubmittedBy,
            Status = risk.Status,
            RiskScore = risk.RiskScore,
            RiskLevel = risk.RiskLevel,
            Breakdown = breakdown,
            Flags = flags,
            AIExplanation = risk.AIExplanation
        };

        return Ok(response);
    }
}