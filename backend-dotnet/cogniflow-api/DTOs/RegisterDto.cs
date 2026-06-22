using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.DTOs
{
    public class RegisterDto
    {
        [Required]
        public string EmployeeId { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        [Required, MinLength(6)]
        public string Password { get; set; }
    }
}
