using System;

//namespace CogniFlow.Api.DTOs
//{
//    public class GenerateReportDto
//    {
//        public DateTime StartDate { get; set; }

//        public DateTime EndDate { get; set; }

//        public int BranchId { get; set; }

//        public string RiskLevel { get; set; }
//    }
//}
namespace CogniflowAPI.DTOs
{
    public class GenerateReportDto
    {
        public string? Branch { get; set; }
        public string? RiskLevel { get; set; }
        public string? DateRange { get; set; }
    }
}