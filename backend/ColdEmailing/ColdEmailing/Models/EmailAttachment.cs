namespace ColdEmailing.Models
{
    public class EmailAttachment
    {
        public int Id { get; set; }
        public string ResumePath { get; set; }
      
        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}
