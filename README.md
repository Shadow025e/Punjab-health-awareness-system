# Punjab Health Portal - Enhanced v2.1 🤖 AI-Powered

A comprehensive health information and resource management system for Punjab, built with Node.js, Express, MongoDB, EJS, and **Google Gemini AI**.

## 🤖 NEW: AI-Powered Features (v2.1)

### 🧠 Intelligent Symptom Analysis
- **Google Gemini Pro Integration**: Advanced AI-powered symptom analysis
- **Punjab-Specific Context**: Understands local diseases, hospitals, and costs
- **Bilingual Support**: Provides recommendations in English and Hindi
- **Comprehensive Analysis**: Severity assessment, possible conditions, match percentages
- **Smart Recommendations**: Immediate actions, home care, preventive measures
- **Red Flag Detection**: Identifies warning signs requiring urgent care
- **Nearby Help**: Lists local hospitals (GMCH, Civil Hospital) and helplines (108, 102)
- **Cost Transparency**: All recommendations include Indian Rupee (₹) costs
- **FREE Resources**: Highlights government programs (NCD, NTEP, DMHP)
- **Lifestyle Advice**: Diet and activity recommendations

### 💬 AI Health Chat Assistant
- **Real-time Q&A**: Ask health questions in English or Hindi
- **Conversation History**: Maintains context across multiple questions
- **Punjab Healthcare Context**: Includes local resources and programs
- **Instant Responses**: 3-10 second response times
- **Emergency Guidance**: Directs to appropriate helplines when needed

### 🎯 Key AI Capabilities
- **Disease Matching**: AI matches symptoms to database diseases with confidence scores
- **Contextual Understanding**: Considers seasonal factors (monsoon dengue, summer typhoid)
- **Risk Assessment**: Identifies personal risk factors
- **Treatment Pathways**: Suggests appropriate treatment options
- **Health Tips**: Category-specific health tips on demand
- **Fallback Analysis**: Works offline with basic recommendations

## 🚀 Enhanced Features (v2.0)

### 📊 Advanced Analytics Dashboard
- **Real-time metrics tracking**: Page views, user actions, admin activities
- **Comprehensive insights**: Popular diseases, search patterns, user engagement
- **Time-based filtering**: Weekly, monthly, quarterly analytics
- **Visual data representation**: Charts and graphs for better understanding
- **System health monitoring**: Performance metrics and uptime tracking

### 🔍 Enhanced Search & Filtering
- **Advanced symptom checker**: Multi-criteria filtering by category, severity, age group
- **Smart disease search**: Text-based search across name, symptoms, and descriptions
- **Resource filtering**: Filter by type, category, emergency services, city
- **Pagination support**: Better handling of large datasets
- **Real-time search suggestions**: Improved user experience

### 📱 Mobile API Integration
- **RESTful API endpoints**: Complete API for mobile app integration
- **JSON responses**: Standardized data format for external consumption
- **Authentication support**: Admin-only endpoints protection
- **Error handling**: Consistent error responses across all endpoints
- **Pagination**: API endpoints support pagination for large datasets

### 💬 User Feedback System
- **Multiple feedback types**: Bug reports, feature requests, general feedback, ratings
- **Status tracking**: Open, in-progress, resolved, closed status management
- **Admin response system**: Admins can add notes and update feedback status
- **Categorization**: Feedback categorized by type, severity, and component
- **Contact information**: Optional user contact details for follow-up

### 🗃️ Enhanced Data Models
- **Rich disease information**: Category, severity, age group, contagious status, recovery time
- **Comprehensive resource details**: Operating hours, specializations, ratings, accessibility info
- **User management**: User profiles, preferences, health information
- **Analytics tracking**: Detailed metrics collection and storage
- **Content versioning**: Track when content was last updated and by whom

### 🛡️ Security & Validation
- **Input validation**: Server-side validation for all forms
- **Error handling**: Comprehensive error handling with user-friendly messages
- **Session management**: Enhanced session configuration with timeouts
- **Analytics tracking**: Track user actions while maintaining privacy
- **Admin action logging**: All admin actions are tracked for accountability

### 🎨 Improved User Interface
- **Modern responsive design**: Enhanced mobile and tablet experience
- **Interactive elements**: Better user interactions and animations
- **Status indicators**: Visual feedback for all operations
- **Error pages**: Custom 404 and 500 error pages
- **Loading states**: Visual feedback during data operations

## 🏗️ Technical Architecture

