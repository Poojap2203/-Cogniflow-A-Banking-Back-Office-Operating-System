public class ComplianceReview
{
    public int Id { get; set; }
    public string LoanId { get; set; }
    public string AssetId { get; set; }
    public decimal Amount { get; set; }
    public string CustomerId { get; set; }

    public bool IdentityProof { get; set; }
    public bool AssetProof { get; set; }
    public bool AdditionalDocs { get; set; }

    public string Decision { get; set; } // Approve / Reject / SendBack
}