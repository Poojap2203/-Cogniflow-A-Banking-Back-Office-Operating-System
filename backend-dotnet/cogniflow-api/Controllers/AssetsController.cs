using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using CogniFlow.Api.DTOs;
using QRCoder;

namespace CogniFlow.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AssetsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AssetsController(AppDbContext context)
        {
            _context = context;
        }

        // REGISTER ASSET
        [HttpPost("register")]
        public async Task<IActionResult> RegisterAsset(RegisterAssetDto dto)
        {
            var assetId = "AST-" + new Random().Next(1000, 9999);

            var asset = new Asset
            {
                AssetId = assetId,
                AssetType = dto.AssetType,
                Owner = dto.Owner,
                Status = "Identified",
                CurrentStage = "Identification",
                AiStatus = "Pending",
                CreatedDate = DateTime.Now,
                LastUpdated = DateTime.Now
            };

            _context.Assets.Add(asset);

            await _context.SaveChangesAsync();

            return Ok(asset);
        }

        // GET ASSET DETAILS
        [HttpGet("{assetId}")]
        public async Task<IActionResult> GetAsset(string assetId)
        {
            var asset = await _context.Assets
                .FirstOrDefaultAsync(a => a.AssetId == assetId);

            if (asset == null)
                return NotFound();

            return Ok(asset);
        }

        // LINK ASSET
        [HttpPost("link")]
        public async Task<IActionResult> LinkAsset(LinkAssetDto dto)
        {
            var asset = await _context.Assets
                .FirstOrDefaultAsync(a => a.AssetId == dto.AssetId);

            if (asset == null)
                return NotFound();

            asset.LoanId = dto.LoanId;
            asset.CustomerId = dto.CustomerId;
            asset.Status = "Linked";
            asset.CurrentStage = "Verification";
            asset.LastUpdated = DateTime.Now;

            await _context.SaveChangesAsync();

            return Ok(asset);
        }

        // ASSET TRACKING LIST
        [HttpGet("tracking")]
        public async Task<IActionResult> GetAssets()
        {
            var assets = await _context.Assets.ToListAsync();

            return Ok(assets);
        }

        // DISPLAY QR CODE (for showing on screen)
        [HttpGet("qr/{assetId}")]
        public IActionResult GetQrCode(string assetId)
        {
            var qrGenerator = new QRCodeGenerator();
            var qrData = qrGenerator.CreateQrCode(assetId, QRCodeGenerator.ECCLevel.Q);
            var qrCode = new PngByteQRCode(qrData);

            var bytes = qrCode.GetGraphic(20);

            return File(bytes, "image/png");
        }

        // DOWNLOAD QR CODE
        [HttpGet("download/{assetId}")]
        public IActionResult DownloadQr(string assetId)
        {
            var qrGenerator = new QRCodeGenerator();
            var qrData = qrGenerator.CreateQrCode(assetId, QRCodeGenerator.ECCLevel.Q);
            var qrCode = new PngByteQRCode(qrData);

            var bytes = qrCode.GetGraphic(20);

            return File(bytes, "image/png", $"{assetId}.png");
        }

        // PRINT ASSET LABEL
        [HttpGet("print/{assetId}")]
        public IActionResult PrintAsset(string assetId)
        {
            var html = $@"
            <html>
            <body style='text-align:center;font-family:Arial'>
                <h2>Asset ID: {assetId}</h2>
                <p>Scan QR to verify asset</p>
                <img src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&data={assetId}' />
                <script>window.print()</script>
            </body>
            </html>";

            return Content(html, "text/html");
        }
    }
}