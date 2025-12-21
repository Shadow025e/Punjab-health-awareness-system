const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['bug_report', 'feature_request', 'general_feedback', 'content_suggestion', 'rating'],
        required: true
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: function() { return this.type === 'rating'; }
    },
    category: {
        type: String,
        enum: ['UI/UX', 'Content', 'Performance', 'Functionality', 'Accessibility', 'Security', 'Other'],
        default: 'Other'
    },
    severity: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium'
    },
    userContact: {
        name: String,
        email: String,
        phone: String
    },
    screenshots: [String], // URLs to uploaded screenshots
    browserInfo: String,
    deviceInfo: String,
    status: {
        type: String,
        enum: ['open', 'in_progress', 'resolved', 'closed', 'duplicate'],
        default: 'open'
    },
    adminNotes: String,
    resolvedBy: String,
    resolvedAt: Date,
    relatedResource: {
        type: String,
        resourceId: String
    },
    votes: {
        upvotes: { type: Number, default: 0 },
        downvotes: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

feedbackSchema.index({ type: 1 });
feedbackSchema.index({ status: 1 });
feedbackSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Feedback', feedbackSchema);