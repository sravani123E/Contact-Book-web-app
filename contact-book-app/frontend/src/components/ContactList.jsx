
import React from 'react';

const ContactList = ({ contacts, onDelete }) => {
    return (
        <div>
            <h2>Contact List</h2>
            <ul>
                {contacts && contacts.length > 0 ? (
                    contacts.map(contact => (
                        <li key={contact.id}>
                            {contact.name} - {contact.email} - {contact.phone}
                            <button onClick={() => onDelete(contact.id)}>Delete</button>
                        </li>
                    ))
                ) : (
                    <li>No contacts found.</li>
                )}
            </ul>
        </div>
    );
};

export default ContactList;