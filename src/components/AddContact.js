import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const AddContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);
  const [contact, setContact] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
      const found = contacts.find((c) => c.id === id);
      if (found) setContact(found);
    }
  }, [id, isEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email } = contact;

    if (!name || !email) {
      setError("Name and Email are required!");
      return;
    }

    const contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    if (isEdit) {
      const updated = contacts.map((c) => (c.id === id ? contact : c));
      localStorage.setItem("contacts", JSON.stringify(updated));
    } else {
      const newContact = {
        id: uuidv4(),
        name,
        email,
      };
      contacts.push(newContact);
      localStorage.setItem("contacts", JSON.stringify(contacts));
    }

    navigate("/");
  };

  return (
    <div className="form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>{isEdit ? "Edit Contact" : "Add Contact"}</h2>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          value={contact.name}
          onChange={(e) => setContact({ ...contact, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={contact.email}
          onChange={(e) => setContact({ ...contact, email: e.target.value })}
        />
        <button type="submit">{isEdit ? "Update" : "Add"}</button>
      </form>
    </div>
  );
};

export default AddContact;
