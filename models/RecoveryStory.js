const mongoose = require('mongoose');

const recoveryStorySchema = new mongoose.Schema({
    userName: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    diseaseName: { type: String, required: true },
    symptoms: { type: String, required: true },
    feelings: { type: String, required: true },
    recoveryPath: { type: String, required: true },
    doctorConsulted: { type: String },
    lifestyleAtThatTime: { type: String },
    recoveryDuration: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RecoveryStory', recoveryStorySchema);