import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ContactList = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchContacts = async (page) => {
        try {
            const response = await axios.get(`http://localhost:5000/contacts?page=${page}&limit=10`);
            setContacts(response.data.contacts);
            setTotalPages(Math.ceil(response.data.totalCount / 10));
        } catch (err) {
            setError('Error fetching contacts');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/contacts/${id}`);
            setContacts(contacts.filter(contact => contact.id !== id));
        } catch (err) {
            setError('Error deleting contact');
        }
    };

    useEffect(() => {
        fetchContacts(page);
    }, [page]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h2>Contact List</h2>
            <ul>
                {contacts.map(contact => (
                    <li key={contact.id}>
                        {contact.name} - {contact.email} - {contact.phone}
                        <button onClick={() => handleDelete(contact.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <div>
                <button onClick={() => setPage(prev => Math.max(prev - 1, 1))} disabled={page === 1}>Previous</button>
                <span> Page {page} of {totalPages} </span>
                <button onClick={() => setPage(prev => Math.min(prev + 1, totalPages))} disabled={page === totalPages}>Next</button>
            </div>
        </div>
    );
};

export default ContactList;