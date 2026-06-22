public class RiskResponseDTO
{
    public string AssetId { get; set; }
    public string Branch { get; set; }
    public string SubmittedBy { get; set; }
    public string Status { get; set; }

    public double RiskScore { get; set; }
    public string RiskLevel { get; set; }

    public RiskBreakdown Breakdown { get; set; }
    public List<RiskFlag> Flags { get; set; }

    public string AIExplanation { get; set; }
}