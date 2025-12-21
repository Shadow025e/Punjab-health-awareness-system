const express = require('express');
const mongoose = require('mongoose');
const expressLayouts = require('express-ejs-layouts');
const http = require('http');
const socketIO = require('socket.io');
const Disease = require('./models/Disease');
const Resource = require('./models/Resource');
const session = require('express-session');
const Prevention = require('./models/Prevention');
const Fact = require('./models/Fact');
const Alert = require('./models/Alert');
const EmergencyLink = require('./models/EmergencyLink');
const RecoveryStory = require('./models/RecoveryStory');
const User = require('./models/User');
const Feedback = require('./models/Feedback');
const Analytics = require('./models/Analytics');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// --- 1. SETUP & MIDDLEWARE ---
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Add JSON parsing
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout');
app.use(session({
    secret: 'punjab-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Enhanced middleware
app.use((req, res, next) => {
    res.locals.isAdmin = req.session.isAdmin || false;
    res.locals.user = req.session.user || null; // Make user data available in all views
    res.locals.currentYear = new Date().getFullYear();
    res.locals.formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };
    next();
});

// Analytics middleware
app.use(async (req, res, next) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let analytics = await Analytics.findOne({ date: today });
        if (!analytics) {
            analytics = new Analytics({ date: today });
            await analytics.save();
        }
        
        // Track page views
        const path = req.path;
        if (path === '/') analytics.metrics.pageViews.home++;
        else if (path === '/symptoms') analytics.metrics.pageViews.symptoms++;
        else if (path === '/resources') analytics.metrics.pageViews.resources++;
        else if (path === '/prevention') analytics.metrics.pageViews.prevention++;
        else if (path === '/community') analytics.metrics.pageViews.community++;
        else if (path.startsWith('/disease/')) analytics.metrics.pageViews.diseaseDetails++;
        
        await analytics.save();
    } catch (err) {
        console.error('Analytics tracking error:', err);
    }
    next();
});
// --- 2. DATABASE CONNECTION ---
mongoose.connect('mongodb://127.0.0.1:27017/healthDB')
    .then(() => console.log("✅ Database Connected Successfully"))
    .catch(err => console.log("❌ Connection Error: ", err));

// --- 3. PUBLIC ROUTES ---

app.get('/', async (req, res) => {
    try {
        // Enhanced data fetching with filters and limits
        const diseases = await Disease.find({ isPublished: true })
            .sort({ priority: -1, createdAt: -1 })
            .limit(12)
            .select('name description category severity tags createdAt viewCount');
            
        const alerts = await Alert.find()
            .sort({ createdAt: -1 })
            .limit(5);
            
        const facts = await Fact.find()
            .sort({ createdAt: -1 })
            .limit(6);
            
        const emergencyLinks = await EmergencyLink.find()
            .sort({ order: 1 });

        // Get recent recovery stories for homepage
        const recentStories = await RecoveryStory.find()
            .sort({ createdAt: -1 })
            .limit(3)
            .select('userName diseaseName recoveryDuration createdAt');

        // Get statistics for dashboard
        const stats = {
            totalDiseases: await Disease.countDocuments({ isPublished: true }),
            totalResources: await Resource.countDocuments({ isActive: true }),
            totalStories: await RecoveryStory.countDocuments(),
            pendingApprovals: await Disease.countDocuments({ isPublished: false })
        };

        res.render('index', { 
            diseases, 
            alerts, 
            facts, 
            emergencyLinks,
            recentStories,
            stats,
            title: 'Punjab Health Portal - Your Health Companion'
        });
    } catch (err) {
        console.error("Home page error:", err);
        res.render('index', { 
            diseases: [], 
            alerts: [], 
            facts: [], 
            emergencyLinks: [],
            recentStories: [],
            stats: { totalDiseases: 0, totalResources: 0, totalStories: 0, pendingApprovals: 0 },
            title: 'Punjab Health Portal - Your Health Companion',
            error: 'Some content may not be available at the moment.'
        });
    }
});

app.get('/symptoms', (req, res) => {
    res.render('symptoms', { 
        title: "Advanced Symptom Checker", 
        results: undefined,
        categories: ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'],
        severityLevels: ['Low', 'Medium', 'High', 'Critical']
    });
});

