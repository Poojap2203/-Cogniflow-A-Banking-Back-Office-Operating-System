using System;

namespace CogniFlow.Api.Models
{
    public class UserManagement
    {
        public int Id { get; set; }

        public string? EmployeeId { get; set; }

        public string? Name { get; set; }

        public string? Role { get; set; }

        public string? Branch { get; set; }

        public string Status { get; set; } = "Active";

        public DateTime LastLogin { get; set; } = DateTime.Now;
    }
}