using EmployeePortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace EmployeePortal.Data
{
    public class RoleConfiguration : IEntityTypeConfiguration<IdentityRole>
    {
        public RoleConfiguration(IServiceProvider services) => this.Services = services;
        public IServiceProvider Services { get; set; }
        public void Configure(EntityTypeBuilder<IdentityRole> builder)
        {
            var roleManager = Services.GetRequiredService<RoleManager<IdentityRole>>();
            var roles = Enum.GetNames<EnumRoles>().Select(x => new IdentityRole(x.ToUpper()) { NormalizedName = roleManager.NormalizeKey(x.ToUpper()) });
            builder.HasData(roles);
        }
    }
}