app.post('/symptoms/check', async (req, res) => {
    try {
        const { userSymptoms, category, severity, ageGroup } = req.body;
        
        // Build search query
        let searchQuery = {
            isPublished: true,
            $or: [
                { symptoms: { $regex: userSymptoms, $options: 'i' } },
                { description: { $regex: userSymptoms, $options: 'i' } },
                { name: { $regex: userSymptoms, $options: 'i' } }
            ]
        };
        
        // Add filters
        if (category && category !== 'all') searchQuery.category = category;
        if (severity && severity !== 'all') searchQuery.severity = severity;
        if (ageGroup && ageGroup !== 'all') searchQuery.affectedAgeGroup = { $in: [ageGroup, 'All Ages'] };
        
        const results = await Disease.find(searchQuery)
            .sort({ severity: -1, viewCount: -1 })
            .limit(10);
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.symptomSearches': 1 } },
            { upsert: true }
        );
        
        // Update view count for found diseases
        if (results.length > 0) {
            const diseaseIds = results.map(d => d._id);
            await Disease.updateMany(
                { _id: { $in: diseaseIds } },
                { $inc: { viewCount: 1 } }
            );
        }
        
        res.render('symptoms', { 
            results,
            searchTerm: userSymptoms,
            appliedFilters: { category, severity, ageGroup },
            categories: ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'],
            severityLevels: ['Low', 'Medium', 'High', 'Critical'],
            title: "Symptom Checker Results"
        });
    } catch (err) {
        console.error('Symptom search error:', err);
        res.render('symptoms', { 
            results: [], 
            error: 'Search temporarily unavailable. Please try again.',
            categories: ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'],
            severityLevels: ['Low', 'Medium', 'High', 'Critical']
        });
    }
});

// --- AI-POWERED SYMPTOM ANALYSIS ROUTES ---
const aiService = require('./utils/aiService');

// AI Symptom Analysis
app.post('/api/ai/analyze-symptoms', async (req, res) => {
    try {
        const { symptoms } = req.body;
        
        if (!symptoms || symptoms.trim().length < 5) {
            return res.status(400).json({ 
                success: false, 
                error: 'Please provide detailed symptoms (at least 5 characters)' 
            });
        }

        // Get all published diseases for context
        const diseases = await Disease.find({ isPublished: true })
            .select('name symptoms category severity description')
            .lean();

        // Analyze with AI
        const result = await aiService.analyzeSymptoms(symptoms, diseases);

        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.symptomSearches': 1, 'metrics.userActions.aiAnalyses': 1 } },
            { upsert: true }
        );

        res.json(result);

    } catch (error) {
        console.error('AI Analysis Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to analyze symptoms. Please try again.',
            analysis: aiService.createFallbackAnalysis(req.body.symptoms)
        });
    }
});

// AI Health Question (Chat)
app.post('/api/ai/ask-question', async (req, res) => {
    try {
        const { question, conversationHistory } = req.body;

        if (!question || question.trim().length < 3) {
            return res.status(400).json({ 
                success: false, 
                error: 'Please ask a valid question' 
            });
        }

        const result = await aiService.askHealthQuestion(question, conversationHistory || []);

        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.aiQuestions': 1 } },
            { upsert: true }
        );

        res.json(result);

    } catch (error) {
        console.error('AI Question Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to process question',
            answer: 'Sorry, I could not answer your question. Please call 1800-180-1104 for health helpline.'
        });
    }
});

// AI Health Tips
app.get('/api/ai/health-tips/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const { language } = req.query;

        const tips = await aiService.getHealthTips(category, language);

        res.json({ success: true, tips });

    } catch (error) {
        console.error('Health Tips Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to get health tips',
            tips: []
        });
    }
});

// AI Disease Confidence Check
app.post('/api/ai/disease-confidence', async (req, res) => {
    try {
        const { symptoms, diseaseName } = req.body;

        const confidence = await aiService.getDiseaseConfidence(symptoms, diseaseName);

        res.json({ success: true, confidence });

    } catch (error) {
        console.error('Confidence Check Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to check confidence'
        });
    }
});

app.get('/resources', async (req, res) => {
    try {
        const { city, type, category, emergency, search } = req.query;
        
        // Build filter object
        let filter = { isActive: true };
        
        if (city && city.trim()) {
            filter.city = new RegExp(city.trim(), 'i');
        }
        
        if (type && type !== 'all') {
            filter.type = type;
        }
        
        if (category && category !== 'all') {
            filter.category = category;
        }
        
        if (emergency === 'true') {
            filter.emergencyServices = true;
        }
        
        if (search && search.trim()) {
            filter.$or = [
                { name: { $regex: search.trim(), $options: 'i' } },
                { address: { $regex: search.trim(), $options: 'i' } },
                { specializations: { $regex: search.trim(), $options: 'i' } }
            ];
        }
        
        const resources = await Resource.find(filter)
            .sort({ rating: -1, name: 1 })
            .limit(50);
        
        // Get unique cities and types for filters
        const cities = await Resource.distinct('city', { isActive: true });
        const types = await Resource.distinct('type', { isActive: true });
        const categories = await Resource.distinct('category', { isActive: true });
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.resourceSearches': 1 } },
            { upsert: true }
        );
        
        res.render('resources', {
            resources,
            cities: cities.sort(),
            types: types.sort(),
            categories: categories.sort(),
            filters: { city, type, category, emergency, search },
            total: resources.length,
            title: 'Healthcare Resources'
        });
    } catch (err) {
        console.error('Resources error:', err);
        res.render('resources', {
            resources: [],
            cities: [],
            types: [],
            categories: [],
            filters: {},
            total: 0,
            error: 'Unable to load resources at the moment.',
            title: 'Healthcare Resources'
        });
    }
});

