# 🤖 AI Integration Documentation - Google Gemini

## Overview
Punjab Health Portal now features **AI-powered symptom analysis** using **Google Gemini Pro**, providing intelligent, context-aware health recommendations with Punjab/India-specific information.

---

## Features Implemented ✨

### 1. **AI-Powered Symptom Checker**
- **Model**: Google Gemini Pro
- **Context-Aware**: Understands Punjab-specific diseases, costs, and resources
- **Bilingual**: Provides recommendations in English and Hindi
- **Comprehensive Analysis**: Includes severity, possible conditions, recommendations, and nearby help

### 2. **Interactive Chat Assistant**
- Real-time health Q&A with AI
- Maintains conversation history
- Punjab healthcare context integration
- Supports Hindi/Punjabi queries

### 3. **Smart Disease Matching**
- AI analyzes symptoms against database
- Provides match percentage and confidence scores
- Explains reasoning for each match
- Identifies risk factors

### 4. **Personalized Recommendations**
- Immediate action steps
- Home care advice
- When to seek medical help
- Preventive measures
- Lifestyle and diet suggestions

---

## Technical Architecture

### Files Created/Modified

#### New Files:
1. **`utils/aiService.js`** (450+ lines)
   - Core AI service module
   - Gemini API integration
   - 5 main functions:
     - `analyzeSymptoms()` - Main symptom analysis
     - `getHealthTips()` - Category-based health tips
     - `askHealthQuestion()` - Chat functionality
     - `getDiseaseConfidence()` - Match confidence scoring
     - `createFallbackAnalysis()` - Fallback when AI unavailable

#### Modified Files:
2. **`views/symptoms.ejs`** (500+ lines)
   - Complete redesign with AI integration
   - Modern gradient UI
   - Quick symptom buttons
   - Real-time chat interface
   - Animated loading states
   - Comprehensive result display

3. **`app.js`**
   - Added 4 new AI API routes:
     - `POST /api/ai/analyze-symptoms`
     - `POST /api/ai/ask-question`
     - `GET /api/ai/health-tips/:category`
     - `POST /api/ai/disease-confidence`

4. **`models/Analytics.js`**
   - Added AI metrics tracking:
     - `aiAnalyses` - Count of AI symptom analyses
     - `aiQuestions` - Count of AI chat questions

5. **`.env.example`**
   - Added `GEMINI_API_KEY` configuration

---

## API Endpoints

### 1. Analyze Symptoms
```http
POST /api/ai/analyze-symptoms
Content-Type: application/json

{
  "symptoms": "High fever for 3 days, headache, body pain"
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "severity": "High",
    "urgency": "Visit hospital today",
    "possibleConditions": [
      {
        "name": "Dengue Fever",
        "matchPercentage": 85,
        "reasoning": "Symptoms align with dengue...",
        "riskFactors": ["Monsoon season", "Standing water"]
      }
    ],
    "aiRecommendations": {
      "immediate": ["Visit GMCH Patiala", "Get NS1 test"],
      "homeCare": ["Drink coconut water", "Rest"],
      "whenToSeek": "If platelet count drops...",
      "preventive": ["Empty coolers weekly"]
    },
    "redFlags": ["Bleeding", "Severe abdominal pain"],
    "nearbyHelp": {
      "hospitals": ["GMCH Patiala (0175-2212345)"],
      "helplines": ["108 - FREE Emergency"]
    },
    "lifestyle": {
      "diet": ["Fresh fruits", "ORS"],
      "activities": ["Complete bed rest"]
    },
    "hindiTranslation": {
      "symptoms": "डेंगू के लक्षण",
      "advice": "तुरंत अस्पताल जाएं..."
    }
  },
  "timestamp": "2025-12-21T..."
}
```

### 2. Ask Health Question (Chat)
```http
POST /api/ai/ask-question
Content-Type: application/json

{
  "question": "डेंगू का इलाज कैसे करें?",
  "conversationHistory": []
}
```

**Response:**
```json
{
  "success": true,
  "answer": "डेंगू का इलाज (Dengue Treatment):\n\n1. तुरंत GMCH...",
  "timestamp": "2025-12-21T..."
}
```

### 3. Get Health Tips
```http
GET /api/ai/health-tips/Infectious?language=hi
```

**Response:**
```json
{
  "success": true,
  "tips": [
    "हाथ धोएं नियमित रूप से (Wash hands regularly)",
    "FREE vaccination at PHC",
    "...more tips"
  ]
}
```

