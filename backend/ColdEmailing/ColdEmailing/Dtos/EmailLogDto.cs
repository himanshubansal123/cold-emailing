namespace ColdEmailing.Dtos
{
    public class EmailLogDto
    {
        public string Email { get; set; }
        public string Status { get; set; }
        public string? ErrorMessage { get; set; }
        public DateTime SentDate { get; set; }
    }
}
