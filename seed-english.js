/**
 * English-Only Database Seeder
 * Professional healthcare data for Punjab Health Portal
 */

const mongoose = require('mongoose');
const Disease = require('./models/Disease');
const Resource = require('./models/Resource');
const Prevention = require('./models/Prevention');
const Fact = require('./models/Fact');
const Alert = require('./models/Alert');
const EmergencyLink = require('./models/EmergencyLink');
const RecoveryStory = require('./models/RecoveryStory');
const Feedback = require('./models/Feedback');
const Analytics = require('./models/Analytics');

// Connect to database
mongoose.connect('mongodb://127.0.0.1:27017/healthDB')
    .then(() => console.log("✅ Database Connected Successfully"))
    .catch(err => {
        console.log("❌ Connection Error: ", err);
        process.exit(1);
    });

// Sample Diseases
const sampleDiseases = [
    {
        name: 'Dengue Fever',
        description: 'A mosquito-borne viral infection transmitted by Aedes aegypti mosquitoes. Common during monsoon season in Punjab.',
        symptoms: 'High fever up to 104°F, severe headache, pain behind eyes, joint and muscle pain, nausea, vomiting, skin rash, mild bleeding from nose or gums',
        nextSteps: 'Visit nearest hospital immediately for NS1 antigen test and platelet count monitoring. Stay hydrated with coconut water and ORS. Take only paracetamol for fever, avoid aspirin or ibuprofen. Watch for warning signs like severe abdominal pain or persistent vomiting',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        incubationPeriod: '4-10 days',
        recoveryTime: '7-14 days',
        preventionMeasures: 'Use mosquito nets, eliminate stagnant water, wear protective clothing during peak mosquito hours, use mosquito repellent, keep water containers covered',
        treatmentOptions: 'Supportive care with hydration, platelet monitoring, hospitalization if platelet count drops critically low. No specific antiviral treatment available',
        complications: 'Dengue hemorrhagic fever, dengue shock syndrome, organ failure',
        riskFactors: 'Living near stagnant water, urban areas, monsoon season, weakened immune system',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 10,
        tags: ['mosquito-borne', 'viral', 'fever', 'monsoon']
    },
    {
        name: 'Type 2 Diabetes',
        description: 'A chronic condition affecting how the body processes blood sugar. Very common in Punjab due to dietary habits and lifestyle factors.',
        symptoms: 'Increased thirst, frequent urination, increased hunger, unexplained weight loss, fatigue, blurred vision, slow-healing wounds, frequent infections',
        nextSteps: 'Get HbA1c test and fasting blood sugar test at GMCH Patiala or nearby hospital. Consult endocrinologist for treatment plan. Available free medicines at government hospitals under NCD program',
        category: 'Chronic',
        severity: 'High',
        affectedAgeGroup: 'Adults',
        contagious: false,
        recoveryTime: 'Lifelong management required',
        preventionMeasures: 'Maintain healthy weight, regular physical activity, balanced diet with whole grains, reduce sugar and refined carbs, annual health checkups after age 30',
        treatmentOptions: 'Metformin, lifestyle modifications, insulin therapy if needed, diet management with nutritionist guidance, regular blood sugar monitoring',
        complications: 'Heart disease, kidney failure, diabetic retinopathy, neuropathy, foot problems',
        riskFactors: 'Family history, obesity, sedentary lifestyle, age over 45, high blood pressure',
        isPublished: true,
        verifiedBy: 'NCD Program Punjab',
        priority: 10,
        tags: ['chronic', 'lifestyle', 'metabolic', 'diabetes']
    },
    {
        name: 'Tuberculosis',
        description: 'A bacterial infection that primarily affects the lungs. Spreads through air droplets. Free treatment available under NTEP program in Punjab.',
        symptoms: 'Persistent cough lasting more than 3 weeks, coughing up blood, chest pain, fever, night sweats, unexplained weight loss, fatigue, loss of appetite',
        nextSteps: 'Visit nearest DMC Center or Primary Health Center for free sputum test and chest X-ray. Start DOTS therapy immediately if diagnosed. Inform family members for screening',
        category: 'Infectious',
        severity: 'Critical',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '2-12 weeks',
        recoveryTime: '6-9 months with treatment',
        preventionMeasures: 'BCG vaccination at birth, proper ventilation at home, TB patients should cover mouth when coughing, nutritious diet, avoid sharing utensils',
        treatmentOptions: 'Free DOTS therapy for 6-9 months with Rifampicin, Isoniazid, Pyrazinamide, Ethambutol. Monthly follow-up required',
        complications: 'Permanent lung damage, bone TB, meningitis, multi-drug resistant TB',
        riskFactors: 'HIV positive, diabetes, malnutrition, smoking, alcohol abuse, close contact with TB patient',
        isPublished: true,
        verifiedBy: 'NTEP Punjab',
        priority: 10,
        tags: ['infectious', 'bacterial', 'respiratory', 'NTEP']
    },
    {
        name: 'Typhoid Fever',
        description: 'A bacterial infection caused by Salmonella typhi, spread through contaminated food and water. Common during summer months.',
        symptoms: 'High fever that increases gradually, severe headache, weakness, stomach pain, constipation or diarrhea, loss of appetite, white coating on tongue',
        nextSteps: 'Get Widal test and blood culture. Visit government hospital for free treatment. Drink only boiled water, complete the antibiotic course, maintain bed rest',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '6-30 days',
        recoveryTime: '2-4 weeks with treatment',
        preventionMeasures: 'Boil drinking water, avoid street food, wash hands before eating, get typhoid vaccine, eat home-cooked food, avoid ice from unknown sources',
        treatmentOptions: 'Antibiotics (Azithromycin or Ceftriaxone), plenty of fluids, easily digestible food, paracetamol for fever management',
        complications: 'Intestinal bleeding, intestinal perforation, pneumonia, kidney problems',
        riskFactors: 'Contaminated water, poor hygiene, street food consumption, summer season',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 8,
        tags: ['infectious', 'water-borne', 'bacterial', 'summer']
    },
    {
        name: 'Hypertension',
        description: 'High blood pressure is a common condition affecting millions in Punjab. Often called "silent killer" as it rarely shows symptoms.',
        symptoms: 'Usually no symptoms, occasionally headache, dizziness, nosebleeds, shortness of breath, rapid heartbeat',
        nextSteps: 'Check blood pressure at nearest PHC or pharmacy. If over 140/90, consult doctor for ECG, lipid profile, kidney function test. Start medication as prescribed',
        category: 'Cardiovascular',
        severity: 'High',
        affectedAgeGroup: 'Adults',
        contagious: false,
        preventionMeasures: 'Reduce salt intake, maintain healthy weight, regular exercise, limit alcohol, quit smoking, manage stress, monthly BP checkups after age 30',
        treatmentOptions: 'Amlodipine, Telmisartan, Atenolol available free at government hospitals under NCD program. DASH diet, weight loss, regular physical activity',
        complications: 'Heart attack, stroke, kidney failure, heart failure, vision loss',
        riskFactors: 'Family history, obesity, high salt diet, stress, age over 40, diabetes, smoking',
        isPublished: true,
        verifiedBy: 'NCD Program Punjab',
        priority: 9,
        tags: ['cardiovascular', 'chronic', 'lifestyle', 'blood-pressure']
    },
    {
        name: 'Hepatitis A',
        description: 'A viral liver infection spread through contaminated food and water. Common during monsoon season in Punjab.',
        symptoms: 'Yellow discoloration of eyes and skin, dark-colored urine, pale stools, fever, fatigue, loss of appetite, upper abdominal pain, nausea',
        nextSteps: 'Get Liver Function Test and bilirubin test. Complete bed rest required. Visit GMCH for treatment. Drink plenty of fluids and avoid oily, spicy food',
        category: 'Infectious',
        severity: 'Medium',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '15-50 days',
        recoveryTime: '2-6 weeks',
        preventionMeasures: 'Boil drinking water, wash hands before eating, avoid street food, get Hepatitis A vaccine, maintain proper hygiene',
        treatmentOptions: 'No specific treatment, body fights infection naturally. Rest, fluids, avoid alcohol, light diet, multivitamins',
        complications: 'Acute liver failure in rare cases, prolonged weakness',
        riskFactors: 'Contaminated water, poor sanitation, monsoon season, street food consumption',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 7,
        tags: ['infectious', 'viral', 'liver', 'water-borne']
    },
    {
        name: 'Malaria',
        description: 'A mosquito-borne disease caused by Plasmodium parasites. Cases increase during monsoon season in Punjab.',
        symptoms: 'Cycles of high fever with shivering, sweating, severe headache, vomiting, body ache, weakness, fever recurring every 2-3 days',
        nextSteps: 'Get rapid malaria test at nearest PHC. Free testing and treatment available under NVBDCP. Start antimalarial drugs immediately',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        incubationPeriod: '7-30 days',
        recoveryTime: '7-10 days with treatment',
        preventionMeasures: 'Use mosquito nets at night, apply mosquito repellent, wear protective clothing, eliminate stagnant water, spray insecticide',
        treatmentOptions: 'Free treatment at government hospitals with Chloroquine or Artemisinin-based therapy depending on parasite type',
        complications: 'Cerebral malaria, severe anemia, kidney failure, respiratory problems',
        riskFactors: 'Monsoon season, living near water bodies, rural areas, not using mosquito nets',
        isPublished: true,
        verifiedBy: 'NVBDCP Punjab',
        priority: 8,
        tags: ['infectious', 'mosquito-borne', 'parasitic', 'monsoon']
    },
    {
        name: 'Asthma',
        description: 'A respiratory condition where airways narrow, making breathing difficult. Common due to pollution and weather changes in Punjab.',
        symptoms: 'Shortness of breath especially at night or early morning, chest tightness, wheezing sound, coughing particularly at night, difficulty breathing during exercise',
        nextSteps: 'Visit pulmonologist for Pulmonary Function Test. Always keep rescue inhaler with you. Identify and avoid triggers like smoke, dust, cold air',
        category: 'Respiratory',
        severity: 'Medium',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        preventionMeasures: 'Avoid pollution and smoke, wear N95 mask during high pollution, keep home dust-free, avoid cold drinks in winter, regular preventive inhaler use',
        treatmentOptions: 'Preventive inhaler (Budecort), rescue inhaler (Salbutamol), nebulization during attacks, breathing exercises',
        complications: 'Severe asthma attacks, hospitalization, respiratory failure, permanent airway damage',
        riskFactors: 'Family history, allergies, pollution exposure, dust, cold weather, smoking exposure, obesity',
        isPublished: true,
        verifiedBy: 'Pulmonology Department GMCH',
        priority: 7,
        tags: ['respiratory', 'chronic', 'allergic', 'pollution']
    }
];

