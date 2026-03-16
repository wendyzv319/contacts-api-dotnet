import { useEffect, useState } from "react";
import "./App.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import api from "./services/api";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [message, setMessage] = useState("");
  const [resetTrigger, setResetTrigger] = useState(0);

  const loadContacts = async () => {
    try {
      const response = await api.get("/contacts");
      setContacts(response.data);
    } catch (error) {
      console.error("Erro ao carregar contatos:", error);
      setMessage("Erro ao carregar contatos.");
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleSave = async (formData) => {
    try {
      if (editingContact) {
        await api.put(`/contacts/${editingContact.id}`, formData);
        setMessage("Contato atualizado com sucesso.");
      } else {
        await api.post("/contacts", formData);
        setMessage("Contato criado com sucesso.");
      }

      setEditingContact(null);
      setResetTrigger((prev) => prev + 1);
      await loadContacts();
    } catch (error) {
      console.error("Erro ao salvar contato:", error);
      setMessage("Erro ao salvar contato.");
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setMessage("");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Deseja realmente remover este contato?");

    if (!confirmed) return;

    try {
      await api.delete(`/contacts/${id}`);
      setMessage("Contato removido com sucesso.");

      if (editingContact && editingContact.id === id) {
        setEditingContact(null);
        setResetTrigger((prev) => prev + 1);
      }

      await loadContacts();
    } catch (error) {
      console.error("Erro ao remover contato:", error);
      setMessage("Erro ao remover contato.");
    }
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
    setResetTrigger((prev) => prev + 1);
    setMessage("");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gerenciamento de Contatos</h1>
        <p>Aplicação para listar, criar, editar e remover contatos.</p>
      </header>

      {message && <div className="message">{message}</div>}

      <div className="content-grid">
        <ContactForm
          onSave={handleSave}
          editingContact={editingContact}
          onCancel={handleCancelEdit}
          resetTrigger={resetTrigger}
        />

        <ContactList
          contacts={contacts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;