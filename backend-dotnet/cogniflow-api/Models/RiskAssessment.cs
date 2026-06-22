public class RiskAssessment
{
    public int Id { get; set; }
    public string AssetId { get; set; }
    public string Branch { get; set; }
    public string SubmittedBy { get; set; }
    public string Status { get; set; }

    public double RiskScore { get; set; }
    public string RiskLevel { get; set; }

    public string AIExplanation { get; set; }
}