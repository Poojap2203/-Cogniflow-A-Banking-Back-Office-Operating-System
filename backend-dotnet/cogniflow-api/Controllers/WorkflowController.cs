using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace CogniFlow.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WorkflowController : ControllerBase
    {

        [HttpGet("{assetId}")]
        public IActionResult GetWorkflow(string assetId)
        {
            // Example values (normally from DB + AI service)
            decimal loanAmount = 250000;
            int aiConfidence = 65;

            string routedTo;
            string status;

            if (loanAmount > 200000 && aiConfidence < 70)
            {
                routedTo = "Compliance Officer";
                status = "Awaiting Compliance";
            }
            else if (aiConfidence > 85)
            {
                routedTo = "Auto Approval";
                status = "Approved Automatically";
            }
            else
            {
                routedTo = "Supervisor";
                status = "Manual Review";
            }

            var result = new WorkflowResult
            {
                RuleApplied = "Loan Amount > ₹2,00,000 AND AI Confidence < 70%",
                RoutedTo = routedTo,
                Status = status,
                Description = "This routing decision was automatically applied by the system and cannot be edited."
            };

            return Ok(result);
        }
    }
}