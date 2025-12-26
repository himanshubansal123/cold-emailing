using ColdEmailing.Models;
using Microsoft.EntityFrameworkCore;

namespace ColdEmailing.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<HREmail> HR_Emails_Details { get; set; }
        public DbSet<EmailAttachment> Email_attachments { get; set; }
        public DbSet<EmailLog> Email_Logs { get; set; }
        public DbSet<EmailTemplate> Email_Templates { get; set; }
        public DbSet<Users> Users { get; set; }

    }
}
