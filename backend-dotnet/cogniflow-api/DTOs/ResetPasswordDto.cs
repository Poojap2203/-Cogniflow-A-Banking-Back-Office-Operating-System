using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.DTOs
{
    public class ResetPasswordDto
    {
        [Required]
        public string EmployeeId { get; set; }

        [Required]
        public string NewPassword { get; set; }
    }
}
