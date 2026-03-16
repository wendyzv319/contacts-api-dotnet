using Contacts.Api.DTOs;
using Contacts.Api.Models;
using Contacts.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Contacts.Api.Controllers
{
    /// <summary>
    /// API para gerenciamento de contatos.
    /// </summary>
    [ApiController]
    [Route("contacts")]
    [Produces("application/json")]
    public class ContactsController : ControllerBase
    {
        private readonly ContactService _contactService;

        public ContactsController(ContactService contactService)
        {
            _contactService = contactService;
        }

        /// <summary>
        /// Listar todos os contatos.
        /// </summary>
        /// <returns>Retorna a lista de contatos cadastrados.</returns>
        /// <response code="200">Lista de contatos retornada com sucesso.</response>
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<Contact>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll()
        {
            var contacts = await _contactService.GetAllAsync();
            return Ok(contacts);
        }

        /// <summary>
        /// Buscar contato por ID.
        /// </summary>
        /// <param name="id">Identificador único do contato.</param>
        /// <returns>Retorna o contato correspondente ao ID informado.</returns>
        /// <response code="200">Contato encontrado com sucesso.</response>
        /// <response code="404">Contato não encontrado.</response>
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(Contact), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetById(int id)
        {
            var contact = await _contactService.GetByIdAsync(id);

            if (contact == null)
                return NotFound(new { message = "Contato não encontrado." });

            return Ok(contact);
        }

        /// <summary>
        /// Adicionar novo contato.
        /// </summary>
        /// <param name="dto">Dados do contato a ser cadastrado, contendo nome, e-mail e telefone.</param>
        /// <returns>Retorna o contato criado.</returns>
        /// <response code="201">Contato criado com sucesso.</response>
        /// <response code="400">Os dados informados são inválidos.</response>
        [HttpPost]
        [ProducesResponseType(typeof(Contact), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> Create([FromBody] ContactDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var createdContact = await _contactService.CreateAsync(dto);

            return CreatedAtAction(
                nameof(GetById),
                new { id = createdContact.Id },
                createdContact);
        }

        /// <summary>
        /// Editar contato.
        /// </summary>
        /// <param name="id">Identificador único do contato que será atualizado.</param>
        /// <param name="dto">Novos dados do contato, como nome, e-mail e telefone.</param>
        /// <returns>Retorna o contato atualizado.</returns>
        /// <response code="200">Contato atualizado com sucesso.</response>
        /// <response code="400">Os dados informados são inválidos.</response>
        /// <response code="404">Contato não encontrado.</response>
        [HttpPut("{id}")]
        [ProducesResponseType(typeof(Contact), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] ContactDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var updatedContact = await _contactService.UpdateAsync(id, dto);

            if (updatedContact == null)
                return NotFound(new { message = "Contato não encontrado." });

            return Ok(updatedContact);
        }

        /// <summary>
        /// Remover contato.
        /// </summary>
        /// <param name="id">Identificador único do contato que será removido.</param>
        /// <returns>Não retorna nada em caso de sucesso.</returns>
        /// <response code="204">Contato removido com sucesso.</response>
        /// <response code="404">Contato não encontrado.</response>
        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _contactService.DeleteAsync(id);

            if (!deleted)
                return NotFound(new { message = "Contato não encontrado." });

            return NoContent();
        }
    }
}