//server.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your_secret_key'; // In Production, use environment variables to store secrets

app.use(cors({
    origin: ['http://localhost:3001', 'http://localhost:5500'] // Frontend URL
}))
