namespace CogniFlow.Api.Models
{
    public class Asset
    {
        public int Id { get; set; }

        public string AssetId { get; set; }

        public string AssetType { get; set; }

        public string Owner { get; set; }

        public string? LoanId { get; set; }

        public string? CustomerId { get; set; }

        public string Status { get; set; }

        public string CurrentStage { get; set; }

        public string AiStatus { get; set; }

        public DateTime CreatedDate { get; set; }

        public DateTime LastUpdated { get; set; }
    }
}