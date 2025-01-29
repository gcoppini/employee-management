using EmployeePortal.DTO;
using EmployeePortal.Handlers;
using EmployeePortal.Models;
using EmployeePortal.Repository;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace EmployeePortal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly EmployeeRepository _employeeRepository;
        

        public EmployeeController(EmployeeRepository employeeRepository)
        {
            _employeeRepository = employeeRepository;
        }

        [Authorize]
        [HttpGet]
        public async Task<ActionResult> EmployeeList()
        {
            var allEmployees = await _employeeRepository.GetAllEmployees();
            return Ok(allEmployees);
        }
        
        [Authorize]
        [HttpGet("{id}")]
        public async Task<ActionResult> GetEmployeeById(int id)
        {
            var employee = await _employeeRepository.GetEmployeeById(id);
            
            return Ok(employee);
        }

        [MinimumAgeAuthorize(18)]
        [Authorize]
        [HttpPost]
        public async Task<ActionResult> AddEmployee(Employee vm)
        {
            await _employeeRepository.SaveEmployee(vm);
            return Ok(vm);
        }

        [Authorize]
        //[MinimumAgeAuthorize(18)]
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateEmployee(int id, [FromBody] EmployeeDto vm)
        {
            await _employeeRepository.UpdateEmployee(id, vm);
            return Ok(vm);
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteEmployee(int id)
        {
            await _employeeRepository.DeleteEmployee(id);
            return Ok();
        }
    }
}