namespace ColdEmailing.Services
{
    public class FileValidationService
    {
        private readonly string[] allowedExtensions = { ".pdf", ".doc", ".docx" };

        public bool IsValid(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return false;

            var ext = Path.GetExtension(file.FileName).ToLower();
            return allowedExtensions.Contains(ext);
        }
    }
}
