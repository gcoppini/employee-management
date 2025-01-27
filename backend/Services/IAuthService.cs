using EmployeePortal.DTO;
using EmployeePortal.Models;

namespace EmployeePortal.Services;
public interface IAuthService
{
    public Task<User> Register(UserDto request);
    public Task<string> Login(LoginDto userDto);
    public Task<List<User>> UserList();
}
