using ColdEmailing.Data;
using ColdEmailing.Dtos;
using ColdEmailing.Models;
using Microsoft.EntityFrameworkCore;
using System.Net;
using System.Net.Mail;

namespace ColdEmailing.Services
{
    public class EmailService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public EmailService(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        public async Task SendPendingEmailsAsync(int templateId)
        {
            const int batchSize = 10;
            const int delayMs = 2000;
            
            var template = _context.Email_Templates
     .FirstOrDefault(x => x.Id == templateId && x.IsActive);

            if (template == null)
                throw new Exception("Selected email template not found");

            var attachment = _context.Email_attachments.FirstOrDefault();
            if (attachment == null)
                throw new Exception("Resume not uploaded");
            

            while (true)
            {
                // Fetch ONLY ONE BATCH
                var batch = _context.HR_Emails_Details
                    .Where(x => x.Status == "Pending")
                    .OrderBy(x => x.Id)
                    .Take(batchSize)
                    .ToList();

                if (!batch.Any())
                    break;

                foreach (var hr in batch)
                {
                    try
                    {
                        await SendEmailAsync(hr, attachment,template);

                        hr.Status = "Sent";

                        _context.Email_Logs.Add(new EmailLog
                        {
                            Email = hr.Email,
                            Status = "Sent"
                        });
                    }
                    catch (Exception ex)
                    {
                        hr.Status = "Failed";

                        _context.Email_Logs.Add(new EmailLog
                        {
                            Email = hr.Email,
                            Status = "Failed",
                            ErrorMessage = ex.Message
                        });
                    }
                }
                   
                await _context.SaveChangesAsync();

                // ⏳ Delay to avoid SMTP throttling
                await Task.Delay(delayMs);
            }
        }

        private async Task SendEmailAsync( HREmail hr,EmailAttachment attachment,EmailTemplate template)
        {
            var settings = _config.GetSection("EmailSettings");

            using var mail = new MailMessage
            {
                From = new MailAddress(settings["SenderEmail"]),
                Subject = ReplacePlaceholders(template.Subject, hr),
                Body = ReplacePlaceholders(template.Body, hr),
                IsBodyHtml = true // allow rich emails
            };

            mail.To.Add(hr.Email);
            mail.Attachments.Add(new Attachment(attachment.ResumePath));

            using var smtp = new SmtpClient(settings["SmtpServer"])
            {
                Port = int.Parse(settings["Port"]),
                Credentials = new NetworkCredential(
                    settings["SenderEmail"],
                    settings["AppPassword"]),
                EnableSsl = true
            };

            await smtp.SendMailAsync(mail);
        }



        public List<HREmailListDto> GetEmails()
        {
            return _context.HR_Emails_Details
                .OrderByDescending(x => x.CreatedDate)
                .Select(x => new HREmailListDto
                {
                    Id = x.Id,
                    Email = x.Email,
                    Name = x.Name,
                    Company = x.Company,
                    Status = x.Status,
                    CreatedDate = x.CreatedDate
                })
                .ToList();
        }

        public List<EmailLogDto> GetEmailLogs()
        {
            return _context.Email_Logs
                .OrderByDescending(x => x.SentDate)
                .Select(x => new EmailLogDto
                {
                    Email = x.Email,
                    Status = x.Status,
                    ErrorMessage = x.ErrorMessage,
                    SentDate = x.SentDate
                })
                .ToList();
        }
        public PreviewEmailResponseDto PreviewEmail(int templateId)
        {
            var template = _context.Email_Templates
                .FirstOrDefault(x => x.Id == templateId && x.IsActive);

            if (template == null)
                throw new Exception("Template not found");

            // Use first pending HR as sample
            var hr = _context.HR_Emails_Details
                .FirstOrDefault(x => x.Status == "Pending");

            if (hr == null)
                throw new Exception("No HR emails available for preview");

            var subject = ReplacePlaceholders(template.Subject, hr);
            var body = ReplacePlaceholders(template.Body, hr);

            return new PreviewEmailResponseDto
            {
                Subject = subject,
                Body = body,
                SampleEmail = hr.Email
            };
        }

        public async Task RetryFailedEmailsAsync(int templateId)
        {
            const int batchSize = 10;
            const int delayMs = 2000;

            var template = _context.Email_Templates
     .FirstOrDefault(x => x.Id == templateId && x.IsActive);

            if (template == null)
                throw new Exception("Selected email template not found");

            


            var attachment = _context.Email_attachments.FirstOrDefault();
            if (attachment == null)
                throw new Exception("Resume not uploaded");


            while (true)
            {
                // Fetch ONLY ONE BATCH
                var failedEmails = _context.HR_Emails_Details
                    .Where(x => x.Status == "Failed")
                    .OrderBy(x => x.Id)
                    .Take(batchSize)
                    .ToList();

                if (!failedEmails.Any())
                    return;

                foreach (var hr in failedEmails)
                {
                    try
                    {
                        await SendEmailAsync(hr, attachment, template);

                        hr.Status = "Sent";

                        _context.Email_Logs.Add(new EmailLog
                        {
                            Email = hr.Email,
                            Status = "Sent"
                        });
                    }
                    catch (Exception ex)
                    {
                        hr.Status = "Failed";

                        _context.Email_Logs.Add(new EmailLog
                        {
                            Email = hr.Email,
                            Status = "Failed",
                            ErrorMessage = ex.Message
                        });
                    }
                }

                await _context.SaveChangesAsync();

                // ⏳ Delay to avoid SMTP throttling
                await Task.Delay(delayMs);
            }
        }
        public async Task<(List<HREmail> Data, int TotalCount)> SearchEmailsAsync( string? search, string? status,int page,int pageSize)
        {
            var query = _context.HR_Emails_Details.AsQueryable();

            // Search
            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(x =>
                    x.Email.Contains(search) ||
                    x.Name.Contains(search) ||
                    x.Company.Contains(search));
            }

            // Status filter
            if (!string.IsNullOrWhiteSpace(status) && status != "All")
            {
                query = query.Where(x => x.Status == status);
            }

            var totalCount = await query.CountAsync();

            var data = await query
                .OrderByDescending(x => x.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return (data, totalCount);
        }



        private string ReplacePlaceholders(string text, HREmail hr)
        {
            return text
                .Replace("{Name}", hr.Name ?? "HR Team")
                .Replace("{Company}", hr.Company ?? "your organization");
        }

    }
}
