const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: String,
    city: String,
    dateOfBirth: Date,
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'moderator', 'health_worker'],
        default: 'user'
    },
    isVerified: { type: Boolean, default: false },
    preferences: {
        notifications: {
            email: { type: Boolean, default: true },
            alerts: { type: Boolean, default: true },
            newsletter: { type: Boolean, default: false }
        },
        language: { type: String, default: 'en' },
        region: String
    },
    healthProfile: {
        chronicConditions: [String],
        allergies: [String],
        medications: [String],
        emergencyContact: {
            name: String,
            phone: String,
            relationship: String
        }
    },
    activityLog: [{
        action: String,
        timestamp: { type: Date, default: Date.now },
        details: String
    }]
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Remove duplicate index - email is already unique
userSchema.index({ city: 1 });

module.exports = mongoose.model('User', userSchema);