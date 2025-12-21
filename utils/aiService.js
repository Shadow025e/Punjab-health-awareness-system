/**
 * AI Service for Symptom Analysis using Google Gemini
 * Provides intelligent health recommendations based on symptoms
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyDwH4kZ3xLZ8QF9VZ4bYxJ_9sJY5KGKqXs');

/**
 * Analyze symptoms using Gemini AI
 * @param {string} symptoms - User's symptoms description
 * @param {Array} diseases - Available diseases from database
 * @returns {Object} AI analysis with recommendations
 */
async function analyzeSymptoms(symptoms, diseases = []) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Create disease context for AI
        const diseaseContext = diseases.map(d => 
            `${d.name}: ${d.symptoms} | Category: ${d.category} | Severity: ${d.severity}`
        ).join('\n');

        const prompt = `
You are a medical AI assistant for Punjab Health Portal (India). Analyze the following symptoms in the context of common diseases in Punjab/India.

USER SYMPTOMS: "${symptoms}"

AVAILABLE DISEASES IN OUR DATABASE:
${diseaseContext}

Please provide a comprehensive analysis in the following JSON format:
{
    "severity": "Low/Medium/High/Critical",
    "urgency": "Consult doctor soon/Visit hospital today/Emergency - call 108",
    "possibleConditions": [
        {
            "name": "Disease Name",
            "matchPercentage": 85,
            "reasoning": "Why this matches",
            "riskFactors": ["factor1", "factor2"]
        }
    ],
    "aiRecommendations": {
        "immediate": ["First thing to do", "Second step"],
        "homeCare": ["Home remedy 1", "Care tip 2"],
        "whenToSeek": "When to visit doctor/hospital",
        "preventive": ["Prevention tip 1", "Tip 2"]
    },
    "redFlags": ["Warning sign 1 if any", "Sign 2"],
    "nearbyHelp": {
        "hospitals": ["GMCH Patiala", "Civil Hospital"],
        "helplines": ["108 for emergency", "104 for COVID"]
    },
    "lifestyle": {
        "diet": ["Food to eat", "Food to avoid"],
        "activities": ["What to do", "What to avoid"]
    }
}

IMPORTANT CONTEXT:
- This is for Punjab, India - consider local diseases (Dengue, Typhoid, TB, etc.)
- Include FREE government resources (GMCH Patiala, PHC, NCD program, DOTS centers)
- Mention costs in Indian Rupees (₹)
- Consider seasonal factors (monsoon, summer, winter)
- Emphasize when FREE treatment is available
- Keep all responses in English only

Respond ONLY with valid JSON, no additional text.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse JSON response
        let analysis;
        try {
            // Remove markdown code blocks if present
            const jsonText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            analysis = JSON.parse(jsonText);
        } catch (parseError) {
            console.error('JSON Parse Error:', parseError);
            // Fallback analysis
            analysis = createFallbackAnalysis(symptoms);
        }

        return {
            success: true,
            analysis,
            rawResponse: text,
            timestamp: new Date()
        };

    } catch (error) {
        console.error('Gemini AI Error:', error);
        return {
            success: false,
            error: error.message,
            analysis: createFallbackAnalysis(symptoms)
        };
    }
}

/**
 * Get health tips based on disease category
 */
async function getHealthTips(category, language = 'en') {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `
Generate 5 health tips for ${category} diseases in Punjab, India.
Language: English only
Format: Array of strings
Context: Include local Punjab context, FREE government resources, costs in ₹

Respond with JSON array: ["tip1", "tip2", "tip3", "tip4", "tip5"]`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const tips = JSON.parse(text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim());
        return tips;

    } catch (error) {
        console.error('Health Tips Error:', error);
        return [
            'Drink plenty of water (8-10 glasses daily)',
            'Get adequate rest and sleep (7-8 hours)',
            'Eat nutritious food (dal, vegetables, fruits)',
            'Exercise regularly (30 minutes daily)',
            'Visit nearest PHC for FREE checkup'
        ];
    }
}

/**
 * Ask AI health question (chat mode)
 */
async function askHealthQuestion(question, conversationHistory = []) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const contextPrompt = conversationHistory.length > 0 
            ? `Previous conversation:\n${conversationHistory.map(h => `${h.role}: ${h.content}`).join('\n')}\n\n`
            : '';

        const prompt = `${contextPrompt}You are a medical AI assistant for Punjab Health Portal.

USER QUESTION: "${question}"

Provide helpful health advice considering:
- Punjab/India context
- FREE government resources (GMCH, PHC, NCD program)
- Costs in Indian Rupees (₹)
- Emergency numbers (108, 102, 104)

Keep response concise, practical, accurate, and in English only.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const answer = response.text();

        return {
            success: true,
            answer,
            timestamp: new Date()
        };

    } catch (error) {
        console.error('Ask Question Error:', error);
        return {
            success: false,
            error: error.message,
            answer: 'Sorry, I could not process your question. Please try again or call 1800-180-1104 for health helpline.'
        };
    }
}

/**
 * Fallback analysis when AI fails
 */
function createFallbackAnalysis(symptoms) {
    return {
        severity: 'Medium',
        urgency: 'Consult doctor soon',
        possibleConditions: [{
            name: 'General Health Concern',
            matchPercentage: 50,
            reasoning: 'Basic symptom analysis suggests medical consultation needed',
            riskFactors: ['Persistent symptoms', 'Not improving']
        }],
        aiRecommendations: {
            immediate: [
                'Visit nearest PHC or GMCH Patiala (FREE)',
                'Monitor your symptoms daily',
                'Stay hydrated and rest'
            ],
            homeCare: [
                'Drink plenty of water (8-10 glasses)',
                'Take adequate rest',
                'Eat nutritious food (dal, vegetables, fruits)',
                'Avoid self-medication'
            ],
            whenToSeek: 'If symptoms persist for 2-3 days or worsen, visit hospital immediately',
            preventive: [
                'Maintain hygiene',
                'Regular health checkups at PHC (FREE)',
                'Healthy diet and exercise'
            ]
        },
        redFlags: [
            'High fever (>103°F) for more than 3 days',
            'Difficulty breathing',
            'Severe pain',
            'Blood in cough/stool/urine',
            'Unconsciousness or confusion'
        ],
        nearbyHelp: {
            hospitals: ['GMCH Patiala (0175-2212345)', 'Civil Hospital Patiala', 'DMC Ludhiana'],
            helplines: ['108 - FREE Emergency Ambulance', '102 - Patient Transport', '1800-180-1104 - Health Helpline']
        },
        lifestyle: {
            diet: ['Fresh fruits and vegetables', 'Whole grains (brown rice, multi-grain roti)', 'Adequate protein (dal, eggs, milk)'],
            activities: ['Rest adequately', 'Light walking if able', 'Avoid heavy physical work']
        }
    };
}

/**
 * Get disease prediction confidence
 */
async function getDiseaseConfidence(symptoms, diseaseName) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `
Given symptoms: "${symptoms}"
Disease to check: "${diseaseName}"

Analyze if these symptoms match this disease. Respond with JSON:
{
    "confidence": 0-100,
    "reasoning": "Brief explanation",
    "additionalTests": ["Test 1", "Test 2"]
}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        return JSON.parse(text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim());

    } catch (error) {
        return { confidence: 50, reasoning: 'Unable to determine confidence', additionalTests: [] };
    }
}

module.exports = {
    analyzeSymptoms,
    getHealthTips,
    askHealthQuestion,
    getDiseaseConfidence,
    createFallbackAnalysis
};
