using Azure.Core;
using EmployeePortal.Data;
using EmployeePortal.DTO;
using EmployeePortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace EmployeePortal.Repository
{
    public class EmployeeRepository
    {
        private readonly AppDbContext db;
        private readonly UserManager<User> _userManager;
        
        public EmployeeRepository(AppDbContext dbContext, 
                                    UserManager<User> userManager)
        {
            _userManager = userManager;
            db = dbContext;
        }

        public async Task<List<Employee>> GetAllEmployees()
        {
            return await db.Employees.ToListAsync();
        }
        public async Task<EmployeeDto> GetEmployeeById(int id)
        {
            var employee = await db.Employees.FindAsync(id);
            if (employee == null)
            {
                throw new Exception("Employee not found");
            }
            
            var user = await _userManager.FindByIdAsync(employee.UserId.ToString());
            if (user == null)
            {
                throw new Exception("User not found");
            }

            var userRoles = (await _userManager.GetRolesAsync(user)).FirstOrDefault();
            var role = EnumRoles.Employee;

            if (userRoles != null) { 
                 role = (EnumRoles)Enum.Parse(typeof(EnumRoles), userRoles,true);
            }

            var employeeDto = new EmployeeDto
            {
                Id = employee.Id,
                FirstName = employee.FirstName,
                LastName = employee.LastName,
                ManagerId = employee.ManagerId,
                UserId = employee.UserId,
                DocumentNumber = employee.DocumentNumber,
                UserName = user.UserName,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                DateOfBirth = user.DateOfBirth,
                Role = role
            };

            return employeeDto;
        }
        
        public async Task SaveEmployee(Employee emp)
        {
            await db.Employees.AddAsync(emp);
            await db.SaveChangesAsync();
        }

        public async Task UpdateEmployee(int id, EmployeeDto obj)
        {
            var employee = await db.Employees.FindAsync(id);
            if (employee == null) 
            {
                throw new Exception("Employee not found.");
            }

            var user = await _userManager.FindByIdAsync(employee.UserId.ToString());
            if (user == null)
            {
                throw new Exception("User not found");
            }

            employee.FirstName = obj.FirstName;
            employee.LastName = obj.LastName;
            employee.DocumentNumber = obj.DocumentNumber;
            employee.ManagerId = obj.ManagerId;

            user.PhoneNumber = obj.PhoneNumber;
            user.DateOfBirth = obj.DateOfBirth;
            user.Email = obj.Email;
            user.UserName = obj.UserName;

            var userRoles = await _userManager.GetRolesAsync(user);
            var newRole = obj.Role;

            if (userRoles != null && userRoles.Count > 0)
            {
                var currentRole = (EnumRoles)Enum.Parse(typeof(EnumRoles), userRoles.First(), true);
                
                if (currentRole != newRole)
                {
                    await _userManager.RemoveFromRoleAsync(user, Enum.GetName(currentRole).ToUpper());
                    await _userManager.AddToRoleAsync(user, Enum.GetName(newRole).ToUpper());
                }
            }
            else
            {
                await _userManager.AddToRoleAsync(user, Enum.GetName(newRole).ToUpper());
            }

            await _userManager.UpdateAsync(user);

            await db.SaveChangesAsync();
        }

        public async Task DeleteEmployee(int id)
        {
            var employee = await db.Employees.FindAsync(id);
            if (employee == null)
            {
                throw new Exception("Employee not found");
            }
            db.Employees.Remove(employee);
            await db.SaveChangesAsync();
        }
    }
}
