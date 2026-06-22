namespace CogniFlow.Api.Models
{
    public class AuditLog
    {
        public int Id { get; set; }

        public string Who { get; set; }

        public string What { get; set; }

        public DateTime When { get; set; }

        public string ActionPerformed { get; set; }
    }
}