using EmployeePortal.Models;
using System.Text.Json.Serialization;

namespace EmployeePortal.DTO
{
    public class EmployeeDto
    {
        public int? Id { get; set; }
        public Guid? UserId { get; set; }
        public Guid? ManagerId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string DocumentNumber { get; set; }
        public string PhoneNumber { get; set; }
        public DateTime DateOfBirth { get; set; }
        public string Email { get; set; }
        public string UserName { get; set; }
        public string? Password { get; set; }

        [JsonConverter(typeof(JsonStringEnumConverter))]
        public EnumRoles Role { get; set; }
    }
}
