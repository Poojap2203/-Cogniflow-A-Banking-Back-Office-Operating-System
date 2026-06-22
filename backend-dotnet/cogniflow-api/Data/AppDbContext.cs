using CogniFlow.Api.Models;
using CogniflowAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace CogniFlow.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        // Existing tables (DO NOT REMOVE)
        public DbSet<User> Users { get; set; }
        public DbSet<OtpVerification> OtpVerifications { get; set; }

        // New table for Asset workflow
        public DbSet<Asset> Assets { get; set; }
        public DbSet<SystemSettings> SystemSettings { get; set; }
        public DbSet<AuditLog> AuditLogs { get; set; }
        public DbSet<Reports> Reports { get; set; }
        public DbSet<UserManagement> UserManagements { get; set; }
        public DbSet<RolePermission> RolePermissions { get; set; }
        public DbSet<RiskAssessment> RiskAssessments { get; set; }
        public DbSet<RiskBreakdown> RiskBreakdowns { get; set; }
        public DbSet<RiskFlag> RiskFlags { get; set; }
        public DbSet<ComplianceReview> ComplianceReviews { get; set; }
        public DbSet<AIInsight> AIInsights { get; set; }

    }
}




        
