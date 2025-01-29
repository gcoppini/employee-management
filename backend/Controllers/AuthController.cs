using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using EmployeePortal.DTO;
using EmployeePortal.Models;
using EmployeePortal.Services;

namespace IdentityDbContext1.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    public AuthController(IAuthService authService) => _authService = authService;

    [HttpGet("ListUsers"), Authorize]
    public async Task<IActionResult> GetAllUsers() => Ok(await _authService.UserList());

    [HttpPost("register")]
    public async Task<ActionResult<User>> Register(EmployeeDto request) => Ok(await _authService.Register(request));

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto request) => Ok(await _authService.Login(request));

}