app.get('/new-disease', (req, res) => res.render('new-disease'));

// Ensure this route exists in your app.js to show your existing detail page
// app.get('/disease/:id', async (req, res) => {
//     const disease = await Disease.findById(req.params.id);
//     res.render('disease-detail', { disease }); // Make sure 'disease-detail' matches your filename
// });

app.get('/disease/:id', async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id);
        
        if (!disease) {
            return res.status(404).send('Disease not found');
        }

        // This matches the filename disease-detail.ejs
        res.render('disease-detail', { 
            disease: disease,
            title: disease.name 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});
app.post('/report-disease', async (req, res) => {
    try {
        const diseaseData = {
            ...req.body,
            isPublished: false,
            reportedBy: req.body.reporterName || 'Anonymous',
            location: req.body.location || 'Not specified'
        };
        
        const newEntry = new Disease(diseaseData);
        await newEntry.save();
        
        // Emit real-time notification to admin
        const io = req.app.get('io');
        io.to('admin-room').emit('new-disease-report', {
            _id: newEntry._id,
            name: newEntry.name,
            reportedBy: newEntry.reportedBy,
            location: newEntry.location
        });
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.diseaseReports': 1 } },
            { upsert: true }
        );
        
        res.send("<script>alert('Thank you for your report! It has been submitted for admin review.'); window.location='/';</script>");
    } catch (err) {
        console.error('Disease report error:', err);
        res.send("<script>alert('Error submitting report. Please try again.'); window.location='/new-disease';</script>");
    }
});

// Add feedback route
app.post('/feedback', async (req, res) => {
    try {
        const feedback = new Feedback(req.body);
        await feedback.save();
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.feedbackSubmissions': 1 } },
            { upsert: true }
        );
        
        res.json({ success: true, message: 'Feedback submitted successfully!' });
    } catch (err) {
        console.error('Feedback error:', err);
        res.status(500).json({ success: false, message: 'Error submitting feedback.' });
    }
});

// --- API ENDPOINTS FOR MOBILE APP ---

