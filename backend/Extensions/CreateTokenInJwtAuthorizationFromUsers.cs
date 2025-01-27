using EmployeePortal.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace EmployeePortal.Extensions
{
    public class CreateTokenInJwtAuthorizationFromUsers
    {
        public static readonly IHttpContextAccessor HttpContextAccessor;
        public static string CreateToken(User user, List<Claim> claims)
        {
            claims.Add(new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()));
            claims.Add(new Claim(ClaimTypes.DateOfBirth, user.DateOfBirth.ToString()));

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("MYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEYMYSECRETKEY"));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.Now.AddHours(7),
                signingCredentials: creds,
                issuer: "http://localhost:5069/"
            );
            var jwt = new JwtSecurityTokenHandler().WriteToken(token);
            return jwt;
        }
    }
}
