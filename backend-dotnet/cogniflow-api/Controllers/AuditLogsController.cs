using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CogniFlow.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuditLogsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuditLogsController(AppDbContext context)
        {
            _context = context;
        }

        // GET ALL LOGS
        [HttpGet]
        public async Task<IActionResult> GetLogs()
        {
            var logs = await _context.AuditLogs
                .OrderByDescending(x => x.When)
                .ToListAsync();

            return Ok(logs);
        }

        // ADD LOG
        [HttpPost]
        public async Task<IActionResult> AddLog([FromBody] AuditLog log)
        {
            if (log == null)
            {
                return BadRequest("Log data is required");
            }

            log.When = DateTime.Now;

            _context.AuditLogs.Add(log);
            await _context.SaveChangesAsync();

            return Ok(log);
        }
    }
}