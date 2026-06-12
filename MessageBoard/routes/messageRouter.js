const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

// Route: Get all messages
router.get('/api/messages', messageController.getAllMessages);

// Route: Handle form submission
router.post('/new', messageController.createMessage);

// Route: Get a specific message detail by ID
router.get('/api/messages/:id', messageController.getMessageById);

module.exports = router;
