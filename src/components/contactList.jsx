import { FaEdit, FaTrash } from "react-icons/fa";

function ContactList({ contacts, onEdit, onDelete }) {
  return (
    <div className="card">
      {/* Header with count */}
      <div className="list-header">
        <h3>Saved Contacts</h3>
        <span className="count-badge">
          {contacts.length} contact{contacts.length !== 1 && "s"}
        </span>
      </div>

      {contacts.length === 0 ? (
        <p className="empty">No contacts added yet.</p>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((c) => (
              <tr key={c.id}>
                <td>
                  {c.firstName} {c.middleName} {c.lastName}
                </td>
                <td>{c.phone}</td>
                <td className="actions">
                  <FaEdit
                    className="icon edit"
                    onClick={() => onEdit(c)}
                  />
                  <FaTrash
                    className="icon delete"
                    onClick={() => onDelete(c.id)}
                  />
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
