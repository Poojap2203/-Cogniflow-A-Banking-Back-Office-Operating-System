using CogniFlow.Api.Data;
using CogniflowAPI.DTOs;
using CogniflowAPI.Models;
using iText.Kernel.Pdf;
using iText.Layout;
using iText.Layout.Element;
using Microsoft.AspNetCore.Mvc;
using OfficeOpenXml;

namespace CogniflowAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportsController : ControllerBase
    {
        private readonly AppDbContext _context;


    public ReportsController(AppDbContext context)
        {
            _context = context;
        }

        // ✅ GET ALL REPORTS
        [HttpGet]
        public IActionResult GetReports()
        {
            var reports = _context.Reports
                .OrderByDescending(r => r.GeneratedOn)
                .ToList();

            return Ok(reports);
        }

        // ✅ GENERATE REPORT
        [HttpPost("generate")]
        public IActionResult GenerateReport([FromBody] GenerateReportDto dto)
        {
            var report = new Reports
            {
                Name = "Generated Report",
                Branch = dto.Branch ?? "All Branches",
                Risk = dto.RiskLevel switch
                {
                    "Low Risk" => "Low",
                    "Medium Risk" => "Medium",
                    "High Risk" => "High",
                    "Critical Risk" => "Critical",
                    _ => "Mixed"
                },
                Period = "Jan 2026",
                GeneratedOn = DateTime.Now,
                Status = "Ready"
            };

            _context.Reports.Add(report);
            _context.SaveChanges();

            return Ok(report);
        }

        // ✅ EXPORT PDF
        [HttpGet("export/pdf")]
        public IActionResult ExportPDF()
        {
            var reports = _context.Reports.ToList();

            using var stream = new MemoryStream();

            var writer = new PdfWriter(stream);
            var pdf = new PdfDocument(writer);
            var document = new Document(pdf);

            document.Add(new Paragraph("Regulatory Reports").SetFontSize(18));

            foreach (var r in reports)
            {
                document.Add(new Paragraph($"Report: {r.Name}"));
                document.Add(new Paragraph($"Branch: {r.Branch}"));
                document.Add(new Paragraph($"Risk: {r.Risk}"));
                document.Add(new Paragraph($"Period: {r.Period}"));
                document.Add(new Paragraph($"Generated On: {r.GeneratedOn:dd MMM yyyy}"));
                document.Add(new Paragraph($"Status: {r.Status}"));
                document.Add(new Paragraph(" "));
            }

            document.Close();

            return File(stream.ToArray(), "application/pdf", "Reports.pdf");
        }

        // ✅ EXPORT EXCEL
        [HttpGet("export/excel")]
        public IActionResult ExportExcel()
        {
            // 🔴 FIX: Required by EPPlus
            ExcelPackage.License.SetNonCommercialPersonal("CogniFlow");

            var reports = _context.Reports.ToList();

            using var package = new ExcelPackage();

            var sheet = package.Workbook.Worksheets.Add("Reports");

            sheet.Cells[1, 1].Value = "Report Name";
            sheet.Cells[1, 2].Value = "Branch";
            sheet.Cells[1, 3].Value = "Risk";
            sheet.Cells[1, 4].Value = "Period";
            sheet.Cells[1, 5].Value = "Generated On";
            sheet.Cells[1, 6].Value = "Status";

            int row = 2;

            foreach (var r in reports)
            {
                sheet.Cells[row, 1].Value = r.Name;
                sheet.Cells[row, 2].Value = r.Branch;
                sheet.Cells[row, 3].Value = r.Risk;
                sheet.Cells[row, 4].Value = r.Period;
                sheet.Cells[row, 5].Value = r.GeneratedOn.ToString("dd MMM yyyy");
                sheet.Cells[row, 6].Value = r.Status;
                row++;
            }

            var bytes = package.GetAsByteArray();

            return File(
                bytes,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "Reports.xlsx"
            );
        }
    }


}
