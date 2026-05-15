using CustomerSupportTicketSystem.ApplicationDBContext;
using CustomerSupportTicketSystem.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CustomerSupportTicketSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketStatusController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TicketStatusController(AppDbContext context)
        {
            _context = context;
        }
        // GET: api/TicketStatus
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TicketStatus>>> GetTicketStatus()
        {
            return await _context.TicketStatus.ToListAsync();
        }

        // GET: api/TicketStatus/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TicketStatus>> GetTicketStatus(int id)
        {
            var ticketStatus = await _context.TicketStatus.FindAsync(id);

            if (ticketStatus == null)
            {
                return NotFound();
            }

            return ticketStatus;
        }
    }
}
