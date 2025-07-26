import React, { Component } from "react";
import { FaEdit, FaTrash, FaUser, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

class ContactList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contacts: JSON.parse(localStorage.getItem("contacts")) || [],
    };
  }

  componentDidMount() {
    localStorage.setItem("contacts", JSON.stringify(this.state.contacts));
  }

  handleDelete = (id) => {
    const contacts = this.state.contacts.filter((c) => c.id !== id);
    this.setState({ contacts });
    localStorage.setItem("contacts", JSON.stringify(contacts));
  };

  // handleEdit = (id) => {
  //   window.location.href = `/edit/${id}`;
  // };

  render() {
    return (
      <div className="content-area">
        <h2 style={{ marginBottom: "1rem" }}>📇 Contact List</h2>
        {this.state.contacts.length === 0 ? (
          <p>No contacts available.</p>
        ) : (
          this.state.contacts.map((contact) => (
            <div key={contact.id} className="contact-card">
              <div className="contact-info">
                <h3>
                  <FaUser style={{ marginRight: "8px", color: "#007bff" }} />
                  {contact.name}
                </h3>
                <p>
                  <FaEnvelope style={{ marginRight: "8px", color: "#28a745" }} />
                  {contact.email}
                </p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  // onClick={() => this.handleEdit(contact.id)}
                >
                 <Link to={`/edit/${contact.id}`}> <FaEdit />Edit</Link> 
                </button>
                <button
                  className="delete-btn"
                  onClick={() => this.handleDelete(contact.id)}
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    );
  }
}

export default ContactList;
