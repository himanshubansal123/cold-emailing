using System.ComponentModel.DataAnnotations;

namespace ColdEmailing.Models
{
    public class HREmail
    {
        public int Id { get; set; }
        [Required]
        public string Email { get; set; }
        public string? Name { get; set; }
        public string? Company { get; set; }
        public string? Designation { get; set; }
        public string? PersonalLinkedinProfile { get; set; }
        public string? CompanyLinkedinProfile { get; set; }
        public string? Website { get; set; }
        public string Status { get; set; } = "Pending";
        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}
