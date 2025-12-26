using ColdEmailing.Dtos;
using ColdEmailing.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ColdEmailing.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/email")]
    public class EmailController : Controller
    {
        private readonly EmailService _emailService;

        public EmailController(EmailService emailService)
        {
            _emailService = emailService;
        }

        [Authorize]
        [HttpPost("send")]
        public async Task<IActionResult> SendEmails(SendEmailRequestDto request)
        {
            await _emailService.SendPendingEmailsAsync(request.TemplateId);
            return Ok("Email sending process completed");
        }


        [HttpGet("list")]
        public IActionResult GetEmails()
        {
            var result = _emailService.GetEmails();
            return Ok(result);
        }

     
        [HttpGet("logs")]
        public IActionResult GetEmailLogs()
        {
            var result = _emailService.GetEmailLogs();
            return Ok(result);
        }
        
        [HttpPost("preview")]
        public IActionResult PreviewEmail(PreviewRequestEmailDto request)
        {
            var preview = _emailService.PreviewEmail(request.TemplateId);
            return Ok(preview);
        }


        [Authorize]
        [HttpPost("retry")]
        public async Task<IActionResult> RetryFailedEmails(SendEmailRequestDto request)
        {
            await _emailService.RetryFailedEmailsAsync(request.TemplateId);
            return Ok("Retry process completed");
        }

       
        [HttpGet("search")]
        public async Task<IActionResult> SearchEmails([FromQuery] string? search,[FromQuery] string? status,[FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
        {
            var result = await _emailService.SearchEmailsAsync(
                search, status, page, pageSize);

            return Ok(new
            {
                data = result.Data,
                totalCount = result.TotalCount
            });
        }



    }
}
