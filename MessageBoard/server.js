const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to parse incoming form data and JSON
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))

