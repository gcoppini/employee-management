using Microsoft.AspNetCore.Identity;

namespace EmployeePortal.Models
{
    public class User : IdentityUser
    {
        public DateTime DateOfBirth { get; set; }
    }
}
