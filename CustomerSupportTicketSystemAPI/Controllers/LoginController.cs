using CustomerSupportTicketSystem.ApplicationDBContext;
using CustomerSupportTicketSystem.Model;
using Microsoft.AspNetCore.Mvc;

namespace CustomerSupportTicketSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly AppDbContext _context;
        public LoginController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            var user = _context.Users.SingleOrDefault(u => u.UserName == request.UserName && u.Password == request.Password);

            if (user == null)
                return Unauthorized(new { message = "Invalid credentials" });

            return Ok(user);
        }
    }
}
