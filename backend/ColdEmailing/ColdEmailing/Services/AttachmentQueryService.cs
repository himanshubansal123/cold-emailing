using ColdEmailing.Data;
using ColdEmailing.Models;

namespace ColdEmailing.Services
{
    public class AttachmentQueryService
    {
        private readonly AppDbContext _context;

        public AttachmentQueryService(AppDbContext context)
        {
            _context = context;
        }

        public EmailAttachment? GetResume()
        {
            return _context.Email_attachments
                .OrderByDescending(x => x.CreatedDate)
                .FirstOrDefault();
        }
    }
}