// API: Get all published diseases with pagination
app.get('/api/diseases', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const category = req.query.category;
        const severity = req.query.severity;
        const search = req.query.search;
        
        let query = { isPublished: true };
        
        if (category) query.category = category;
        if (severity) query.severity = severity;
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { symptoms: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        
        const diseases = await Disease.find(query)
            .sort({ priority: -1, createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .select('-__v');
            
        const total = await Disease.countDocuments(query);
        
        res.json({
            success: true,
            data: diseases,
            pagination: {
                current: page,
                pages: Math.ceil(total / limit),
                total: total
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get disease by ID
app.get('/api/diseases/:id', async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id);
        if (!disease || !disease.isPublished) {
            return res.status(404).json({ success: false, message: 'Disease not found' });
        }
        
        // Update view count
        await Disease.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });
        
        res.json({ success: true, data: disease });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get resources with filters
app.get('/api/resources', async (req, res) => {
    try {
        const { city, type, emergency, lat, lng, radius } = req.query;
        let query = { isActive: true };
        
        if (city) query.city = new RegExp(city, 'i');
        if (type) query.type = type;
        if (emergency === 'true') query.emergencyServices = true;
        
        // Geolocation filter (if coordinates provided)
        if (lat && lng && radius) {
            // This would require a proper geospatial index in production
            // For now, we'll just return all matching resources
        }
        
        const resources = await Resource.find(query)
            .sort({ rating: -1 })
            .select('-__v');
            
        res.json({ success: true, data: resources });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get alerts
app.get('/api/alerts', async (req, res) => {
    try {
        const alerts = await Alert.find()
            .sort({ createdAt: -1 })
            .limit(10)
            .select('-__v');
            
        res.json({ success: true, data: alerts });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get emergency links
app.get('/api/emergency', async (req, res) => {
    try {
        const links = await EmergencyLink.find()
            .sort({ order: 1 })
            .select('-__v');
            
        res.json({ success: true, data: links });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Submit disease report
app.post('/api/report', async (req, res) => {
    try {
        const newEntry = new Disease({
            ...req.body,
            isPublished: false,
            reportedBy: req.body.reporterName || 'Mobile App User'
        });
        await newEntry.save();
        
        res.json({ success: true, message: 'Report submitted for review' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get prevention tips
app.get('/api/prevention', async (req, res) => {
    try {
        const { category } = req.query;
        let query = {};
        
        if (category) query.category = category;
        
        const tips = await Prevention.find(query)
            .sort({ dateAdded: -1 })
            .select('-__v');
            
        res.json({ success: true, data: tips });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get health facts
app.get('/api/facts', async (req, res) => {
    try {
        const facts = await Fact.find()
            .sort({ createdAt: -1 })
            .limit(20)
            .select('-__v');
            
        res.json({ success: true, data: facts });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Submit feedback
app.post('/api/feedback', async (req, res) => {
    try {
        const feedback = new Feedback(req.body);
        await feedback.save();
        res.json({ success: true, message: 'Feedback submitted successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// API: Get app statistics
app.get('/api/stats', async (req, res) => {
    try {
        const stats = {
            totalDiseases: await Disease.countDocuments({ isPublished: true }),
            totalResources: await Resource.countDocuments({ isActive: true }),
            totalStories: await RecoveryStory.countDocuments(),
            totalAlerts: await Alert.countDocuments(),
            lastUpdated: new Date()
        };
        
        res.json({ success: true, data: stats });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// --- 4. ADMIN ROUTES ---

// Admin Login
app.get('/admin/login', (req, res) => res.render('login'));

app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'aman123') {
        req.session.isAdmin = true; // Log the session in
        res.redirect('/admin/dashboard');
    } else {
        res.send("<script>alert('Invalid Credentials'); window.location='/admin/login';</script>");
    }
});

app.get('/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

// ========== USER AUTHENTICATION ROUTES ==========

// User Signup - GET (Show signup form)
app.get('/user/signup', (req, res) => {
    res.render('user-signup', { title: 'Sign Up - Punjab Health Portal' });
});

// User Signup - POST (Create new user account)
app.post('/user/signup', async (req, res) => {
    try {
        const { name, email, password, phone, city, gender, dateOfBirth } = req.body;
        
        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.send("<script>alert('Email already registered. Please login.'); window.location='/user/login';</script>");
        }
        
        // Create new user
        const newUser = new User({
            name,
            email: email.toLowerCase(),
            password, // Will be hashed by the pre-save hook
            phone,
            city,
            gender,
            role: 'user',
            healthProfile: {
                dateOfBirth: dateOfBirth || null,
                bloodGroup: '',
                allergies: [],
                chronicConditions: [],
                medications: []
            }
        });
        
        await newUser.save();
        
        res.send("<script>alert('Account created successfully! Please login.'); window.location='/user/login';</script>");
    } catch (error) {
        console.error('Signup error:', error);
        res.send("<script>alert('Error creating account. Please try again.'); window.location='/user/signup';</script>");
    }
});

// User Login - GET (Show login form)
app.get('/user/login', (req, res) => {
    res.render('user-login', { title: 'Login - Punjab Health Portal', error: null });
});

// User Login - POST (Authenticate user)
app.post('/user/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user by email
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.render('user-login', { 
                title: 'Login - Punjab Health Portal', 
                error: 'Invalid email or password' 
            });
        }
        
        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.render('user-login', { 
                title: 'Login - Punjab Health Portal', 
                error: 'Invalid email or password' 
            });
        }
        
        // Create session
        req.session.userId = user._id;
        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        
        res.redirect('/');
    } catch (error) {
        console.error('Login error:', error);
        res.render('user-login', { 
            title: 'Login - Punjab Health Portal', 
            error: 'An error occurred. Please try again.' 
        });
    }
});

// User Logout
app.get('/user/logout', (req, res) => {
    req.session.userId = null;
    req.session.user = null;
    res.redirect('/');
});

// Authentication Middleware
function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/user/login');
}

// User Profile - GET (Protected route example)
app.get('/user/profile', isAuthenticated, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        if (!user) {
            return res.redirect('/user/login');
        }
        res.render('user-profile', { title: 'My Profile', user });
    } catch (error) {
        console.error('Profile error:', error);
        res.redirect('/');
    }
});

// ========== END USER AUTHENTICATION ROUTES ==========

// MAIN DASHBOARD (The page with analytics and management buttons)
app.get('/admin/dashboard', async (req, res) => {
    if (!req.session.isAdmin) {
        return res.redirect('/admin/login');
    }
    
    try {
        // Get comprehensive analytics data
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const lastWeek = new Date(today);
        lastWeek.setDate(lastWeek.getDate() - 7);
        
        // Basic counts
        const stats = {
            totalDiseases: await Disease.countDocuments({ isPublished: true }),
            pendingDiseases: await Disease.countDocuments({ isPublished: false }),
            totalResources: await Resource.countDocuments({ isActive: true }),
            totalAlerts: await Alert.countDocuments(),
            totalFacts: await Fact.countDocuments(),
            totalStories: await RecoveryStory.countDocuments(),
            totalFeedback: await Feedback.countDocuments({ status: 'open' }),
            totalPrevention: await Prevention.countDocuments()
        };
        
        // Recent activity
        const recentActivity = {
            recentDiseases: await Disease.find({ createdAt: { $gte: lastWeek } })
                .sort({ createdAt: -1 })
                .limit(5)
                .select('name createdAt isPublished reportedBy'),
            recentFeedback: await Feedback.find({ createdAt: { $gte: lastWeek } })
                .sort({ createdAt: -1 })
                .limit(5)
                .select('type title createdAt status'),
            recentStories: await RecoveryStory.find({ createdAt: { $gte: lastWeek } })
                .sort({ createdAt: -1 })
                .limit(3)
                .select('userName diseaseName createdAt')
        };
        
        // Analytics data
        const analyticsData = await Analytics.find({ date: { $gte: lastWeek } })
            .sort({ date: -1 })
            .limit(7);
        
        // Most viewed diseases
        const popularDiseases = await Disease.find({ isPublished: true })
            .sort({ viewCount: -1 })
            .limit(5)
            .select('name viewCount category severity');
        
        // System health
        const systemHealth = {
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage(),
            nodeVersion: process.version
        };
        
        res.render('admin-dashboard', {
            stats,
            recentActivity,
            analyticsData,
            popularDiseases,
            systemHealth,
            title: 'Admin Dashboard'
        });
    } catch (err) {
        console.error('Dashboard error:', err);
        res.render('admin-dashboard', {
            stats: {},
            recentActivity: {},
            analyticsData: [],
            popularDiseases: [],
            systemHealth: {},
            error: 'Some dashboard data may not be available.',
            title: 'Admin Dashboard'
        });
    }
});

app.get('/admin/approve-submissions', async (req, res) => {
    const pending = await Disease.find({ isPublished: false });
    res.render('admin-approve', { diseases: pending });
});

// REDIRECTION ROUTES FOR ADMIN BUTTONS
app.get('/admin/add-new', (req, res) => {
    res.render('admin-add-new');
});

app.get('/admin/manage-list', async (req, res) => {
    const published = await Disease.find({ isPublished: true });
    res.render('admin-manage-list', { diseases: published });
});

app.get('/admin/resources', async (req, res) => {
    const resources = await Resource.find();
    res.render('admin-resources', { resources });
});

// ADMIN ACTIONS (Enhanced CRUD)
app.post('/admin/add-disease', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        // Validate required fields
        const { name, description, symptoms, nextSteps } = req.body;
        if (!name || !description || !symptoms || !nextSteps) {
            return res.redirect('/admin/add-new?error=missing_fields');
        }
        
        const adminDisease = new Disease({ 
            ...req.body, 
            isPublished: true,
            verifiedBy: 'Admin',
            lastUpdated: new Date()
        });
        await adminDisease.save();
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.approvals': 1 } },
            { upsert: true }
        );
        
        res.redirect('/admin/manage-list?success=disease_added');
    } catch (err) {
        console.error('Add disease error:', err);
        res.redirect('/admin/add-new?error=save_failed');
    }
});

app.post('/admin/publish/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        await Disease.findByIdAndUpdate(req.params.id, { 
            isPublished: true,
            verifiedBy: 'Admin',
            lastUpdated: new Date()
        });
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.approvals': 1 } },
            { upsert: true }
        );
        
        res.redirect('/admin/approve-submissions?success=published');
    } catch (err) {
        console.error('Publish error:', err);
        res.redirect('/admin/approve-submissions?error=publish_failed');
    }
});

app.post('/admin/delete/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        await Disease.findByIdAndDelete(req.params.id);
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.deletions': 1 } },
            { upsert: true }
        );
        
        const redirectUrl = req.body.redirect || '/admin/dashboard';
        res.redirect(redirectUrl + '?success=deleted');
    } catch (err) {
        console.error('Delete error:', err);
        res.redirect('/admin/dashboard?error=delete_failed');
    }
});

// Enhanced resource management
app.post('/admin/add-resource', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const resourceData = {
            ...req.body,
            isVerified: true,
            verificationDate: new Date()
        };
        const newRes = new Resource(resourceData);
        await newRes.save();
        res.redirect('/admin/resources?success=resource_added');
    } catch (err) {
        console.error('Add resource error:', err);
        res.redirect('/admin/resources?error=add_failed');
    }
});

// Enhanced edit routes
app.get('/admin/edit-disease/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const disease = await Disease.findById(req.params.id);
        if (!disease) {
            return res.redirect('/admin/manage-list?error=disease_not_found');
        }
        
        res.render('admin-edit', { 
            disease,
            categories: ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'],
            severityLevels: ['Low', 'Medium', 'High', 'Critical'],
            ageGroups: ['Children', 'Adults', 'Elderly', 'All Ages']
        });
    } catch (err) {
        console.error('Edit disease error:', err);
        res.redirect('/admin/manage-list?error=edit_failed');
    }
});

// Enhanced update route
app.post('/admin/update-disease/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const updateData = {
            ...req.body,
            lastUpdated: new Date()
        };
        
        await Disease.findByIdAndUpdate(req.params.id, updateData);
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.edits': 1 } },
            { upsert: true }
        );
        
        res.redirect('/admin/manage-list?success=updated');
    } catch (err) {
        console.error('Update disease error:', err);
        res.redirect('/admin/edit-disease/' + req.params.id + '?error=update_failed');
    }
});

// --- PUBLIC PREVENTION VIEW ---
app.get('/prevention', async (req, res) => {
    // Fixed typo from 'fisnd' to 'find'
    const tips = await Prevention.find().sort({ dateAdded: -1 });
    res.render('prevention', { tips });
});

// --- ADMIN PREVENTION MANAGEMENT ---

// 1. Show Management Page (Contains both the Form and the List)
app.get('/admin/manage-prevention', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const tips = await Prevention.find().sort({ dateAdded: -1 });
    res.render('admin-manage-prevention', { tips });
});

// 2. Handle Add New Tip (Redirects back to management list)
app.post('/admin/add-prevention', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const newTip = new Prevention(req.body);
    await newTip.save();
    // Redirect to management page so admin can see the updated list
    res.redirect('/admin/manage-prevention'); 
});

// 3. Show Edit/Modify Page
app.get('/admin/edit-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const tip = await Prevention.findById(req.params.id);
    res.render('admin-edit-prevention', { tip });
});

// 4. Handle Update Logic (Save Modifications)
app.post('/admin/update-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Prevention.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/admin/manage-prevention');
});

