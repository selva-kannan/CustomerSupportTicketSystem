using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CustomerSupportTicketSystem.ApplicationDBContext;
using CustomerSupportTicketSystem.Model;
using CustomerSupportTicketSystem.Service;

namespace CustomerSupportTicketSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketInfoController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;

        public TicketInfoController(AppDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // GET: api/TicketInfo
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TicketInfo>>> GetTicketInfo()
        {
            try
            {
                var list = await (from ticket in _context.TicketInfo
                                  join user in _context.Users
                                    on ticket.CreatedUserId equals user.UserId
                                  join createdUser in _context.Users
                                    on ticket.CreatedUserId equals createdUser.UserId
                                  join updatedUser in _context.Users
                                      on ticket.UpdatedUserId equals updatedUser.UserId into updatedUserJoin
                                  from updatedUser in updatedUserJoin.DefaultIfEmpty()
                                  select new
                                  {
                                      ticket.TicketId,
                                      user.UserName,
                                      user.UserEmail,
                                      ticket.TicketDesc,
                                      ticket.PriorityId,
                                      ticket.TicketStatusId,
                                      ticket.CreatedOn,
                                      ticket.UpdatedOn,
                                      CreatedUserName = createdUser.UserName,
                                      UpdatedUserName = updatedUser != null ? updatedUser.UserName : null,
                                      ticket.CreatedUserId,
                                      ticket.UpdatedUserId,
                                  }).ToListAsync();
                if (list == null || list.Count == 0)
                {
                    return NotFound($"No tickets found");
                }
                return Ok(list);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        [HttpGet("user/{userId}")]
        public async Task<ActionResult<List<TicketInfo>>> GetTicketListByUserId(int userId)
        {
            try
            {
                var list = await (from ticket in _context.TicketInfo
                                  join user in _context.Users
                                       on ticket.CreatedUserId equals user.UserId
                                  join createdUser in _context.Users
                                       on ticket.CreatedUserId equals createdUser.UserId
                                  join updatedUser in _context.Users
                                       on ticket.UpdatedUserId equals updatedUser.UserId into updatedUserJoin
                                  from updatedUser in updatedUserJoin.DefaultIfEmpty()
                                  where ticket.CreatedUserId == userId
                                  select new
                                  {
                                      ticket.TicketId,
                                      user.UserName,
                                      user.UserEmail,
                                      ticket.TicketDesc,
                                      ticket.PriorityId,
                                      ticket.TicketStatusId,
                                      ticket.CreatedOn,
                                      ticket.UpdatedOn,
                                      CreatedUserName = createdUser.UserName,
                                      UpdatedUserName = updatedUser != null ? updatedUser.UserName : null,
                                      ticket.CreatedUserId,
                                      ticket.UpdatedUserId,
                                  }).ToListAsync();

                if (list == null || list.Count == 0)
                {
                    return NotFound($"No tickets found for userId {userId}");
                }
                return Ok(list);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        // GET: api/TicketInfo/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TicketInfo>> GetTicketInfo(int id)
        {
            try
            {
                var ticketInfo = await _context.TicketInfo.FindAsync(id);

                if (ticketInfo == null)
                {
                    return NotFound();
                }

                return ticketInfo;

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        // PATCH: api/TicketInfo/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPatch("{id}")]
        public async Task<IActionResult> PatchTicketInfo(int id, TicketInfo ticketInfo)
        {
            _context.Entry(ticketInfo).State = EntityState.Modified;

            try
            {
                await _context.TicketInfo
                .Where(model => model.TicketId == id)
                .ExecuteUpdateAsync(setters => setters
                    .SetProperty(m => m.TicketDesc, ticketInfo.TicketDesc)
                    .SetProperty(m => m.TicketStatusId, ticketInfo.TicketStatusId)
                    .SetProperty(m => m.PriorityId, ticketInfo.PriorityId)
                    .SetProperty(m => m.UpdatedUserId, ticketInfo.UpdatedUserId)
                    .SetProperty(m => m.UpdatedOn, ticketInfo.UpdatedOn)
                    );

                var email = _context.Users.FirstOrDefault(x => x.UserId == ticketInfo.CreatedUserId)?.UserEmail;
                await _emailService.SendEmailAsync(email,
            $"Customer Support Ticketing System - Ticket ID - {ticketInfo.TicketId}",
            $"<p>Hi User,</p><p>Your ticket has been updated successfully. Ticket ID - {ticketInfo.TicketId}</p><p>Thank You!</p>");
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TicketInfoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }
            return Ok();
        }

        // POST: api/TicketInfo
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<TicketInfo>> PostTicketInfo(TicketInfo ticketInfo)
        {
            try
            {
                _context.TicketInfo.Add(ticketInfo);
                await _context.SaveChangesAsync();

                var email = _context.Users.FirstOrDefault(x => x.UserId == ticketInfo.CreatedUserId)?.UserEmail;
                await _emailService.SendEmailAsync(email,
                $"Customer Support Ticketing System - Ticket ID - {ticketInfo.TicketId}",
                $"<p>Hi User,</p><p>Your ticket has been created successfully. Ticket ID - {ticketInfo.TicketId}</p><p>Thank You!</p>");

                return CreatedAtAction("GetTicketInfo", new { id = ticketInfo.TicketId }, ticketInfo);

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        // DELETE: api/TicketInfo/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicketInfo(int id)
        {
            try
            {
                var ticketInfo = await _context.TicketInfo.FindAsync(id);
                if (ticketInfo == null)
                {
                    return NotFound();
                }

                _context.TicketInfo.Remove(ticketInfo);
                await _context.SaveChangesAsync();

                return NoContent();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private bool TicketInfoExists(int id)
        {
            return _context.TicketInfo.Any(e => e.TicketId == id);
        }
    }
}
