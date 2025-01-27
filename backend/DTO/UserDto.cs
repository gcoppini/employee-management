using EmployeePortal.Models;
using System.Text.Json.Serialization;

namespace EmployeePortal.DTO
{
    public class UserDto
    {
        public string UserName { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public DateTime DateOfBirth { get; set; }

        [JsonConverter(typeof(JsonStringEnumConverter))]
        public EnumRoles Role { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string DocumentNumber { get; set; }
        public string Phone { get; set; }
        public string Mobile { get; set; }
        public Employee? Manager { get; set; }
        
    }
}
