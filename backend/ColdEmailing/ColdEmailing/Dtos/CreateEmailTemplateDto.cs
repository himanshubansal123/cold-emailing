namespace ColdEmailing.Dtos
{
    public class CreateEmailTemplateDto
    {
        public string TemplateName { get; set; }
        public string Subject { get; set; }
        public string Body { get; set; }
    }
}
