import { useEffect, useState } from "react";

function ContactForm({ onSave, editingContact, onCancel, resetTrigger }) {
  const initialState = {
    name: "",
    email: "",
    phone: "",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingContact) {
      setFormData({
        name: editingContact.name || "",
        email: editingContact.email || "",
        phone: editingContact.phone || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [editingContact]);

  useEffect(() => {
    if (!editingContact) {
      setFormData(initialState);
    }
  }, [resetTrigger]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const onlyNumbers = value.replace(/\D/g, "");
      setFormData((previous) => ({
        ...previous,
        [name]: onlyNumbers,
      }));
      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="card">
      <h2>{editingContact ? "Editar Contato" : "Novo Contato"}</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Digite o nome"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Digite o e-mail"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Telefone</label>
          <input
            id="phone"
            name="phone"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Digite apenas números"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit">
            {editingContact ? "Atualizar" : "Salvar"}
          </button>

          {editingContact && (
            <button type="button" className="secondary" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ContactForm;