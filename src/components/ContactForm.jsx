import { useState } from "react";

function ContactForm({ onSave, editingContact, cancelEdit }) {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  // Safe edit prefill (NO useEffect)
   if (editingContact && firstName === "") {
    setFirstName(editingContact.firstName);
    setMiddleName(editingContact.middleName || "");
    setLastName(editingContact.lastName);
    setPhone(editingContact.phone);
  }

  const submitHandler = (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    onSave({
      firstName,
      middleName,
      lastName,
      phone,
    });

    setFirstName("");
    setMiddleName("");
    setLastName("");
    setPhone("");
    cancelEdit();
  };

  return (
    <div className="card">
      <h3>{editingContact ? "Edit Contact" : "New Contact"}</h3>

      <form onSubmit={submitHandler}>
        <input
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          placeholder="Middle Name (optional)"
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
        />

        <input
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit" className="primary-btn">
           {editingContact ? "Update" : "Save"}
        </button>


        {editingContact && (
          <button
            type="button"
            className="secondary-btn"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ContactForm;
