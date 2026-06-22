public class RiskFlag
{
    public int Id { get; set; }
    public int RiskAssessmentId { get; set; }

    public string Title { get; set; }
    public string Description { get; set; }
    public string Severity { get; set; } // High / Medium / Low
}