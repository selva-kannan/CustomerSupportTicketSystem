using CustomerSupportTicketSystem.Model;
using Microsoft.EntityFrameworkCore;

namespace CustomerSupportTicketSystem.ApplicationDBContext
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<TicketInfo> TicketInfo { get; set; }
        public DbSet<TicketStatus> TicketStatus { get; set; }
        public DbSet<Priority> Priority { get; set; }
    }
}
