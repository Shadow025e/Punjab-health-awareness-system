const mongoose = require('mongoose');

const diseaseSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    symptoms: { type: String, required: true },
    nextSteps: { type: String, required: true },
    category: {
        type: String,
        enum: ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'],
        default: 'Other'
    },
    severity: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium'
    },
    tags: [{ type: String, trim: true }],
    affectedAgeGroup: {
        type: String,
        enum: ['Children', 'Adults', 'Elderly', 'All Ages'],
        default: 'All Ages'
    },
    contagious: { type: Boolean, default: false },
    incubationPeriod: String,
    recoveryTime: String,
    preventionMeasures: String,
    treatmentOptions: String,
    complications: String,
    riskFactors: String,
    reportedBy: { type: String, default: 'Public' },
    verifiedBy: String,
    lastUpdated: { type: Date, default: Date.now },
    viewCount: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    priority: { type: Number, default: 0 }, // For ordering
    location: String, // Where it was reported
    source: String // Source of information
}, {
    timestamps: true // Adds createdAt and updatedAt
});

// Add indexes for better search performance
diseaseSchema.index({ name: 'text', symptoms: 'text', description: 'text' });
diseaseSchema.index({ category: 1 });
diseaseSchema.index({ severity: 1 });
diseaseSchema.index({ isPublished: 1 });

module.exports = mongoose.model('Disease', diseaseSchema);