// 5. Handle Delete Logic
app.post('/admin/delete-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Prevention.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-prevention');
});

// Enhanced Manage Alerts Page
app.get('/admin/manage-alerts', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    try {
        const alerts = await Alert.find().sort({ createdAt: -1 });
        res.render('admin-manage-alerts', { 
            alerts,
            title: 'Manage Health Alerts'
        });
    } catch (err) {
        console.error('Alerts management error:', err);
        res.render('admin-manage-alerts', {
            alerts: [],
            error: 'Error loading alerts data'
        });
    }
});

// Add Alert with validation
app.post('/admin/add-alert', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    try {
        const alertData = {
            ...req.body,
            createdAt: new Date()
        };
        const newAlert = new Alert(alertData);
        await newAlert.save();
        
        // Emit real-time alert to all connected clients
        const io = req.app.get('io');
        io.emit('new-alert', {
            _id: newAlert._id,
            diseaseName: newAlert.diseaseName,
            location: newAlert.location,
            description: newAlert.description
        });
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.approvals': 1 } },
            { upsert: true }
        );
        
        res.redirect('/admin/manage-alerts');
    } catch (err) {
        console.error('Add alert error:', err);
        res.redirect('/admin/manage-alerts?error=add_failed');
    }
});

// Delete Alert
app.post('/admin/delete-alert/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    try {
        await Alert.findByIdAndDelete(req.params.id);
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'adminActions.deletions': 1 } },
            { upsert: true }
        );
        
        res.redirect('/admin/manage-alerts');
    } catch (err) {
        console.error('Delete alert error:', err);
        res.redirect('/admin/manage-alerts?error=delete_failed');
    }
});

