using EmployeePortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;


namespace EmployeePortal.Data
{
    public class AppDbContext : IdentityDbContext<User>
    {
        private IServiceProvider services;

        public AppDbContext(DbContextOptions<AppDbContext> options, IServiceProvider services) : base(options)
        {
            this.Service = services;
        }

        public DbSet<Employee> Employees { get; set; }

        public IServiceProvider Service { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            
            builder.ApplyConfiguration<IdentityRole>(new RoleConfiguration(Service));
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.ConfigureWarnings(warnings => warnings.Ignore(RelationalEventId.PendingModelChangesWarning));
        }
    }
}
