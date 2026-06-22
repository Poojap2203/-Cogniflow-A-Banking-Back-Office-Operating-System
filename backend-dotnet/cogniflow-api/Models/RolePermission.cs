using System.ComponentModel.DataAnnotations;

namespace CogniFlow.Api.Models
{
    public class RolePermission
    {
        [Key]
        public int Id { get; set; }

        public string Role { get; set; }

        public string Permission { get; set; }

        public bool IsAllowed { get; set; }
    }
}