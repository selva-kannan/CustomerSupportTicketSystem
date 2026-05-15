namespace CustomerSupportTicketSystem.Model
{
    public class User
    {
        public int UserId { get; set; }
        public int UserRoleId { get; set; }
        public string UserEmail { get; set; }
        public string UserName { get; set; }
        public string Password { get; set; }
    }
}
