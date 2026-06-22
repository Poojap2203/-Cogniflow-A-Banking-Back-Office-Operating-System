public class RiskBreakdown
{
    public int Id { get; set; }
    public int RiskAssessmentId { get; set; }

    public int TransactionVolume { get; set; }
    public int KYCVerification { get; set; }
    public int GeographicalRisk { get; set; }
    public int AMLAlerts { get; set; }
    public int BehavioralHistory { get; set; }
}