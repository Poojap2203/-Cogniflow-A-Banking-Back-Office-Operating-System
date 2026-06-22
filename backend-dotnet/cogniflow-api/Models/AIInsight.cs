public class AIInsight
{
    public int Id { get; set; }
    public double ConfidenceScore { get; set; }
    public string Summary { get; set; }

    public string KeyFactors { get; set; } // JSON string or separate table
}