using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.Models
{
    public class User
    {
        public int UserId { get; set; }

        [Required]
        [MaxLength(50)]
        public string EmployeeId { get; set; }

        [EmailAddress]
        [MaxLength(100)]
        public string? Email { get; set; }

        [MaxLength(15)]
        public string? Mobile { get; set; }

        [Required]
        public string PasswordHash { get; set; }

        public bool IsActive { get; set; } = true;

        // Prevent reset without OTP verification
        public bool IsOtpVerified { get; set; } = false;

        //  Future-proof for role-based authorization
        [MaxLength(20)]
        public string Role { get; set; } = "User";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation Property
        public ICollection<OtpVerification>? OtpVerifications { get; set; }
    }
}
