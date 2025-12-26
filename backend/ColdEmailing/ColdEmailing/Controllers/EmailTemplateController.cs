using ColdEmailing.Dtos;
using ColdEmailing.Models;
using ColdEmailing.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ColdEmailing.Controllers
{
    [Authorize]
    [Route("api/templates")]
    public class EmailTemplateController : Controller
    {
        private readonly EmailTemplateService _service;

        public EmailTemplateController(EmailTemplateService service)
        {
            _service = service;
        }


        
        [HttpGet("Get")]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

       
        [HttpPost("Add")]
     
        public async Task<IActionResult> Create(CreateEmailTemplateDto dto)
        {
            var template = new EmailTemplate
            {
                TemplateName = dto.TemplateName,
                Subject = dto.Subject,
                Body = dto.Body,
                IsActive = true,                 // enforced here
                CreatedDate = DateTime.Now       // enforced here
            };

            await _service.AddAsync(template);
            return Ok("Template created successfully");
        }


     
        [HttpPut("update/{id}")]
        public async Task<IActionResult> Update(int id, UpdateEmailTemplateDto dto)
        {
            await _service.UpdateAsync(id, dto);
            return Ok("Template updated successfully");
        }

        
        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);
            return Ok("Template deleted successfully");
        }


    }
}
