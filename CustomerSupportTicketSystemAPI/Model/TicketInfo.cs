using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CustomerSupportTicketSystem.Model
{
    public class TicketInfo
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [ReadOnly(true)]
        public int TicketId { get; set; }

        public string TicketDesc { get; set; } = string.Empty;
        public int TicketStatusId { get; set; }
        public int PriorityId { get; set; }
        public int CreatedUserId { get; set; }
        public DateTime CreatedOn { get; set; }
        public int UpdatedUserId { get; set; }
        public DateTime UpdatedOn { get; set; }
    }
}
