using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.DTOs
{
    public class VerifyOtpDto
    {
        [Required]
        public string EmployeeId { get; set; }

        [Required]
        public string Otp { get; set; }
    }
}
