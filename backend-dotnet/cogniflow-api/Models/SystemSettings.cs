namespace CogniFlow.Api.Models
{
    public class SystemSettings
    {
        public int Id { get; set; }

        public bool AMLMonitoring { get; set; }

        public bool KYCVerification { get; set; }

        public bool GeoRiskCheck { get; set; }

        public bool TwoFactorAuth { get; set; }

        public int SessionTimeout { get; set; }

        public int LoginAttemptLimit { get; set; }

        public string Theme { get; set; }

        public string TimeZone { get; set; }

        public string DateFormat { get; set; }

        public string Currency { get; set; }
    }
}