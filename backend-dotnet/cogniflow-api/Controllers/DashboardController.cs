using CogniFlow.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;


namespace TimeClockWizardAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        // ASSET OVERVIEW
        [HttpGet("assets-overview")]
        public async Task<IActionResult> GetAssetsOverview()
        {
            var totalAssets = await _context.Assets.CountAsync();

            var data = new
            {
                totalAssets,
                loans = 0,
                fixedDeposits = 0,
                mortgages = 0,
                percentage = 100
            };

            return Ok(data);
        }

        // PENDING DOCUMENTS
        [HttpGet("pending-documents")]
        public IActionResult GetPendingDocuments()
        {
            var data = new
            {
                totalPending = 0,
                kycVerification = 0,
                loanAgreements = 0,
                assetProofUpdates = 0,
                percentage = 0
            };

            return Ok(data);
        }

        // WORKFLOW TASKS
        [HttpGet("workflow-tasks")]
        public IActionResult GetWorkflowTasks()
        {
            var data = new
            {
                tasksPending = 0,
                hitlReview = 0,
                supervisorApproval = 0,
                percentage = 0
            };

            return Ok(data);
        }

        // COMPLIANCE
        [HttpGet("compliance")]
        public IActionResult GetCompliance()
        {
            var data = new
            {
                complianceScore = 100,
                notifications = new string[]
                {
                    "Audit logs updated",
                    "Risk scoring completed",
                    "System audit-ready"
                }
            };

            return Ok(data);
        }
    }
}