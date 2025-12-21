const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    type: { 
        type: String, 
        enum: ['Hospital', 'Pharmacy', 'Helpline', 'Laboratory', 'Ambulance', 'Blood Bank', 'Mental Health Center'], 
        default: 'Hospital' 
    },
    category: {
        type: String,
        enum: ['Government', 'Private', 'NGO', 'Community'],
        default: 'Government'
    },
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true },
    contact: { type: String, required: true },
    alternateContact: String,
    email: String,
    website: String,
    operatingHours: {
        weekdays: { type: String, default: '9:00 AM - 6:00 PM' },
        weekends: { type: String, default: '9:00 AM - 2:00 PM' },
        emergency: { type: Boolean, default: false } // 24/7 service
    },
    specializations: [String], // For hospitals
    facilities: [String], // Available facilities
    rating: {
        average: { type: Number, default: 0, min: 0, max: 5 },
        count: { type: Number, default: 0 }
    },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    coordinates: {
        latitude: Number,
        longitude: Number
    },
    addedBy: { type: String, default: 'Admin' },
    verificationDate: Date,
    lastContactVerified: Date,
    emergencyServices: { type: Boolean, default: false },
    acceptsInsurance: { type: Boolean, default: false },
    languages: [String], // Languages spoken
    accessibility: {
        wheelchairAccessible: { type: Boolean, default: false },
        parkingAvailable: { type: Boolean, default: false }
    }
}, {
    timestamps: true
});

// Indexes for better search
resourceSchema.index({ city: 1 });
resourceSchema.index({ type: 1 });
resourceSchema.index({ isActive: 1 });
resourceSchema.index({ name: 'text', address: 'text' });

module.exports = mongoose.model('Resource', resourceSchema);