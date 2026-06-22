namespace CogniFlow.Api.Models
{
    public class PermissionUpdateDto
    {
        public string Role { get; set; }

        public string Permission { get; set; }

        public bool IsAllowed { get; set; }
    }
}