using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.DTOs
{
    public class LoginDto
    {
        [Required]
        public string EmployeeId { get; set; }

        [Required]
        public string Password { get; set; }
    }
}
