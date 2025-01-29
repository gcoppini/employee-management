using EmployeePortal.DTO;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Runtime.InteropServices;

namespace EmployeePortal.Models
{
    public class Employee
    {
        [Key]
        public int Id { get; set; }

        public Guid UserId { get; set; }

        public Guid? ManagerId { get; set; }

        public required string FirstName { get; set; }

        public required string LastName { get; set; }

        public required string DocumentNumber { get; set; }
    }
}
