using CogniFlow.Api.Data;
using CogniFlow.Api.DTOs;
using CogniFlow.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace CogniFlow.Api.Services
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthService(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        // ================= REGISTER =================
        public async Task<ApiResponse<object>> RegisterAsync(RegisterDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            if (await _context.Users.AnyAsync(x => x.EmployeeId == employeeId))
                return ApiResponse<object>.Failure("Employee already exists");

            var user = new User
            {
                EmployeeId = employeeId,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password.Trim())
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("User registered successfully");
        }

        // ================= LOGIN =================
        public async Task<ApiResponse<object>> LoginAsync(LoginDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password.Trim(), user.PasswordHash))
                return ApiResponse<object>.Failure("Invalid credentials");

            if (!user.IsActive)
                return ApiResponse<object>.Failure("User is inactive");

            var token = GenerateJwtToken(user);

            return ApiResponse<object>.SuccessResponse("Login successful", new
            {
                token,
                employeeId = user.EmployeeId,
                role = user.Role
            });
        }

        // ================= FORGOT PASSWORD =================
        public async Task<ApiResponse<object>> ForgotPasswordAsync(ForgotPasswordDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null)
                return ApiResponse<object>.Failure("User not found");

            var otp = Random.Shared.Next(100000, 999999).ToString();
            Console.WriteLine($"Admin OTP for {employeeId}: {otp}");

            var otpEntity = new OtpVerification
            {
                UserId = user.UserId,
                OtpCode = otp,
                ExpiryTime = DateTime.UtcNow.AddMinutes(5),
                IsUsed = false
            };

            _context.OtpVerifications.Add(otpEntity);
            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("OTP generated (testing only)", new { otp });
        }

        // ================= VERIFY OTP =================
        public async Task<ApiResponse<object>> VerifyOtpAsync(VerifyOtpDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null)
                return ApiResponse<object>.Failure("User not found");

            var otp = await _context.OtpVerifications
                .Where(o => o.UserId == user.UserId &&
                            o.OtpCode == dto.Otp &&
                            !o.IsUsed &&
                            o.ExpiryTime > DateTime.UtcNow)
                .OrderByDescending(o => o.ExpiryTime)
                .FirstOrDefaultAsync();

            if (otp == null)
                return ApiResponse<object>.Failure("Invalid or expired OTP");

            otp.IsUsed = true;
            user.IsOtpVerified = true;

            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("OTP verified successfully");
        }

        // ================= RESET PASSWORD =================
        public async Task<ApiResponse<object>> ResetPasswordAsync(ResetPasswordDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null)
                return ApiResponse<object>.Failure("User not found");

            if (!user.IsOtpVerified)
                return ApiResponse<object>.Failure("OTP verification required");

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword.Trim());
            user.IsOtpVerified = false;
            user.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("Password reset successful");
        }

        // ================= ADMIN LOGIN =================
        public async Task<ApiResponse<object>> AdminLoginAsync(AdminLoginDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password.Trim(), user.PasswordHash))
                return ApiResponse<object>.Failure("Invalid admin credentials");

            if (user.Role != "Admin")
                return ApiResponse<object>.Failure("Access denied. Admin only.");

            if (!user.IsActive)
                return ApiResponse<object>.Failure("User inactive");

            var otp = Random.Shared.Next(100000, 999999).ToString();

            var otpEntity = new OtpVerification
            {
                UserId = user.UserId,
                OtpCode = otp,
                ExpiryTime = DateTime.UtcNow.AddMinutes(5),
                IsUsed = false
            };

            _context.OtpVerifications.Add(otpEntity);
            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("Admin OTP generated", new
            {
                employeeId = user.EmployeeId,
                otp
            });
        }

        // ================= ADMIN VERIFY OTP =================
        public async Task<ApiResponse<object>> AdminVerifyOtpAsync(VerifyOtpDto dto)
        {
            var employeeId = dto.EmployeeId.Trim();

            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.EmployeeId == employeeId);

            if (user == null)
                return ApiResponse<object>.Failure("User not found");

            if (user.Role != "Admin")
                return ApiResponse<object>.Failure("Access denied");

            var otp = await _context.OtpVerifications
                .Where(o => o.UserId == user.UserId &&
                            o.OtpCode == dto.Otp &&
                            !o.IsUsed &&
                            o.ExpiryTime > DateTime.UtcNow)
                .OrderByDescending(o => o.ExpiryTime)
                .FirstOrDefaultAsync();

            if (otp == null)
                return ApiResponse<object>.Failure("Invalid or expired OTP");

            otp.IsUsed = true;

            var token = GenerateJwtToken(user);

            await _context.SaveChangesAsync();

            return ApiResponse<object>.SuccessResponse("Admin login successful", new
            {
                token,
                employeeId = user.EmployeeId,
                role = user.Role
            });
        }

        // ================= JWT GENERATION =================
        private string GenerateJwtToken(User user)
        {
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]));

            var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.EmployeeId),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: null,
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}