using System.ComponentModel.DataAnnotations;

namespace Contacts.Api.DTOs
{
    public class ContactDto
    {
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [MaxLength(150)]
        [RegularExpression(
            @"^[^@\s]+@[^@\s]+\.[^@\s]+$",
            ErrorMessage = "E-mail inválido."
        )]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(30)]
        [RegularExpression(@"^[0-9]+$", ErrorMessage = "O telefone deve conter apenas números.")]
        public string Phone { get; set; } = string.Empty;
    }
}