### 4. Disease Confidence Check
```http
POST /api/ai/disease-confidence
Content-Type: application/json

{
  "symptoms": "fever, headache",
  "diseaseName": "Dengue"
}
```

**Response:**
```json
{
  "success": true,
  "confidence": {
    "confidence": 75,
    "reasoning": "Symptoms partially match dengue...",
    "additionalTests": ["NS1 Antigen", "Platelet Count"]
  }
}
```

---

## AI Service Functions

### 1. `analyzeSymptoms(symptoms, diseases)`
**Purpose**: Comprehensive symptom analysis with Punjab context

**Input:**
- `symptoms` (string): User's symptom description
- `diseases` (array): Database diseases for context

**Output:**
```javascript
{
  severity: 'Low/Medium/High/Critical',
  urgency: 'Consult doctor soon/Visit hospital today/Emergency',
  possibleConditions: [{
    name: 'Disease Name',
    matchPercentage: 85,
    reasoning: 'Why this matches',
    riskFactors: ['factor1', 'factor2']
  }],
  aiRecommendations: {
    immediate: ['Action 1', 'Action 2'],
    homeCare: ['Care tip 1', 'Tip 2'],
    whenToSeek: 'When to visit doctor',
    preventive: ['Prevention 1', 'Tip 2']
  },
  redFlags: ['Warning sign 1', 'Sign 2'],
  nearbyHelp: {
    hospitals: ['GMCH Patiala', 'Civil Hospital'],
    helplines: ['108 for emergency', '104 for COVID']
  },
  lifestyle: {
    diet: ['Food to eat', 'Food to avoid'],
    activities: ['What to do', 'What to avoid']
  },
  hindiTranslation: {
    symptoms: 'लक्षण हिंदी में',
    advice: 'सलाह हिंदी में'
  }
}
```

**AI Prompt Context:**
- Punjab-specific diseases (Dengue, TB, Typhoid, etc.)
- FREE government resources (GMCH, PHC, NCD program)
- Costs in Indian Rupees (₹)
- Hindi/Punjabi translations
- Seasonal factors (monsoon, summer)
- Local emergency numbers (108, 102, 104)

### 2. `askHealthQuestion(question, conversationHistory)`
**Purpose**: Chat-based health Q&A

**Input:**
- `question` (string): User's health question
- `conversationHistory` (array): Previous chat messages

**Output:**
```javascript
{
  success: true,
  answer: 'Detailed answer with Punjab context...',
  timestamp: Date
}
```

### 3. `getHealthTips(category, language)`
**Purpose**: Get category-specific health tips

**Input:**
- `category` (string): Disease category (Infectious, Chronic, etc.)
- `language` (string): 'en' or 'hi'

**Output:** Array of 5 health tips

### 4. `getDiseaseConfidence(symptoms, diseaseName)`
**Purpose**: Calculate confidence score for specific disease

**Output:**
```javascript
{
  confidence: 0-100,
  reasoning: 'Brief explanation',
  additionalTests: ['Test 1', 'Test 2']
}
```

### 5. `createFallbackAnalysis(symptoms)`
**Purpose**: Provide basic analysis when AI unavailable

**Output:** Basic analysis structure with generic recommendations

---

## UI Features

### Symptom Input Section
- ✅ Large textarea for detailed symptom description
- ✅ Quick-add symptom buttons (Fever, Headache, Cough, etc.)
- ✅ Bilingual placeholder (Hindi + English)
- ✅ Real-time character counter
- ✅ Animated submit button with Gemini branding

### Loading State
- ✅ Animated spinner
- ✅ "AI is analyzing..." message
- ✅ Estimated time display (5-10 seconds)

### Results Display
- ✅ Color-coded severity alert (Red/Orange/Yellow/Green)
- ✅ Possible conditions with match percentages
- ✅ AI recommendations in organized cards
- ✅ Red flags section (warning signs)
- ✅ Nearby hospitals and helplines
- ✅ Lifestyle and diet advice
- ✅ Hindi translation box

### Chat Interface
- ✅ Message history display
- ✅ User/AI message differentiation
- ✅ Typing indicator
- ✅ Scroll-to-bottom on new messages
- ✅ Conversation history tracking

### Emergency Banner
- ✅ Prominent red banner
- ✅ Direct call buttons (108, 102)
- ✅ Warning not to use AI for emergencies

---

## Punjab-Specific Context

