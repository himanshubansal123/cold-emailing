using ColdEmailing.Data;
using ColdEmailing.Dtos;
using ColdEmailing.Models;
using Microsoft.EntityFrameworkCore;

namespace ColdEmailing.Services
{
    public class EmailTemplateService
    {

        private readonly AppDbContext _context;

        public EmailTemplateService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<EmailTemplate>> GetAllAsync()
        {
            return await _context.Email_Templates
                .Where(x=> x.IsActive==true)
                .OrderByDescending(x => x.CreatedDate)
                .ToListAsync();
        }

        public async Task AddAsync(EmailTemplate template)
        {
            _context.Email_Templates.Add(template);
            await _context.SaveChangesAsync();
        }

        public EmailTemplate? GetById(int id)
        {
            return _context.Email_Templates.Find(id);
        }


        public async Task UpdateAsync(int id, UpdateEmailTemplateDto dto)
        {
            var template = await _context.Email_Templates.FindAsync(id);
            if (template == null || !template.IsActive)
                throw new Exception("Template not found");

            template.TemplateName = dto.TemplateName;
            template.Subject = dto.Subject;
            template.Body = dto.Body;

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var template = await _context.Email_Templates.FindAsync(id);
            if (template == null)
                throw new Exception("Template not found");

            template.IsActive = false; // ✅ soft delete
            await _context.SaveChangesAsync();
        }

        public async Task<List<EmailTemplate>> GetActiveAsync()
        {
            return await _context.Email_Templates
                .Where(x => x.IsActive)
                .OrderByDescending(x => x.CreatedDate)
                .ToListAsync();
        }


    }
}