app.get('/admin/manage-facts', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const facts = await Fact.find().sort({ createdAt: -1 });
    res.render('admin-manage-facts', { facts });
});

app.post('/admin/add-fact', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await new Fact(req.body).save();
    res.redirect('/admin/manage-facts');
});

app.post('/admin/delete-fact/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Fact.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-facts');
});

// --- HOTLINE ROUTES ---
app.get('/admin/manage-hotlines', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const emergencyLinks = await EmergencyLink.find();
    res.render('admin-manage-hotlines', { emergencyLinks });
});

app.post('/admin/add-hotline', async (req, res) => {
    try {
        const { label, phone, website, address, order } = req.body;
        
        const newLink = new EmergencyLink({
            label,
            phone,
            website,
            address,
            order: order || 0
        });

        await newLink.save();
        res.redirect('/admin/manage-hotlines');
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving hotline");
    }
});

app.post('/admin/delete-hotline/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await EmergencyLink.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-hotlines');
});

// --- FEEDBACK MANAGEMENT ROUTES ---
app.get('/admin/manage-feedback', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const { status, type, page } = req.query;
        const currentPage = parseInt(page) || 1;
        const limit = 20;
        
        let filter = {};
        if (status && status !== 'all') filter.status = status;
        if (type && type !== 'all') filter.type = type;
        
        const feedback = await Feedback.find(filter)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((currentPage - 1) * limit);
            
        const total = await Feedback.countDocuments(filter);
        
        res.render('admin-manage-feedback', {
            feedback,
            filters: { status, type },
            pagination: {
                current: currentPage,
                pages: Math.ceil(total / limit),
                total: total
            },
            statuses: ['open', 'in_progress', 'resolved', 'closed'],
            types: ['bug_report', 'feature_request', 'general_feedback', 'content_suggestion', 'rating']
        });
    } catch (err) {
        console.error('Feedback management error:', err);
        res.render('admin-manage-feedback', {
            feedback: [],
            filters: {},
            pagination: { current: 1, pages: 1, total: 0 },
            error: 'Error loading feedback data'
        });
    }
});

app.post('/admin/update-feedback-status/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const { status, adminNotes } = req.body;
        const updateData = { status, adminNotes };
        
        if (status === 'resolved' || status === 'closed') {
            updateData.resolvedAt = new Date();
            updateData.resolvedBy = 'Admin'; // In a real app, you'd track the specific admin
        }
        
        await Feedback.findByIdAndUpdate(req.params.id, updateData);
        res.redirect('/admin/manage-feedback');
    } catch (err) {
        console.error('Feedback update error:', err);
        res.redirect('/admin/manage-feedback?error=update_failed');
    }
});

