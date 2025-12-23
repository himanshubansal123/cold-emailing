using ColdEmailing.Dtos;
using OfficeOpenXml;
using System.Text.RegularExpressions;

namespace ColdEmailing.Services
{
    public class ExcelService
    {
        public List<HREmailUploadDto> ReadHREmails(IFormFile file)
        {
            var result = new List<HREmailUploadDto>();

            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

            using var stream = new MemoryStream();
            file.CopyTo(stream);

            using var package = new ExcelPackage(stream);
            var worksheet = package.Workbook.Worksheets[0];

            int rowCount = worksheet.Dimension.Rows;

            for (int row = 2; row <= rowCount; row++)
            {
                var email = worksheet.Cells[row, 2].Text.Trim();

                if (!IsValidEmail(email))
                    continue;

                result.Add(new HREmailUploadDto
                {
                    Email = email,
                    Name = worksheet.Cells[row, 1].Text.Trim(),
                    Company = worksheet.Cells[row, 5].Text.Trim(),
                    PersonalLinkedinProfile = worksheet.Cells[row,3].Text.Trim(),
                    Designation = worksheet.Cells[row,4].Text.Trim(),
                    CompanyLinkedinProfile= worksheet.Cells[row,6].Text.Trim(),
                    Website = worksheet.Cells[row,7].Text.Trim()

                });
            }

            return result;
        }

        private bool IsValidEmail(string email)
        {
            if (string.IsNullOrWhiteSpace(email)) return false;

            return Regex.IsMatch(email,
                @"^[^@\s]+@[^@\s]+\.[^@\s]+$",
                RegexOptions.IgnoreCase);
        }
    }
}
