using ColdEmailing.Data;
using ColdEmailing.Dtos;
using ColdEmailing.Models;
using ColdEmailing.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ColdEmailing.Controllers
{
    [ApiController]
    [Route("api/upload")]
    public class UploadController : Controller
    {
        private readonly AppDbContext _context;
        private readonly ExcelService _excelService;

        public UploadController(AppDbContext context, ExcelService excelService)
        {
            _context = context;
            _excelService = excelService;
        }

        [Authorize]
        [HttpPost("excel")]
        public async Task<IActionResult> UploadExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("Excel file is required");

            var emails = _excelService.ReadHREmails(file);

            if (!emails.Any())
                return BadRequest("No valid emails found in Excel");

            var existingEmails = _context.HR_Emails_Details
                .Select(x => x.Email)
                .ToHashSet();

            var newEmails = emails
                .Where(x => !existingEmails.Contains(x.Email))
                .Select(x => new HREmail
                {
                    Email = x.Email,
                    Name = x.Name,
                    Company = x.Company,
                    Designation = x.Designation,
                    PersonalLinkedinProfile = x.PersonalLinkedinProfile,
                    CompanyLinkedinProfile = x.CompanyLinkedinProfile,
                    Website = x.Website
                })
                .ToList();

            if (!newEmails.Any())
                return Ok("All emails already exist");

            _context.HR_Emails_Details.AddRange(newEmails);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                TotalUploaded = emails.Count,
                Inserted = newEmails.Count,
                Skipped = emails.Count - newEmails.Count
            });
        }

        [Authorize]
        [HttpPost("attachments")]
        public async Task<IActionResult> UploadAttachments(
            [FromForm] AttachmentUploadDto dto,
            [FromServices] FileValidationService validator)
                {
            if (!validator.IsValid(dto.Resume) )
                return BadRequest("Invalid file type. Only PDF/DOC/DOCX allowed.");

            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
            Directory.CreateDirectory(uploadPath);

            var resumePath = Path.Combine(uploadPath, "resume" + Path.GetExtension(dto.Resume.FileName));
            //var coverPath = Path.Combine(uploadPath, "coverletter" + Path.GetExtension(dto.CoverLetter.FileName));

            using (var stream = new FileStream(resumePath, FileMode.Create))
                await dto.Resume.CopyToAsync(stream);

          

            // Remove old attachment record (keep single active)
            var old = _context.Email_attachments.FirstOrDefault();
            if (old != null)
                _context.Email_attachments.Remove(old);

            _context.Email_attachments.Add(new EmailAttachment
            {
                ResumePath = resumePath,
                //CoverLetterPath = coverPath
            });

            await _context.SaveChangesAsync();

            return Ok("Resume and Cover Letter uploaded successfully");
        }


        [Authorize]
        [HttpGet("resume/download")]
        public IActionResult DownloadResume([FromServices] AttachmentQueryService service)
        {
            var resume = service.GetResume();
            if (resume == null || !System.IO.File.Exists(resume.ResumePath))
                return NotFound();

            var bytes = System.IO.File.ReadAllBytes(resume.ResumePath);
            var fileName = Path.GetFileName(resume.ResumePath);

            return File(
        bytes,
        "application/pdf",        // IMPORTANT
        fileName                  // IMPORTANT
    );
        }


    }
}
