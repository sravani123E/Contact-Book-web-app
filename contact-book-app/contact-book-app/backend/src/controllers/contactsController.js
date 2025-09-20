const db = require('../db/index');

// Add a new contact
exports.addContact = async (req, res) => {
    const { name, email, phone } = req.body;
    try {
        const result = await db.run('INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)', [name, email, phone]);
        res.status(201).json({ id: result.lastID, name, email, phone });
    } catch (error) {
        res.status(500).json({ message: 'Error adding contact', error });
    }
};

// Fetch contacts with pagination
exports.getContacts = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    try {
        const contacts = await db.all('SELECT * FROM contacts LIMIT ? OFFSET ?', [limit, offset]);
        const totalContacts = await db.get('SELECT COUNT(*) as count FROM contacts');
        res.json({ contacts, total: totalContacts.count });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching contacts', error });
    }
};

// Delete a contact
exports.deleteContact = async (req, res) => {
    const { id } = req.params;
    try {
        await db.run('DELETE FROM contacts WHERE id = ?', [id]);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting contact', error });
    }
};