using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagementSystem.Server.Data;
using EmployeeManagementSystem.Server.Models;

namespace EmployeeManagementSystem.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DepartmentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: All Departments
        [HttpGet]
        public async Task<IActionResult> GetDepartments()
        {
            var departments =
                await _context.Departments.ToListAsync();

            return Ok(departments);
        }

        // GET: Department by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDepartment(int id)
        {
            var department =
                await _context.Departments.FindAsync(id);

            if (department == null)
            {
                return NotFound();
            }

            return Ok(department);
        }

        // POST: Add Department
        [HttpPost]
        public async Task<IActionResult> AddDepartment(
            Department department)
        {
            _context.Departments.Add(department);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetDepartment),
                new { id = department.DepartmentId },
                department
            );
        }
    }
}