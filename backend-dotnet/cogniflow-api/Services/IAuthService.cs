using CogniFlow.Api.DTOs;
using CogniFlow.Api.Models;

namespace CogniFlow.Api.Services
{
    public interface IAuthService
    {
        Task<ApiResponse<object>> RegisterAsync(RegisterDto dto);

        Task<ApiResponse<object>> LoginAsync(LoginDto dto);

        Task<ApiResponse<object>> ForgotPasswordAsync(ForgotPasswordDto dto);

        Task<ApiResponse<object>> VerifyOtpAsync(VerifyOtpDto dto);

        Task<ApiResponse<object>> ResetPasswordAsync(ResetPasswordDto dto);

        // ================= ADMIN LOGIN =================
        Task<ApiResponse<object>> AdminLoginAsync(AdminLoginDto dto);

        // ================= ADMIN VERIFY OTP =================
        Task<ApiResponse<object>> AdminVerifyOtpAsync(VerifyOtpDto dto);
    }
}