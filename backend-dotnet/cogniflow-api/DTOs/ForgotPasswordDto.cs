using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.DTOs
{
    public class ForgotPasswordDto
    {
        [Required]
        public string EmployeeId { get; set; }
    }
}