app.post('/admin/delete-feedback/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Feedback.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-feedback');
});

// --- ANALYTICS DASHBOARD ---
app.get('/admin/analytics', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const { period } = req.query;
        let startDate = new Date();
        
        // Calculate date range based on period
        switch (period) {
            case 'week':
                startDate.setDate(startDate.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(startDate.getMonth() - 1);
                break;
            case 'quarter':
                startDate.setMonth(startDate.getMonth() - 3);
                break;
            default: // Last 30 days
                startDate.setDate(startDate.getDate() - 30);
        }
        
        startDate.setHours(0, 0, 0, 0);
        
        const analyticsData = await Analytics.find({ date: { $gte: startDate } })
            .sort({ date: 1 });
        
        // Aggregate data
        const aggregatedData = {
            pageViews: {
                home: 0, symptoms: 0, resources: 0, prevention: 0, community: 0, diseaseDetails: 0
            },
            userActions: {
                diseaseReports: 0, symptomSearches: 0, resourceSearches: 0, 
                recoveryStories: 0, feedbackSubmissions: 0
            },
            adminActions: {
                approvals: 0, rejections: 0, edits: 0, deletions: 0
            }
        };
        
        analyticsData.forEach(day => {
            Object.keys(aggregatedData.pageViews).forEach(key => {
                aggregatedData.pageViews[key] += day.metrics.pageViews[key] || 0;
            });
            Object.keys(aggregatedData.userActions).forEach(key => {
                aggregatedData.userActions[key] += day.metrics.userActions[key] || 0;
            });
            Object.keys(aggregatedData.adminActions).forEach(key => {
                aggregatedData.adminActions[key] += day.adminActions[key] || 0;
            });
        });
        
        // Top content
        const topDiseases = await Disease.find({ isPublished: true })
            .sort({ viewCount: -1 })
            .limit(10)
            .select('name viewCount category');
            
        const recentFeedback = await Feedback.find()
            .sort({ createdAt: -1 })
            .limit(10)
            .select('type title rating createdAt');
        
        res.render('admin-analytics', {
            period: period || '30days',
            analyticsData,
            aggregatedData,
            topDiseases,
            recentFeedback,
            title: 'Analytics Dashboard'
        });
    } catch (err) {
        console.error('Analytics error:', err);
        res.render('admin-analytics', {
            period: '30days',
            analyticsData: [],
            aggregatedData: {},
            topDiseases: [],
            recentFeedback: [],
            error: 'Error loading analytics data'
        });
    }
});

app.get('/community', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 10;
        const disease = req.query.disease;
        
        let filter = {};
        if (disease && disease !== 'all') {
            filter.diseaseName = new RegExp(disease, 'i');
        }
        
        const stories = await RecoveryStory.find(filter)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);
            
        const total = await RecoveryStory.countDocuments(filter);
        
        // Get unique disease names for filter dropdown
        const diseaseNames = await RecoveryStory.distinct('diseaseName');
        
        res.render('community', { 
            stories, 
            diseaseNames: diseaseNames.sort(),
            selectedDisease: disease,
            currentUser: req.session.user || null,
            pagination: {
                current: page,
                pages: Math.ceil(total / limit),
                total: total
            },
            title: "Community Recovery Stories" 
        });
    } catch (err) {
        console.error('Community page error:', err);
        res.render('community', {
            stories: [],
            diseaseNames: [],
            selectedDisease: null,
            pagination: { current: 1, pages: 1, total: 0 },
            error: 'Unable to load stories at the moment.',
            title: "Community Recovery Stories"
        });
    }
});

// Route 2: Handle Form Submission (Protected - requires login)
app.post('/community/add', isAuthenticated, async (req, res) => {
    try {
        const storyData = {
            ...req.body,
            userName: req.session.user.name, // Use logged-in user's name
            userId: req.session.userId
        };
        const newStory = await RecoveryStory.create(storyData);
        
        // Emit real-time story to all connected clients
        const io = req.app.get('io');
        io.emit('new-story', {
            _id: newStory._id,
            userName: newStory.userName,
            diseaseName: newStory.diseaseName,
            symptoms: newStory.symptoms,
            feelings: newStory.feelings,
            recoveryPath: newStory.recoveryPath,
            doctorConsulted: newStory.doctorConsulted,
            lifestyleAtThatTime: newStory.lifestyleAtThatTime,
            recoveryDuration: newStory.recoveryDuration,
            createdAt: newStory.createdAt
        });
        
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.updateOne(
            { date: today },
            { $inc: { 'metrics.userActions.recoveryStories': 1 } },
            { upsert: true }
        );
        
        res.redirect('/community?success=true');
    } catch (err) {
        console.error('Story submission error:', err);
        res.redirect('/community?error=submission_failed');
    }
});

