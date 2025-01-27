using System.ComponentModel.DataAnnotations;

namespace EmployeePortal.Models
{
    public class Employee
    {
        [Key]
        public int Id { get; set; }

        public Guid UserId { get; set; }

        public required string FirstName { get; set; }

        public required string LastName { get; set; }

        public required string DocumentNumber { get; set; }

        public required string Phone { get; set; }

        public required string Mobile { get; set; }

        public Employee? Manager { get; set; }
    }
}
