import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const ContactCard = ({ contact, onEdit, onDelete }) => {
  return (
    <div className="contact-card">
      <div className="contact-info">
        <h3>{contact.name}</h3>
        <p>{contact.email}</p>
      </div>
      <div className="card-buttons">
        <button className="edit-btn" onClick={() => onEdit(contact.id)}>
          <FaEdit /> Edit
        </button>
        <button className="delete-btn" onClick={() => onDelete(contact.id)}>
          <FaTrash /> Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