// Add route to view individual story
app.get('/community/story/:id', async (req, res) => {
    try {
        const story = await RecoveryStory.findById(req.params.id);
        if (!story) {
            return res.status(404).render('404', { title: 'Story Not Found' });
        }
        
        res.render('story-detail', {
            story,
            title: `${story.userName}'s Recovery Story`
        });
    } catch (err) {
        console.error('Story detail error:', err);
        res.status(500).render('500', { 
            title: 'Error',
            error: 'Unable to load the story.' 
        });
    }
});

// --- ERROR HANDLING & 404 ROUTES ---

// 404 Handler for undefined routes
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Page Not Found',
        url: req.originalUrl
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    
    // Send appropriate error response
    if (req.originalUrl.startsWith('/api/')) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
        });
    } else {
        res.status(500).render('500', {
            title: 'Server Error',
            error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
        });
    }
});

// --- DATABASE UTILITIES ---

// Function to create initial admin user and sample data
async function initializeDatabase() {
    try {
        // Check if we need to create initial data
        const diseaseCount = await Disease.countDocuments();
        const alertCount = await Alert.countDocuments();
        
        if (diseaseCount === 0) {
            console.log('🌱 Seeding initial disease data...');
            const sampleDiseases = [
                {
                    name: 'Common Cold',
                    description: 'A viral infection of the upper respiratory tract.',
                    symptoms: 'Runny nose, sneezing, cough, mild fever, fatigue',
                    nextSteps: 'Rest, drink fluids, take over-the-counter medications for symptom relief',
                    category: 'Respiratory',
                    severity: 'Low',
                    affectedAgeGroup: 'All Ages',
                    contagious: true,
                    recoveryTime: '7-10 days',
                    preventionMeasures: 'Wash hands frequently, avoid close contact with infected individuals',
                    isPublished: true,
                    verifiedBy: 'System'
                },
                {
                    name: 'Diabetes Type 2',
                    description: 'A chronic condition affecting blood sugar regulation.',
                    symptoms: 'Increased thirst, frequent urination, fatigue, blurred vision',
                    nextSteps: 'Consult healthcare provider, monitor blood sugar, follow prescribed diet',
                    category: 'Chronic',
                    severity: 'High',
                    affectedAgeGroup: 'Adults',
                    contagious: false,
                    treatmentOptions: 'Medication, diet modification, regular exercise',
                    complications: 'Heart disease, kidney damage, nerve damage',
                    isPublished: true,
                    verifiedBy: 'System'
                }
            ];
            
            await Disease.insertMany(sampleDiseases);
            console.log('✅ Sample diseases created');
        }
        
        if (alertCount === 0) {
            console.log('🚨 Creating sample health alerts...');
            const sampleAlerts = [
                {
                    diseaseName: 'Flu Season Alert',
                    location: 'Punjab',
                    description: 'Influenza cases are rising. Get vaccinated and practice good hygiene.',
                    severity: 'Medium'
                }
            ];
            
            await Alert.insertMany(sampleAlerts);
            console.log('✅ Sample alerts created');
        }
        
        // Initialize analytics for today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const todayAnalytics = await Analytics.findOne({ date: today });
        if (!todayAnalytics) {
            await new Analytics({ date: today }).save();
            console.log('📊 Analytics tracking initialized');
        }
        
    } catch (err) {
        console.error('❌ Database initialization error:', err);
    }
}

// --- 5. SOCKET.IO SETUP ---
io.on('connection', (socket) => {
    console.log('👤 New client connected:', socket.id);
    
    socket.on('disconnect', () => {
        console.log('👋 Client disconnected:', socket.id);
    });
    
    // Join admin room
    socket.on('join-admin', () => {
        socket.join('admin-room');
        console.log('🔐 Admin joined:', socket.id);
    });
});

// Make io available to routes
app.set('io', io);

// --- 6. START SERVER ---
const PORT = process.env.PORT || 3000;

server.listen(PORT, async () => {
    console.log('\n🚀 Punjab Health Portal Server Starting...');
    console.log(`📍 Server running at http://localhost:${PORT}`);
    console.log('🏥 Health Portal v2.0.0 - Enhanced Edition');
    console.log('👨‍💼 Admin Login: username=admin, password=aman123');
    console.log('📊 Features: Analytics, API Endpoints, Enhanced Search, Feedback System');
    console.log('⚡ Real-time updates enabled with Socket.IO');
    
    // Initialize database with sample data if needed
    await initializeDatabase();
    
    console.log('✅ Server ready to serve health information!');
    console.log('🌐 Available endpoints:');
    console.log('   - Web App: http://localhost:' + PORT);
    console.log('   - API: http://localhost:' + PORT + '/api/*');
    console.log('   - Admin: http://localhost:' + PORT + '/admin/login');
    console.log('\n📱 Mobile API endpoints available for app integration');
    console.log('📈 Analytics dashboard available for admins');
    console.log('💬 Feedback system enabled');
    console.log('🔄 Real-time notifications active');
});