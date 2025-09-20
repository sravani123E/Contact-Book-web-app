const express = require('express');
const router = express.Router();
const contactsController = require('../controllers/contactsController');

// POST /contacts - Add a new contact
router.post('/', contactsController.addContact);

// GET /contacts - Fetch all contacts with pagination
router.get('/', contactsController.getContacts);

// DELETE /contacts/:id - Remove a contact
router.delete('/:id', contactsController.deleteContact);

module.exports = router;