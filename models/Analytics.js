const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    metrics: {
        pageViews: {
            home: { type: Number, default: 0 },
            symptoms: { type: Number, default: 0 },
            resources: { type: Number, default: 0 },
            prevention: { type: Number, default: 0 },
            community: { type: Number, default: 0 },
            diseaseDetails: { type: Number, default: 0 }
        },
        userActions: {
            diseaseReports: { type: Number, default: 0 },
            symptomSearches: { type: Number, default: 0 },
            resourceSearches: { type: Number, default: 0 },
            recoveryStories: { type: Number, default: 0 },
            feedbackSubmissions: { type: Number, default: 0 },
            aiAnalyses: { type: Number, default: 0 },
            aiQuestions: { type: Number, default: 0 }
        },
        popularContent: {
            topDiseases: [{
                diseaseId: String,
                views: Number,
                name: String
            }],
            topSearchTerms: [{
                term: String,
                count: Number
            }],
            topCities: [{
                city: String,
                count: Number
            }]
        },
        performance: {
            averageResponseTime: Number,
            errorCount: { type: Number, default: 0 },
            uptime: { type: Number, default: 100 }
        }
    },
    adminActions: {
        approvals: { type: Number, default: 0 },
        rejections: { type: Number, default: 0 },
        edits: { type: Number, default: 0 },
        deletions: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

analyticsSchema.index({ date: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);