using EmployeePortal.Data;
using EmployeePortal.DTO;
using EmployeePortal.Extensions;
using EmployeePortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;


namespace EmployeePortal.Services
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _context;
        private readonly UserManager<User> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;

        public AuthService(RoleManager<IdentityRole> roleManager, UserManager<User> userManager, AppDbContext context)
        {
            _roleManager = roleManager;
            _userManager = userManager;
            _context = context;
        }

        public async Task<EmployeeDto> Register(EmployeeDto request)
        {
            var user = new User
            {
                UserName = request.UserName,
                Email = request.Email,
                DateOfBirth = request.DateOfBirth,
                PhoneNumber = request.PhoneNumber,
            };

            var result = await _userManager.CreateAsync(user, request.Password);
            if (!result.Succeeded)
            {
                foreach (IdentityError error in result.Errors)
                    Console.WriteLine($"Oops! {error.Description} ({error.Code}");
              
                throw new Exception("Error creating new user");
            }

            await _userManager.AddToRoleAsync(user, Enum.GetName(request.Role).ToUpper());

            var employee = new Employee
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                DocumentNumber = request.DocumentNumber,
                ManagerId = request.ManagerId,
                UserId = Guid.Parse(user.Id),
            };
            
            _context.Employees.Add(employee);

            await _context.SaveChangesAsync();


            IList<string> list = (await _userManager.GetRolesAsync(user));
            var userRole = (EnumRoles)Enum.Parse(typeof(EnumRoles), list.FirstOrDefault().ToString());
            var employeeDto = new EmployeeDto
            {
                Id = employee.Id,
                FirstName = employee.FirstName,
                LastName = employee.LastName,
                DocumentNumber = employee.DocumentNumber,
                ManagerId = employee.ManagerId,
                UserId = employee.UserId,
                UserName = user.UserName,
                Email = user.Email,
                DateOfBirth = user.DateOfBirth,
                Role = userRole
            };

            return employeeDto;
        }

        public async Task<string> Login(LoginDto request)
        {
            var user = await _context.Users.FirstOrDefaultAsync(e => e.Email == request.Email);

            if (user != null)
            {
                var loginResult = await _userManager.CheckPasswordAsync(user, request.Password);

                if (loginResult)
                {
                    var roles = await _userManager.GetRolesAsync(user);
                    var roleClaims = roles.Select(role => new Claim(ClaimTypes.Role, role)).ToList();
                    roleClaims.Add(new Claim(ClaimTypes.Email, request.Email));
                    var token = CreateTokenInJwtAuthorizationFromUsers.CreateToken(user, roleClaims);
                    return System.Text.Json.JsonSerializer.Serialize(token);
                }
            }

            throw new BadHttpRequestException("Invalid username or password.");
        }

        public async Task<List<User>> UserList() => await _context.Users.ToListAsync();
    }
}