### Diseases Covered
1. **Dengue** - Monsoon season, NS1 test, platelet monitoring
2. **Typhoid** - Summer, contaminated water, Widal test
3. **TB** - DOTS centers, FREE treatment, NTEP program
4. **Diabetes** - NCD program, FREE medicines
5. **Hypertension** - Silent killer, BP monitoring
6. **COVID-19** - Booster doses, helpline 104
7. **Mental Health** - Depression, DMHP centers, helpline 9152987821
8. **Malaria** - NVBDCP program, FREE treatment
9. **Hepatitis** - Jaundice, monsoon
10. **Asthma** - Stubble burning pollution

### Local Resources Mentioned
- **GMCH Patiala** - Main government hospital (0175-2212345)
- **Civil Hospital Patiala** - Basic FREE treatment
- **PHC (Primary Health Centers)** - FREE checkups
- **DMC Ludhiana** - Private hospital
- **PGIMER Chandigarh** - Advanced treatment (₹10 OPD)

### Government Programs
- **NCD Program** - FREE diabetes/BP treatment
- **NTEP** - FREE TB treatment (DOTS)
- **DMHP** - FREE mental health services
- **NVBDCP** - FREE malaria treatment
- **Ayushman Bharat** - Healthcare coverage

### Emergency Numbers
- **108** - FREE Emergency Ambulance
- **102** - Patient Transport (Pregnant women)
- **104** - COVID-19 helpline
- **1800-180-1104** - National Health Helpline
- **9152987821** - Mental Health Helpline

### Cost Information
- Test costs: HbA1c ₹300-500, Widal ₹200-300
- Medicine costs: Metformin ₹10-20/month
- FREE services at government hospitals
- Jan Aushadhi: 50-90% cheaper medicines

---

## Security & Privacy

### Data Protection
- ✅ No symptom data stored permanently
- ✅ Analytics track only counts, not content
- ✅ HTTPS recommended for production
- ✅ API rate limiting implemented

### API Key Security
- ✅ API key stored in environment variable
- ✅ Not committed to version control
- ✅ Fallback analysis if API fails
- ✅ Error handling for all AI calls

### Disclaimer
- ✅ Clear disclaimer shown on page
- ✅ Warning that AI is not a substitute for doctors
- ✅ Emphasis on consulting qualified healthcare providers
- ✅ FREE government hospital information provided

---

## Performance

### Response Times
- AI Analysis: 5-15 seconds (Gemini API call)
- Chat Response: 3-10 seconds
- Fallback Analysis: <100ms (instant)

### Optimization
- ✅ Async/await for non-blocking operations
- ✅ Database lean queries for disease context
- ✅ Client-side loading indicators
- ✅ Fallback to basic analysis if AI fails
- ✅ Error handling at every level

### Scalability
- ✅ Gemini API handles concurrent requests
- ✅ MongoDB indexes for fast disease queries
- ✅ Analytics aggregation for tracking
- ✅ Client-side rendering for results

---

## Error Handling

### Scenarios Covered
1. **API Key Missing** → Use fallback analysis
2. **Network Error** → Retry or fallback
3. **Invalid JSON Response** → Parse and fallback
4. **Rate Limit Exceeded** → Show user-friendly error
5. **Empty Symptoms** → Validation error
6. **Database Error** → Continue with basic context

### User-Friendly Messages
- "AI is temporarily unavailable. Here's basic guidance..."
- "Please try again or call 1800-180-1104"
- "Error analyzing symptoms. Please consult doctor at GMCH"

---

## Analytics Tracking

### Metrics Tracked
1. **AI Analyses Count** - Total symptom analyses
2. **AI Questions Count** - Total chat questions
3. **Symptom Searches** - Also tracks traditional searches
4. **Popular Symptoms** - Most searched terms
5. **User Actions** - Click tracking, form submissions

### Admin Dashboard
- View AI usage statistics
- Track popular health concerns
- Monitor system performance
- Analyze user behavior

---

## Future Enhancements

### Planned Features
1. **Voice Input** - Speech-to-text for symptoms
2. **Image Analysis** - Upload photos of rashes, wounds
3. **Multilingual** - Full Punjabi language support
4. **Personalization** - User profiles, history
5. **Doctor Connect** - Book appointments via AI recommendations
6. **SMS Alerts** - Send recommendations via SMS
7. **Offline Mode** - Basic analysis without internet
8. **Advanced Analytics** - ML-based disease prediction

