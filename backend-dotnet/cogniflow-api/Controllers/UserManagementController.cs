using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CogniFlow.Api.Controllers
{
    [Route("api/user-management")]
    [ApiController]
    public class UserManagementController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UserManagementController(AppDbContext context)
        {
            _context = context;
        }

        // GET USERS
        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _context.UserManagements.ToListAsync();
            return Ok(users);
        }

        // ADD USER
        [HttpPost]
        public async Task<IActionResult> AddUser([FromBody] UserManagement user)
        {
            if (user == null)
                return BadRequest("Invalid user");

            user.Status = "Active";
            user.LastLogin = DateTime.Now;

            _context.UserManagements.Add(user);
            await _context.SaveChangesAsync();

            return Ok(user);
        }

        // UPDATE USER
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, [FromBody] UserManagement updatedUser)
        {
            var user = await _context.UserManagements.FindAsync(id);

            if (user == null)
                return NotFound();

            user.EmployeeId = updatedUser.EmployeeId;
            user.Name = updatedUser.Name;
            user.Role = updatedUser.Role;
            user.Branch = updatedUser.Branch;

            await _context.SaveChangesAsync();

            return Ok(user);
        }

        // ACTIVATE / DEACTIVATE USER
        [HttpPut("status/{id}")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
        {
            var user = await _context.UserManagements.FindAsync(id);

            if (user == null)
                return NotFound();

            user.Status = status;
            user.LastLogin = DateTime.Now;

            await _context.SaveChangesAsync();

            return Ok(user);
        }
    }
}