// Sample Resources
const sampleResources = [
    {
        name: "Government Medical College & Rajindra Hospital Patiala",
        type: "Hospital",
        category: "Government",
        city: "Patiala",
        address: "Sangrur Road, Urban Estate Phase-2, Patiala - 147001",
        contact: "0175-2212345",
        email: "gmcpatiala@punjab.gov.in",
        website: "http://www.gmchpatiala.edu.in",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["Cardiology", "Neurology", "TB & Chest", "Orthopedics", "Pediatrics", "General Surgery"],
        facilities: ["ICU", "Emergency Ward", "Blood Bank", "Pharmacy", "Laboratory", "X-Ray", "CT Scan", "Dialysis"],
        rating: { average: 4.1, count: 456 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Free treatment under Ayushman Bharat. NCD program for diabetes and hypertension available."
    },
    {
        name: "PGIMER Chandigarh",
        type: "Hospital",
        category: "Government",
        city: "Chandigarh",
        address: "Sector 12, Chandigarh - 160012",
        contact: "0172-2756565",
        email: "director@pgimer.edu.in",
        website: "http://www.pgimer.edu.in",
        operatingHours: {
            weekdays: "24 Hours - OPD 8 AM to 2 PM",
            weekends: "Emergency Only",
            emergency: true
        },
        specializations: ["Cardiology", "Neurosurgery", "Oncology", "Nephrology", "Liver Transplant", "Advanced Surgery"],
        facilities: ["ICU", "NICU", "Emergency", "Cancer Center", "Trauma Center", "Blood Bank", "Advanced Diagnostics"],
        rating: { average: 4.7, count: 2145 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Premier government medical institute. Registration fee nominal. Visit early morning to avoid crowds."
    },
    {
        name: "DMC Hospital Ludhiana",
        type: "Hospital",
        category: "Private",
        city: "Ludhiana",
        address: "Sherpur Chowk, Ludhiana - 141003",
        contact: "0161-2302620",
        email: "info@dmch.edu",
        website: "http://www.dmch.edu",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["Cardiology", "Orthopedics", "Neurology", "General Surgery", "Pediatrics"],
        facilities: ["24/7 Emergency", "ICU", "Blood Bank", "Pharmacy", "Laboratory", "Imaging Services"],
        rating: { average: 4.3, count: 890 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        accessibility: { wheelchairAccessible: true, parkingAvailable: true }
    },
    {
        name: "Civil Hospital Patiala",
        type: "Hospital",
        category: "Government",
        city: "Patiala",
        address: "Near Railway Station, Patiala - 147001",
        contact: "0175-2215123",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["General Medicine", "Emergency Care", "Pediatrics"],
        facilities: ["Emergency Ward", "OPD", "Laboratory", "Pharmacy"],
        rating: { average: 3.8, count: 234 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        accessibility: { wheelchairAccessible: true, parkingAvailable: true }
    },
    {
        name: "Apollo Clinic Mohali",
        type: "Hospital",
        category: "Private",
        city: "Mohali",
        address: "Phase 7, Mohali - 160062",
        contact: "0172-4011111",
        email: "info@apolloclinic.com",
        website: "http://www.apolloclinic.com",
        operatingHours: {
            weekdays: "9 AM to 9 PM",
            weekends: "9 AM to 6 PM",
            emergency: false
        },
        specializations: ["General Medicine", "Diagnostics", "Preventive Healthcare"],
        facilities: ["Laboratory", "Pharmacy", "Health Checkups"],
        rating: { average: 4.4, count: 567 },
        isVerified: true,
        isActive: true,
        emergencyServices: false
    }
];

// Sample Prevention Tips
const samplePrevention = [
    {
        title: "Hand Hygiene",
        description: "Wash hands with soap and water for at least 20 seconds before eating, after using restroom, and after touching surfaces in public places. Hand hygiene prevents 80% of common infections.",
        category: "Hygiene",
        targetAudience: "All Ages",
        effectiveness: "High",
        implementationCost: "Low",
        frequency: "Multiple times daily"
    },
    {
        title: "Vaccination Schedule",
        description: "Follow complete vaccination schedule for children and adults. Get annual flu vaccine, tetanus boosters every 10 years, and recommended vaccines like Hepatitis B, Typhoid, and Pneumococcal for at-risk groups.",
        category: "Vaccination",
        targetAudience: "All Ages",
        effectiveness: "Very High",
        implementationCost: "Medium"
    },
    {
        title: "Regular Exercise",
        description: "Engage in at least 150 minutes of moderate-intensity aerobic activity or 75 minutes of vigorous activity per week. Regular exercise reduces risk of heart disease, diabetes, and improves mental health.",
        category: "Lifestyle",
        targetAudience: "Adults",
        effectiveness: "High",
        implementationCost: "Low",
        frequency: "Daily"
    },
    {
        title: "Balanced Nutrition",
        description: "Eat a variety of fruits, vegetables, whole grains, and lean proteins. Limit processed foods, sugar, and salt. A balanced diet prevents chronic diseases and maintains healthy weight.",
        category: "Lifestyle",
        targetAudience: "All Ages",
        effectiveness: "High",
        implementationCost: "Medium",
        frequency: "Daily"
    },
    {
        title: "Water Purification",
        description: "Always drink boiled or filtered water. During monsoon, extra caution needed. Prevents water-borne diseases like typhoid, hepatitis, and diarrhea which are common in summer.",
        category: "Hygiene",
        targetAudience: "All Ages",
        effectiveness: "Very High",
        implementationCost: "Low",
        frequency: "Daily"
    },
    {
        title: "Mosquito Prevention",
        description: "Use mosquito nets, eliminate stagnant water, wear protective clothing during peak mosquito hours. Apply mosquito repellent. Prevents dengue, malaria, and chikungunya.",
        category: "Environment",
        targetAudience: "All Ages",
        effectiveness: "High",
        implementationCost: "Low",
        frequency: "Daily during monsoon"
    },
    {
        title: "Regular Health Checkups",
        description: "Annual health screening after age 30 including blood pressure, blood sugar, cholesterol. Early detection saves lives. Free checkups available at government PHCs under NCD program.",
        category: "Lifestyle",
        targetAudience: "Adults",
        effectiveness: "Very High",
        implementationCost: "Low to Free",
        frequency: "Annual"
    },
    {
        title: "Stress Management",
        description: "Practice meditation, yoga, or deep breathing exercises. Adequate sleep of 7-8 hours. Social connections important. Chronic stress leads to heart disease, diabetes, and mental health issues.",
        category: "Lifestyle",
        targetAudience: "Adults",
        effectiveness: "High",
        implementationCost: "Low",
        frequency: "Daily"
    }
];

// Sample Health Facts
const sampleFacts = [
    {
        title: "Hydration Importance",
        content: "Drink 8-10 glasses of water daily. Proper hydration improves digestion, skin health, and kidney function. Dehydration can cause fatigue, headaches, and reduced concentration.",
        emoji: "💧",
        category: "General Health"
    },
    {
        title: "Sleep Quality",
        content: "Adults need 7-9 hours of quality sleep. Lack of sleep increases risk of obesity, heart disease, and diabetes. Maintain regular sleep schedule for better health.",
        emoji: "😴",
        category: "Lifestyle"
    },
    {
        title: "Heart Health",
        content: "Walking 30 minutes daily reduces heart disease risk by 35%. Regular exercise strengthens heart, improves circulation, and maintains healthy blood pressure.",
        emoji: "❤️",
        category: "Cardiovascular"
    },
    {
        title: "Mental Wellness",
        content: "1 in 7 Indians face mental health issues. It's okay to seek help. Talk to family, friends, or professional counselor. Mental health is as important as physical health.",
        emoji: "🧠",
        category: "Mental Health"
    },
    {
        title: "Diabetes Prevention",
        content: "Maintaining healthy weight and regular exercise can prevent or delay Type 2 diabetes by up to 58%. Small lifestyle changes make big difference.",
        emoji: "🩺",
        category: "Chronic Disease"
    },
    {
        title: "Vaccination Benefits",
        content: "Vaccines prevent 2-3 million deaths annually worldwide. They're safe, effective, and protect you and your community. Stay updated with vaccination schedule.",
        emoji: "💉",
        category: "Prevention"
    }
];

// Sample Alerts
const sampleAlerts = [
    {
        diseaseName: "Dengue Fever",
        location: "Patiala District",
        description: "Increased dengue cases reported. Use mosquito repellent, eliminate stagnant water, and seek immediate medical attention if high fever persists for more than 2 days.",
        severity: "High",
        affectedAreas: ["Patiala City", "Urban Estate", "Rajpura"],
        reportedCases: 45,
        status: "Active"
    },
    {
        diseaseName: "Air Quality Alert",
        location: "Punjab Region",
        description: "Poor air quality due to pollution. People with asthma and respiratory conditions should limit outdoor activities. Wear N95 masks when going outside.",
        severity: "Medium",
        affectedAreas: ["Ludhiana", "Patiala", "Jalandhar", "Amritsar"],
        status: "Active"
    },
    {
        diseaseName: "Seasonal Flu",
        location: "Punjab Wide",
        description: "Seasonal flu cases increasing with weather change. Get flu vaccination, wash hands frequently, avoid crowded places if sick, and maintain respiratory hygiene.",
        severity: "Low",
        affectedAreas: ["All Punjab"],
        reportedCases: 120,
        status: "Active"
    }
];

// Sample Emergency Links
const sampleEmergencyLinks = [
    {
        label: "National Emergency Ambulance",
        phone: "108",
        website: "http://www.nhm.gov.in",
        address: "24/7 Emergency Ambulance Service - All Punjab",
        description: "Free emergency ambulance service available across Punjab. Call for medical emergencies requiring immediate transportation to hospital."
    },
    {
        label: "Patient Transport Service",
        phone: "102",
        website: "http://www.nhm.gov.in",
        address: "Free Patient Transport - Punjab",
        description: "Free non-emergency patient transport service for pregnant women and sick patients to reach nearest health facility."
    },
    {
        label: "National Health Helpline",
        phone: "1800-180-1104",
        website: "http://www.nhp.gov.in",
        address: "Central Government Health Helpline",
        description: "24/7 health helpline providing medical advice, information about government health schemes, and guidance on health emergencies."
    },
    {
        label: "Punjab Police Emergency",
        phone: "100",
        address: "Police Emergency Services - Punjab",
        description: "Emergency police assistance for any law and order situation, accidents, or emergencies requiring police intervention."
    },
    {
        label: "Mental Health Helpline",
        phone: "9152987821",
        website: "http://www.dmhp.punjab.gov.in",
        address: "DMHP Punjab - Mental Health Support",
        description: "Mental health support helpline. Professional counseling and guidance for depression, anxiety, stress, and other mental health concerns."
    }
];

// Sample Recovery Stories
const sampleRecoveryStories = [
    {
        userName: "Rajesh Kumar",
        diseaseName: "Type 2 Diabetes",
        symptoms: "Excessive thirst, frequent urination, fatigue, weight loss despite eating well",
        feelings: "I felt constantly tired and worried about my health. My energy levels were very low and I couldn't focus on work.",
        recoveryPath: "Started medication prescribed by endocrinologist, changed diet to include more vegetables and whole grains, reduced sugar completely, started walking 45 minutes daily",
        doctorConsulted: "Endocrinologist at GMCH Patiala",
        recoveryDuration: "3 months to stabilize sugar levels",
        lifestyleAtThatTime: "Sedentary job, eating lot of sweets and fried food, no exercise, high stress",
        isApproved: true
    },
    {
        userName: "Simran Kaur",
        diseaseName: "Dengue Fever",
        symptoms: "Very high fever, severe body pain, headache, pain behind eyes, low platelet count",
        feelings: "I was scared when my platelet count dropped to 35,000. The body pain was unbearable and I felt extremely weak.",
        recoveryPath: "Hospitalized for 5 days, received IV fluids, platelet transfusion, took complete rest, drank lots of coconut water and pomegranate juice",
        doctorConsulted: "Physician at Civil Hospital Patiala",
        recoveryDuration: "2 weeks",
        lifestyleAtThatTime: "Living in area with mosquito problem, not using mosquito nets regularly",
        isApproved: true
    },
    {
        userName: "Harpreet Singh",
        diseaseName: "Tuberculosis",
        symptoms: "Persistent cough for 4 weeks, coughing blood, night sweats, significant weight loss, fever",
        feelings: "I was worried and felt stigmatized. The continuous coughing was embarrassing and I felt isolated from family.",
        recoveryPath: "Started free DOTS therapy immediately, took medicines daily for 6 months without missing single dose, improved nutrition with protein-rich diet, family support was crucial",
        doctorConsulted: "DOTS Center, Primary Health Center",
        recoveryDuration: "6 months of treatment",
        lifestyleAtThatTime: "Undernourished, living in poorly ventilated room, smoking previously",
        isApproved: true
    }
];

// Seeding Function
async function seedDatabase() {
    try {
        console.log("\n🗑️  Clearing existing data...");
        
        await Disease.deleteMany({});
        await Resource.deleteMany({});
        await Prevention.deleteMany({});
        await Fact.deleteMany({});
        await Alert.deleteMany({});
        await EmergencyLink.deleteMany({});
        await RecoveryStory.deleteMany({});
        await Feedback.deleteMany({});
        await Analytics.deleteMany({});
        
        console.log("✅ Old data cleared\n");
        
        console.log("📊 Inserting new English-only data...\n");
        
        const diseases = await Disease.insertMany(sampleDiseases);
        console.log(`✅ Inserted ${diseases.length} diseases`);
        
        const resources = await Resource.insertMany(sampleResources);
        console.log(`✅ Inserted ${resources.length} healthcare resources`);
        
        const preventions = await Prevention.insertMany(samplePrevention);
        console.log(`✅ Inserted ${preventions.length} prevention tips`);
        
        const facts = await Fact.insertMany(sampleFacts);
        console.log(`✅ Inserted ${facts.length} health facts`);
        
        const alerts = await Alert.insertMany(sampleAlerts);
        console.log(`✅ Inserted ${alerts.length} health alerts`);
        
        const emergencyLinks = await EmergencyLink.insertMany(sampleEmergencyLinks);
        console.log(`✅ Inserted ${emergencyLinks.length} emergency contacts`);
        
        const stories = await RecoveryStory.insertMany(sampleRecoveryStories);
        console.log(`✅ Inserted ${stories.length} recovery stories`);
        
        // Initialize analytics
        await Analytics.create({
            totalDiseases: diseases.length,
            totalResources: resources.length,
            totalPrevention: preventions.length,
            totalFacts: facts.length,
            totalAlerts: alerts.length
        });
        console.log("✅ Analytics initialized");
        
        console.log("\n🎉 Database seeded successfully with English-only data!");
        console.log(`\n📈 Summary:`);
        console.log(`   - ${diseases.length} Diseases`);
        console.log(`   - ${resources.length} Healthcare Resources`);
        console.log(`   - ${preventions.length} Prevention Tips`);
        console.log(`   - ${facts.length} Health Facts`);
        console.log(`   - ${alerts.length} Active Alerts`);
        console.log(`   - ${emergencyLinks.length} Emergency Contacts`);
        console.log(`   - ${stories.length} Recovery Stories`);
        
        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
}

// Run seeder
seedDatabase();