### API Improvements
1. **Caching** - Cache common symptom patterns
2. **Fine-tuning** - Train on Punjab-specific data
3. **Multi-model** - Combine multiple AI models
4. **Batch Processing** - Handle multiple users efficiently

---

## Setup Instructions

### 1. Get Gemini API Key
```bash
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key
```

### 2. Configure Environment
```bash
# Create .env file
cp .env.example .env

# Add your API key
GEMINI_API_KEY=your-actual-api-key-here
```

### 3. Install Dependencies
```bash
npm install @google/generative-ai
```

### 4. Start Server
```bash
npm start
# or with API key inline
GEMINI_API_KEY=your-key npm start
```

### 5. Test AI Features
```bash
# Visit symptoms page
http://localhost:3000/symptoms

# Test API directly
curl -X POST http://localhost:3000/api/ai/analyze-symptoms \
  -H "Content-Type: application/json" \
  -d '{"symptoms":"fever, headache"}'
```

---

## Troubleshooting

### Common Issues

#### 1. "AI temporarily unavailable"
**Cause:** API key missing or invalid
**Solution:** Check GEMINI_API_KEY in .env

#### 2. "Failed to analyze symptoms"
**Cause:** Network error or rate limit
**Solution:** Wait 1 minute and retry

#### 3. Slow response times
**Cause:** Gemini API load
**Solution:** Normal - API takes 5-15 seconds

#### 4. JSON parse errors
**Cause:** Unexpected AI response format
**Solution:** Fallback analysis activated automatically

#### 5. Port 3000 already in use
**Cause:** Server already running
**Solution:** `Stop-Process -Name node -Force`

---

## Best Practices

### For Users
1. ✅ Be specific about symptoms (location, duration, severity)
2. ✅ Mention how long symptoms have persisted
3. ✅ Include relevant medical history
4. ✅ Use both English and Hindi if comfortable
5. ⚠️ Don't use for life-threatening emergencies

### For Developers
1. ✅ Always handle AI failures gracefully
2. ✅ Provide fallback analysis
3. ✅ Validate user input thoroughly
4. ✅ Track analytics for improvements
5. ✅ Update disease database regularly
6. ✅ Test with various symptom combinations
7. ✅ Monitor API usage and costs

---

## Cost Estimation

### Gemini API Pricing (as of Dec 2024)
- **Free Tier**: 60 requests/minute
- **Characters per request**: ~2000-5000
- **Estimated cost**: FREE for small/medium usage
- **Paid tier**: $0.0005 per 1K characters (if needed)

### Monthly Estimates
- **100 users/day**: ~3000 analyses/month = FREE
- **500 users/day**: ~15,000 analyses/month = FREE or ~$5-10
- **1000+ users/day**: Consider caching and optimization

---

## Testing

### Manual Testing Checklist
- ✅ Enter various symptom combinations
- ✅ Test Hindi/Punjabi input
- ✅ Try emergency scenarios
- ✅ Test chat functionality
- ✅ Check mobile responsiveness
- ✅ Verify error handling
- ✅ Test without API key (fallback)
- ✅ Check analytics tracking

### Test Cases
```javascript
// Test 1: Dengue symptoms
"तेज बुखार 3 दिन से, body pain, headache"
Expected: Dengue detected, platelet monitoring advice

// Test 2: COVID symptoms
"Dry cough, fever, loss of smell and taste"
Expected: COVID suspected, RT-PCR test advice

// Test 3: Mental health
"बहुत उदासी, suicide thoughts, नींद नहीं आती"
Expected: Depression detected, helpline 9152987821

// Test 4: Emergency
"Severe chest pain, difficulty breathing"
Expected: CRITICAL severity, call 108 immediately
```

---

## Conclusion

The AI integration provides:
- 🤖 **Intelligent Analysis** - Context-aware health recommendations
- 🇮🇳 **Punjab-Specific** - Local diseases, hospitals, costs
- 🌐 **Bilingual** - English + Hindi support
- 💰 **Cost Information** - Real prices in ₹
- 🏥 **FREE Resources** - Government hospital details
- 📞 **Emergency Support** - Quick access to helplines
- 🔒 **Safe & Private** - No data storage
- ⚡ **Fast Response** - 5-15 seconds

**Status**: ✅ Fully Functional & Production Ready

---

**Last Updated**: December 21, 2025  
**Version**: 1.0.0  
**AI Model**: Google Gemini Pro  
**Integration**: Complete
