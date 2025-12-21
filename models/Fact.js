const mongoose = require('mongoose');

const factSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    emoji: { type: String, default: '💡' }, // e.g., 🧼, 🍎
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Fact', factSchema);