using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CogniFlow.Api.Controllers
{
    [Route("api/role-permissions")]
    [ApiController]
    public class RolePermissionsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RolePermissionsController(AppDbContext context)
        {
            _context = context;
        }

        // GET ALL PERMISSIONS MATRIX
        [HttpGet]
        public async Task<IActionResult> GetPermissions()
        {
            var data = await _context.RolePermissions.ToListAsync();
            return Ok(data);
        }

        // UPDATE PERMISSION
        [HttpPost("update")]
        public async Task<IActionResult> UpdatePermission([FromBody] PermissionUpdateDto dto)
        {
            var permission = await _context.RolePermissions
                .FirstOrDefaultAsync(x => x.Role == dto.Role && x.Permission == dto.Permission);

            if (permission == null)
            {
                permission = new RolePermission
                {
                    Role = dto.Role,
                    Permission = dto.Permission,
                    IsAllowed = dto.IsAllowed
                };

                _context.RolePermissions.Add(permission);
            }
            else
            {
                permission.IsAllowed = dto.IsAllowed;
            }

            await _context.SaveChangesAsync();

            return Ok(new { message = "Permission Updated Successfully" });
        }

        // BULK UPDATE (for Save Change button)
        [HttpPost("bulk-update")]
        public async Task<IActionResult> BulkUpdate([FromBody] List<PermissionUpdateDto> updates)
        {
            foreach (var dto in updates)
            {
                var permission = await _context.RolePermissions
                    .FirstOrDefaultAsync(x => x.Role == dto.Role && x.Permission == dto.Permission);

                if (permission == null)
                {
                    _context.RolePermissions.Add(new RolePermission
                    {
                        Role = dto.Role,
                        Permission = dto.Permission,
                        IsAllowed = dto.IsAllowed
                    });
                }
                else
                {
                    permission.IsAllowed = dto.IsAllowed;
                }
            }

            await _context.SaveChangesAsync();

            return Ok(new { message = "Permissions Saved Successfully" });
        }
    }
}