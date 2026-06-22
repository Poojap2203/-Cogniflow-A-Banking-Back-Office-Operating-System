using CogniFlow.Api.Data;
using CogniFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CogniFlow.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SettingsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SettingsController(AppDbContext context)
        {
            _context = context;
        }

        // GET SETTINGS
        [HttpGet]
        public async Task<IActionResult> GetSettings()
        {
            var settings = await _context.SystemSettings.FirstOrDefaultAsync();

            if (settings == null)
            {
                settings = new SystemSettings
                {
                    AMLMonitoring = true,
                    KYCVerification = true,
                    GeoRiskCheck = false,
                    TwoFactorAuth = false,
                    SessionTimeout = 30,
                    LoginAttemptLimit = 5,
                    Theme = "Light",
                    TimeZone = "IST",
                    DateFormat = "DD/MM/YYYY",
                    Currency = "INR"
                };

                _context.SystemSettings.Add(settings);
                await _context.SaveChangesAsync();
            }

            return Ok(settings);
        }

        // UPDATE SETTINGS
        [HttpPost]
        public async Task<IActionResult> UpdateSettings(SystemSettings model)
        {
            var settings = await _context.SystemSettings.FirstOrDefaultAsync();

            if (settings == null)
            {
                _context.SystemSettings.Add(model);
            }
            else
            {
                settings.AMLMonitoring = model.AMLMonitoring;
                settings.KYCVerification = model.KYCVerification;
                settings.GeoRiskCheck = model.GeoRiskCheck;
                settings.TwoFactorAuth = model.TwoFactorAuth;
                settings.SessionTimeout = model.SessionTimeout;
                settings.LoginAttemptLimit = model.LoginAttemptLimit;
                settings.Theme = model.Theme;
                settings.TimeZone = model.TimeZone;
                settings.DateFormat = model.DateFormat;
                settings.Currency = model.Currency;
            }

            await _context.SaveChangesAsync();

            return Ok("Settings updated");
        }
    }
}