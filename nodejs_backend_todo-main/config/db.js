const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');

const DB_URI = 'mongodb+srv://hoangvy2310:12345@hoangvy.x9ba4so.mongodb.net/todo_db?retryWrites=true&w=majority&appName=HoangVy';

const connection = mongoose.createConnection(DB_URI, {
    serverSelectionTimeoutMS: 30000,
    family: 4,
});

connection.on('open', () => {
    console.log("MongoDB Connected");
});

connection.on('error', (err) => {
    console.log("MongoDB Connection error:", err.message);
});

module.exports = connection;