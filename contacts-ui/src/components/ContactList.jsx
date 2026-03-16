function ContactList({ contacts, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Lista de Contatos</h2>

      {contacts.length === 0 ? (
        <p>Nenhum contato cadastrado.</p>
      ) : (
        <table className="contacts-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id}>
                <td>{contact.id}</td>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
                <td className="actions">
                  <button onClick={() => onEdit(contact)}>Editar</button>
                  <button
                    className="danger"
                    onClick={() => onDelete(contact.id)}
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ContactList;