### Backend (Node.js/Express)
```
├── models/
│   ├── Disease.js          # Enhanced disease model
│   ├── Resource.js         # Enhanced resource model
│   ├── User.js             # New user management
│   ├── Feedback.js         # User feedback system
│   ├── Analytics.js        # Analytics tracking
│   ├── Prevention.js       # Health tips
│   ├── Fact.js            # Health facts
│   ├── Alert.js           # Health alerts
│   ├── EmergencyLink.js   # Emergency contacts
│   └── RecoveryStory.js   # Community stories
├── views/
│   ├── admin-analytics.ejs      # Analytics dashboard
│   ├── admin-manage-feedback.ejs # Feedback management
│   ├── admin-dashboard.ejs      # Enhanced admin dashboard
│   ├── 404.ejs                 # Error page
│   ├── 500.ejs                 # Error page
│   └── [existing views...]
├── public/                 # Static assets
└── app.js                 # Enhanced main application
```

### Database Schema (MongoDB)
- **Enhanced indexing**: Optimized queries for better performance
- **Text search**: Full-text search capabilities
- **Relationships**: Proper data relationships and references
- **Analytics storage**: Time-series data for analytics
- **Validation**: Schema-level data validation

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd health-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB service**
   ```bash
   # On Windows
   net start MongoDB
   
   # On macOS/Linux
   sudo systemctl start mongod
   ```

4. **Run the application**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Access the application**
   - **Main Website**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin/login
     - Username: `admin`
     - Password: `aman123`
   - **Analytics**: http://localhost:3000/admin/analytics
   - **API Base**: http://localhost:3000/api/

## 📖 API Documentation

### Public Endpoints
- `GET /api/diseases` - Get paginated list of diseases
- `GET /api/diseases/:id` - Get specific disease details
- `GET /api/resources` - Get filtered list of resources
- `GET /api/alerts` - Get current health alerts
- `GET /api/emergency` - Get emergency contact information
- `GET /api/prevention` - Get prevention tips
- `GET /api/facts` - Get health facts
- `GET /api/stats` - Get application statistics

### Admin Endpoints
- `POST /api/report` - Submit disease report
- `POST /api/feedback` - Submit user feedback

### Query Parameters
```javascript
// Disease search
GET /api/diseases?page=1&limit=10&category=Respiratory&severity=High&search=flu

// Resource filtering
GET /api/resources?city=Lahore&type=Hospital&emergency=true

// Prevention tips
GET /api/prevention?category=Hygiene
```

## 🎯 Key Features

### For Users
- **Disease Information**: Comprehensive database of diseases with symptoms, treatments, prevention
- **Symptom Checker**: Advanced search to find potential conditions
- **Resource Locator**: Find hospitals, pharmacies, emergency services
- **Prevention Tips**: Health advice and preventive measures
- **Community Stories**: Recovery experiences from real users
- **Health Alerts**: Latest health alerts and outbreak information
- **Emergency Contacts**: Quick access to emergency services

### For Admins
- **Content Management**: Add, edit, approve, delete all types of content
- **Analytics Dashboard**: Comprehensive insights into portal usage
- **User Feedback**: Manage and respond to user feedback
- **Alert Management**: Create and manage health alerts
- **Resource Management**: Maintain healthcare resource database
- **Prevention Management**: Manage health tips and advice

### For Developers
- **RESTful APIs**: Complete API access for mobile apps
- **Modern Architecture**: Clean, maintainable code structure
- **Comprehensive Logging**: Detailed analytics and error tracking
- **Responsive Design**: Mobile-first responsive UI
- **Error Handling**: Robust error handling throughout

## 🔒 Security Features
- **Input Validation**: All user inputs are validated
- **Session Management**: Secure session handling
- **Error Boundaries**: Graceful error handling
- **Admin Authentication**: Protected admin routes
- **Data Sanitization**: Protection against XSS attacks

## 🚀 Performance Optimizations
- **Database Indexing**: Optimized database queries
- **Pagination**: Efficient data loading
- **Caching**: Session and data caching
- **Async Operations**: Non-blocking database operations
- **Minimal Dependencies**: Lean dependency management

## 📱 Mobile App Integration
The portal provides comprehensive APIs for mobile app development:
- Disease information and search
- Resource discovery with geolocation
- Health alerts and notifications
- User feedback and reporting
- Analytics integration

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support
For support and questions:
- Create an issue in the repository
- Use the feedback system in the application
- Contact the development team

## 🔄 Version History
- **v1.0.0**: Basic health portal functionality
- **v2.0.0**: Enhanced features with analytics, API, feedback system, and improved UI

---

**Punjab Health Portal v2.0** - Making healthcare information accessible to everyone 🏥💙