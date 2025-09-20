import React, { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Pagination from './components/Pagination';

const App = () => {
    const [contacts, setContacts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalContacts, setTotalContacts] = useState(0);
    const [limit] = useState(10);

    const fetchContacts = async (page) => {
        const response = await fetch(`http://localhost:5000/contacts?page=${page}&limit=${limit}`);
        const data = await response.json();
        setContacts(data.contacts);
        setTotalContacts(data.total);
    };

    useEffect(() => {
        fetchContacts(currentPage);
    }, [currentPage]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleContactAdded = () => {
        fetchContacts(currentPage);
    };

    // Handle contact deletion
    const handleDelete = async (id) => {
        await fetch(`http://localhost:5000/contacts/${id}`, { method: 'DELETE' });
        fetchContacts(currentPage);
    };

    return (
        <div>
            <h1>Contact Book</h1>
            <ContactForm onAddContact={handleContactAdded} />
            <ContactList contacts={contacts} onDelete={handleDelete} />
            <Pagination 
                currentPage={currentPage} 
                totalContacts={totalContacts} 
                limit={limit} 
                onPageChange={handlePageChange} 
            />
        </div>
    );
};

export default App;