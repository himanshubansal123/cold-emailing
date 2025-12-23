namespace ColdEmailing.Models
{
    public class EmailLog
    {
        public int Id { get; set; }
        public string Email { get; set; }
        public string Status { get; set; }
        public string? ErrorMessage { get; set; }
        public DateTime SentDate { get; set; } = DateTime.Now;
    }
}
