const messages = require('../db');

// Get all messages
const getAllMessages = (req, res) => {
    res.json(messages);
};

// Handle form submission
const createMessage = (req, res) => {
    const { messageUser, messageText } = req.body;

    if (messageUser && messageText) {
        messages.push({
            id: messages.length + 1,
            text: messageText,
            user: messageUser,
            added: new Date()
        });
    }

    // Redirect back to the main homepage after submission
    res.redirect('/');
};

// Get a specific message detail by ID
const getMessageById = (req, res) => {
    const message = messages.find(m => m.id === parseInt(req.params.id));
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json(message);
};

module.exports = {
    getAllMessages,
    createMessage,
    getMessageById
};
