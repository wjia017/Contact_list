import { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/contactList";
import "./index.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  const addContact = (contact) => {
    if (editingContact) {
      setContacts(
        contacts.map((c) =>
          c.id === editingContact.id ? { ...contact, id: c.id } : c
        )
      );
      setEditingContact(null);
    } else {
      setContacts([...contacts, { ...contact, id: Date.now() }]);
    }
  };

  const deleteContact = (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="app-bg">
      <div className="container">
        <header className="header">
          <h1>Contact Manager</h1>
          <p className="subtitle">
            Keep your personal contacts organized beautifully.
          </p>
        </header>

        <div className="main-grid">
          <ContactForm
          onSave={addContact}
          editingContact={editingContact}
          cancelEdit={() => setEditingContact(null)}
          />


          <ContactList
            contacts={contacts}
            onEdit={setEditingContact}
            onDelete={deleteContact}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
