/**
 * Comprehensive Database Seeder
 * Seeds all collections with sample data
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
    .then(() => console.log("✅ Database Connected"))
    .catch(err => {
        console.log("❌ Connection Error: ", err);
        process.exit(1);
    });

// Sample Diseases - Indian Healthcare Context
const sampleDiseases = [
    {
        name: 'Dengue Fever',
        description: 'A mosquito-borne viral infection caused by dengue virus, transmitted by Aedes aegypti mosquitoes. Major concern in Punjab during monsoon season (July-October).',
        symptoms: 'High fever (104°F), severe headache, pain behind eyes, joint and muscle pain, nausea, vomiting, skin rash appearing 2-5 days after fever, mild bleeding from nose/gums',
        nextSteps: 'Visit nearest government hospital immediately, get NS1 antigen test and platelet count, drink coconut water and ORS, take paracetamol only (avoid aspirin/ibuprofen), monitor for warning signs like severe abdominal pain, persistent vomiting',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        incubationPeriod: '4-10 days',
        recoveryTime: '7-14 days',
        preventionMeasures: 'Empty coolers weekly, use mosquito nets, wear full-sleeve clothes during morning/evening, apply odomos/good knight cream, clean water tanks, spray insecticides in dark areas',
        treatmentOptions: 'No specific antiviral treatment. Supportive care: hydration (ORS, coconut water, lime juice), platelet monitoring, hospitalization if platelet count drops below 20,000',
        complications: 'Dengue hemorrhagic fever, dengue shock syndrome, internal bleeding, organ failure',
        riskFactors: 'Living near stagnant water, urban areas with poor drainage, monsoon season, previous dengue infection increases severity',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 10,
        tags: ['mosquito-borne', 'tropical', 'fever', 'monsoon', 'punjab']
    },
    {
        name: 'Type 2 Diabetes (Madhumeha)',
        description: 'Very common in Punjab due to high-carb diet (makki roti, parantha, sweets). India has 77 million diabetics - second highest in world. Body becomes resistant to insulin or doesn\'t produce enough.',
        symptoms: 'बार-बार प्यास लगना (excessive thirst), बार-बार पेशाब आना (frequent urination), भूख ज्यादा लगना, वजन कम होना, थकान, आँखों में धुंधलापन, घाव देरी से भरना',
        nextSteps: 'Visit GMCH Patiala/DMC Ludhiana for HbA1c test (₹300-500), fasting blood sugar test, consult endocrinologist, get free medicine from government hospitals under NCD program, join diabetes support group',
        category: 'Chronic',
        severity: 'High',
        affectedAgeGroup: 'Adults',
        contagious: false,
        recoveryTime: 'Lifelong management',
        preventionMeasures: 'Reduce butter/ghee intake, replace white rice with brown rice, eat rotis made of multi-grain flour, walk 30 mins after dinner, avoid excessive sweets/mithai, monitor weight, yearly HbA1c test after 30',
        treatmentOptions: 'Metformin 500mg (₹10-20/month), Glimepiride, insulin (if required), diet control by nutritionist, yoga, brisk walking, free medicines available at government hospitals',
        complications: 'दिल की बीमारी (heart disease), किडनी खराब होना (kidney failure), आँखों की रोशनी जाना (diabetic retinopathy), पैरों में नस की समस्या (neuropathy), foot infections',
        riskFactors: 'Family history (माँ-बाप को diabetes), obesity, sedentary lifestyle, age 45+, PCOS in women, high BP',
        isPublished: true,
        verifiedBy: 'NCD Program Punjab',
        priority: 10,
        tags: ['chronic', 'lifestyle', 'metabolic', 'punjab', 'NCD']
    },
    {
        name: 'Tuberculosis (TB/क्षय रोग)',
        description: 'India has world\'s highest TB burden (27% of global cases). Spread through air when patient coughs. Punjab has ~15,000 new cases yearly. Free treatment available under NTEP program.',
        symptoms: '3 हफ्ते से ज्यादा खांसी (cough >3 weeks), खून वाली खांसी, बुखार, रात में पसीना आना, वजन तेजी से कम होना, सीने में दर्द, भूख न लगना, थकान',
        nextSteps: 'Visit nearest DMC Center/Primary Health Center for FREE sputum test, get Xpert MTB/RIF test, chest X-ray (₹100-200), start DOTS therapy immediately, inform family members for screening',
        category: 'Infectious',
        severity: 'Critical',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '2-12 weeks',
        recoveryTime: '6-9 months with strict treatment',
        preventionMeasures: 'BCG vaccine at birth (mandatory), TB patients must cover mouth while coughing, ensure proper ventilation at home, nutritious diet (दूध, अंडे, दाल), avoid sharing utensils, screen family members',
        treatmentOptions: 'FREE DOTS therapy (Directly Observed Treatment Short-course) for 6-9 months - medicines: Rifampicin, Isoniazid, Pyrazinamide, Ethambutol. ₹500/month nutrition support from government',
        complications: 'Permanent lung damage, bone TB, brain TB (meningitis), MDR-TB (multi-drug resistant), death if untreated',
        riskFactors: 'HIV+, diabetes, malnutrition, smoking/tobacco, alcohol, crowded living, poverty, contact with TB patient',
        isPublished: true,
        verifiedBy: 'NTEP Punjab',
        priority: 10,
        tags: ['infectious', 'bacterial', 'respiratory', 'NTEP', 'government-program']
    },
    {
        name: 'Typhoid (मियादी बुखार)',
        description: 'Common during summer in Punjab due to contaminated water. Caused by Salmonella typhi bacteria. Spread through contaminated food/water.',
        symptoms: 'तेज बुखार (103-104°F) जो रात में बढ़ता है, सिर दर्द, कमजोरी, पेट दर्द, दस्त या कब्ज, भूख न लगना, जीभ पर सफेद परत',
        nextSteps: 'Get Widal test (₹200-300), blood culture test, visit government hospital for free treatment, drink boiled water only, take complete antibiotic course, bed rest for 2 weeks',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '6-30 days',
        recoveryTime: '2-4 weeks with treatment',
        preventionMeasures: 'Boil drinking water (especially in summer), avoid street food/golgappas, wash hands before eating, get typhoid vaccine (Typbar-TCV), eat home-cooked food, avoid ice from unknown sources',
        treatmentOptions: 'Antibiotics: Azithromycin (₹100-200), Ceftriaxone injection, plenty of fluids, easily digestible food (दलिया, खिचड़ी), paracetamol for fever',
        complications: 'Intestinal bleeding, intestinal perforation, pneumonia, kidney infection, brain infection',
        riskFactors: 'Contaminated water, street food, poor hygiene, monsoon/summer season in Punjab',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 8,
        tags: ['infectious', 'water-borne', 'summer', 'punjab']
    },
    {
        name: 'Hypertension (High BP/उच्च रक्तचाप)',
        description: 'Silent killer - 1 in 3 adults in Punjab has high BP. Rich Punjabi diet (butter, ghee, salt) and stress are major causes. Normal BP: 120/80, High BP: >140/90.',
        symptoms: 'Usually no symptoms (इसीलिए silent killer), कभी-कभी सिर दर्द, चक्कर आना, नाक से खून, सांस फूलना, धड़कन तेज होना',
        nextSteps: 'Check BP at nearest PHC/chemist (free), if >140/90, consult doctor at GMCH/DMC, get ECG, lipid profile, kidney function test, start medication immediately, lifestyle changes',
        category: 'Cardiovascular',
        severity: 'High',
        affectedAgeGroup: 'Adults',
        contagious: false,
        preventionMeasures: 'Reduce salt (नमक कम करें - 1 चम्मच/day), avoid pickles (अचार), limit ghee/butter, walk 30 mins daily, reduce stress, avoid alcohol/smoking, monthly BP checkup after 30',
        treatmentOptions: 'Amlodipine 5mg (₹20/month), Telmisartan, Atenolol - available FREE at government hospitals under NCD program, DASH diet, weight loss, regular exercise',
        complications: 'Heart attack (दिल का दौरा), stroke (brain attack/लकवा), kidney failure, heart failure, vision loss',
        riskFactors: 'Family history, obesity, high salt diet (Punjabi food), stress, age 40+, diabetes, smoking, alcohol',
        isPublished: true,
        verifiedBy: 'NCD Program Punjab',
        priority: 9,
        tags: ['cardiovascular', 'chronic', 'lifestyle', 'NCD', 'silent-killer']
    },
    {
        name: 'Hepatitis (Jaundice/पीलिया)',
        description: 'Hepatitis A & E common in Punjab, especially during monsoon. Caused by contaminated water/food. Liver gets inflamed. Very common in rural Punjab.',
        symptoms: 'आँखें और त्वचा पीली होना (yellowing), गहरे रंग का पेशाब, हल्के रंग का मल, बुखार, थकान, भूख न लगना, पेट के ऊपरी हिस्से में दर्द, जी मचलना',
        nextSteps: 'Get LFT (Liver Function Test - ₹300), bilirubin test, hepatitis profile, complete bed rest, visit GMCH for treatment, drink plenty of fluids, avoid oily/spicy food',
        category: 'Infectious',
        severity: 'Medium',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '15-50 days',
        recoveryTime: '2-6 weeks',
        preventionMeasures: 'Boil drinking water, wash hands before eating, avoid street food, get Hepatitis A & B vaccines, maintain hygiene, avoid sharing razors/needles',
        treatmentOptions: 'No specific treatment for Hep A/E - body fights it naturally. Rest, fluids, avoid alcohol completely, light diet (दलिया, मूंग दाल की खिचड़ी), multivitamins',
        complications: 'Acute liver failure (rare), chronic hepatitis (for Hep B/C), cirrhosis, prolonged weakness',
        riskFactors: 'Contaminated water, poor sanitation, monsoon season, street food, sharing needles',
        isPublished: true,
        verifiedBy: 'Punjab Health Department',
        priority: 7,
        tags: ['infectious', 'liver', 'water-borne', 'monsoon']
    },
    {
        name: 'Malaria (मलेरिया)',
        description: 'Mosquito-borne disease caused by Plasmodium parasite. Cases spike during monsoon in Punjab. Female Anopheles mosquito spreads it.',
        symptoms: 'ठंड लगकर तेज बुखार आना (shivering + high fever), पसीना आना, सिर दर्द, उल्टी, body ache, कमजोरी, हर 2-3 दिन में बुखार आना',
        nextSteps: 'Get malaria blood test (rapid test/slide test - ₹50-100), visit PHC for FREE testing and treatment under NVBDCP, start antimalarial drugs immediately, rest',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        incubationPeriod: '7-30 days',
        recoveryTime: '7-10 days with treatment',
        preventionMeasures: 'Use mosquito nets (especially at night), apply mosquito repellent cream, wear full-sleeve clothes, spray insecticide in dark corners, eliminate stagnant water',
        treatmentOptions: 'FREE treatment at government hospitals: Chloroquine (for P. vivax), Artemisinin combination therapy (for P. falciparum), complete 3-day course',
        complications: 'Cerebral malaria (brain infection), severe anemia, kidney failure, respiratory problems, death if untreated',
        riskFactors: 'Monsoon season, living near water bodies, rural areas, not using mosquito nets',
        isPublished: true,
        verifiedBy: 'NVBDCP Punjab',
        priority: 8,
        tags: ['infectious', 'mosquito-borne', 'monsoon', 'government-program']
    },
    {
        name: 'Depression & Anxiety (डिप्रेशन/मानसिक तनाव)',
        description: 'Mental health issues increasing in Punjab, especially in youth. Often ignored due to stigma. Affects 1 in 7 Indians. More common in women.',
        symptoms: 'लगातार उदासी, रोने का मन होना, interest in activities loss, नींद न आना या ज्यादा सोना, suicide thoughts, घबराहट, panic attacks, सांस फूलना, दिल तेज धड़कना',
        nextSteps: 'Visit government mental health center (DMHP), consult psychiatrist/psychologist at GMCH Patiala (OPD ₹10), call mental health helpline 9152987821 (free), don\'t be ashamed to seek help',
        category: 'Mental Health',
        severity: 'Medium',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        preventionMeasures: 'Talk to family/friends, regular exercise/yoga, meditation, adequate sleep (7-8 hrs), avoid alcohol/drugs, reduce social media, join support groups, engage in hobbies',
        treatmentOptions: 'Counseling/therapy (CBT), medications: Sertraline, Fluoxetine (₹50-100/month) - available at government hospitals, yoga, meditation, lifestyle changes',
        complications: 'Suicide, substance abuse, relationship problems, physical health decline, social isolation',
        riskFactors: 'Family history, trauma, chronic stress, unemployment, relationship issues, drug abuse (common in Punjab youth)',
        isPublished: true,
        verifiedBy: 'DMHP Punjab',
        priority: 8,
        tags: ['mental-health', 'psychological', 'DMHP', 'youth']
    },
    {
        name: 'Asthma (दमा)',
        description: 'Respiratory condition where airways narrow. Common in Punjab due to stubble burning pollution, dust, weather changes. Affects 15-20 million Indians.',
        symptoms: 'सांस फूलना, खासकर रात/सुबह, chest में कसाव, wheezing sound, खांसी (विशेषकर रात में), exercise से सांस फूलना, बदलते मौसम में ज्यादा तकलीफ',
        nextSteps: 'Visit pulmonologist, get Pulmonary Function Test (₹500-1000), keep rescue inhaler always with you, identify triggers (धुआं, धूल, ठंड), make asthma action plan',
        category: 'Respiratory',
        severity: 'Medium',
        affectedAgeGroup: 'All Ages',
        contagious: false,
        preventionMeasures: 'Avoid pollution/smoke (stubble burning season), wear N95 mask during pollution, keep home dust-free, avoid cold drinks in winter, regular inhaler use, flu vaccination',
        treatmentOptions: 'Preventive inhaler: Budecort (₹300-500), rescue inhaler: Asthalin/Levolin (₹100-150), nebulization during attacks, breathing exercises',
        complications: 'Severe asthma attacks, hospitalization, respiratory failure, permanent airway damage, frequent infections',
        riskFactors: 'Family history, allergies, pollution (stubble burning in Punjab), dust, cold weather, smoking exposure, obesity',
        isPublished: true,
        verifiedBy: 'Pulmonology Department GMCH',
        priority: 7,
        tags: ['respiratory', 'chronic', 'pollution', 'punjab']
    },
    {
        name: 'Thyroid Disorders (थायरॉइड)',
        description: 'Very common in Punjab women (1 in 10 women affected). Thyroid gland produces too much (hyperthyroid) or too little (hypothyroid) hormone.',
        symptoms: 'Hypothyroid: वजन बढ़ना, थकान, ठंड लगना, hair fall, irregular periods, depression | Hyperthyroid: वजन कम होना, घबराहट, तेज heartbeat, पसीना, hand tremors',
        nextSteps: 'Get thyroid profile test (T3, T4, TSH - ₹400-600), consult endocrinologist, ultrasound if needed, start medication (lifelong for hypothyroid), regular monitoring',
        category: 'Chronic',
        severity: 'Medium',
        affectedAgeGroup: 'Adults',
        contagious: false,
        recoveryTime: 'Lifelong management',
        preventionMeasures: 'Use iodized salt, eat foods rich in iodine (dairy, seafood), avoid excessive soy products, manage stress, regular thyroid checkup after 30 (especially women)',
        treatmentOptions: 'Hypothyroid: Thyroxine (Eltroxin 50mcg - ₹30-50/month), to be taken empty stomach | Hyperthyroid: Carbimazole, radioactive iodine, surgery if needed',
        complications: 'Heart problems, infertility, miscarriage, mental health issues, myxedema coma (severe hypothyroid)',
        riskFactors: 'Female gender, family history, age 30+, autoimmune diseases, pregnancy, iodine deficiency',
        isPublished: true,
        verifiedBy: 'Endocrinology Department',
        priority: 7,
        tags: ['chronic', 'hormonal', 'women-health', 'thyroid']
    },
    {
        name: 'COVID-19 (कोरोना वायरस)',
        description: 'Pandemic disease caused by SARS-CoV-2 virus. Still present with new variants. Vaccination and boosters important. Can spread through air droplets.',
        symptoms: 'बुखार, सूखी खांसी, थकान, गले में खराश, taste/smell loss, सांस लेने में तकलीफ, body ache, नाक बहना, दस्त',
        nextSteps: 'Get RT-PCR test (₹300-500) or RAT test (₹50), isolate immediately, monitor oxygen level with pulse oximeter, drink warm water, steam inhalation, contact doctor if oxygen <94%',
        category: 'Infectious',
        severity: 'High',
        affectedAgeGroup: 'All Ages',
        contagious: true,
        incubationPeriod: '2-14 days',
        recoveryTime: '10-14 days for mild cases',
        preventionMeasures: 'Get vaccinated (Covishield/Covaxin - free at government centers), booster dose, wear mask in crowded places, hand hygiene, maintain social distance',
        treatmentOptions: 'Mild cases: home isolation, paracetamol, vitamin C/D/Zinc, steam, rest | Severe: hospitalization, oxygen support, Remdesivir, steroids',
        complications: 'Pneumonia, acute respiratory distress, long COVID (fatigue for months), multi-organ failure, death',
        riskFactors: 'Age 60+, diabetes, hypertension, heart disease, obesity, weak immunity, unvaccinated',
        isPublished: true,
        verifiedBy: 'Punjab COVID Task Force',
        priority: 9,
        tags: ['infectious', 'viral', 'pandemic', 'covid-19']
    }
];

// Sample Resources - Punjab Healthcare Facilities
const sampleResources = [
    // Government Hospitals
    {
        name: "Govt. Medical College & Rajindra Hospital Patiala (GMCH)",
        type: "Hospital",
        category: "Government",
        city: "Patiala",
        address: "Sangrur Road, Urban Estate Phase-2, Patiala - 147001",
        contact: "0175-2212345",
        alternateContact: "0175-2220123",
        email: "gmcpatiala@punjab.gov.in",
        website: "http://www.gmchpatiala.edu.in",
        operatingHours: {
            weekdays: "24 घंटे (24 Hours)",
            weekends: "24 घंटे (24 Hours)",
            emergency: true
        },
        specializations: ["Cardiology", "Neurology", "TB & Chest", "Orthopedics", "Pediatrics", "General Surgery", "Gynecology", "Endocrinology"],
        facilities: ["ICU", "Emergency Ward", "Free Blood Bank", "Free Pharmacy", "Free Lab", "X-Ray", "CT Scan", "Dialysis", "DOTS Center (TB)"],
        rating: { average: 4.1, count: 456 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        acceptsInsurance: true,
        languages: ["English", "Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "FREE treatment under Ayushman Bharat. NCD program for diabetes/BP. DOTS center for TB."
    },
    {
        name: "PGIMER Chandigarh (पीजीआई चंडीगढ़)",
        type: "Hospital",
        category: "Government",
        city: "Chandigarh",
        address: "Sector 12, Chandigarh - 160012",
        contact: "0172-2756565",
        alternateContact: "0172-2747585",
        email: "director@pgimer.edu.in",
        website: "http://www.pgimer.edu.in",
        operatingHours: {
            weekdays: "24 Hours - OPD 8 AM-2 PM",
            weekends: "Emergency Only",
            emergency: true
        },
        specializations: ["Cardiology", "Neurosurgery", "Oncology", "Nephrology", "Liver Transplant", "Kidney Transplant", "Advanced Surgery"],
        facilities: ["ICU", "NICU", "Emergency", "Cancer Center", "Trauma Center", "Blood Bank", "Advanced Diagnostics"],
        rating: { average: 4.7, count: 2145 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        acceptsInsurance: true,
        languages: ["English", "Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "भारत का top government hospital. Registration ₹10. Very crowded - early morning jaana better."
    },
    {
        name: "DMC Hospital Ludhiana",
        type: "Hospital",
        category: "Private",
        city: "Ludhiana",
        address: "Tagore Nagar, Civil Lines, Ludhiana - 141001",
        contact: "0161-3042100",
        email: "info@dmcludhiana.com",
        website: "http://www.dmcludhiana.com",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["Cardiac Sciences", "Neurosciences", "Orthopedics", "Cancer Treatment", "IVF Center", "Pediatrics"],
        facilities: ["ICU", "NICU", "Cath Lab", "CT/MRI", "Blood Bank", "24/7 Pharmacy", "COVID Center"],
        rating: { average: 4.4, count: 789 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        acceptsInsurance: true,
        languages: ["English", "Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Punjab का best private hospital. Packages available. Insurance accepted."
    },
    {
        name: "Fortis Hospital Mohali",
        type: "Hospital",
        category: "Private",
        city: "Mohali",
        address: "Sector 62, Phase 8, SAS Nagar, Mohali - 160062",
        contact: "0172-5096000",
        email: "mohali@fortishealthcare.com",
        website: "http://www.fortishealthcare.com/mohali",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["Cardiac Surgery", "Neurosurgery", "Kidney Transplant", "Oncology", "Orthopedic Surgery"],
        facilities: ["ICU", "NICU", "Cath Lab", "CT/MRI/PET Scan", "Blood Bank", "24/7 Pharmacy"],
        rating: { average: 4.5, count: 654 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        acceptsInsurance: true,
        languages: ["English", "Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Expensive but quality care. Insurance/cashless facility available."
    },
    {
        name: "Civil Hospital Patiala",
        type: "Hospital",
        category: "Government",
        city: "Patiala",
        address: "Near Baradari Gardens, Patiala - 147001",
        contact: "0175-2213456",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["General Medicine", "Surgery", "Gynecology", "Pediatrics", "TB Treatment"],
        facilities: ["Emergency", "Free Pharmacy", "Lab", "X-Ray", "Blood Bank"],
        rating: { average: 3.8, count: 234 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        acceptsInsurance: false,
        languages: ["Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: false, parkingAvailable: true },
        specialNotes: "सब कुछ FREE. Basic treatment. Major cases GMCH भेज देते हैं."
    },
    // Pharmacies
    {
        name: "Apollo Pharmacy - Patiala",
        type: "Pharmacy",
        category: "Private",
        city: "Patiala",
        address: "Mall Road, Near Bus Stand, Patiala",
        contact: "0175-5001234",
        email: "patiala@apollopharmacy.in",
        website: "http://www.apollopharmacy.in",
        operatingHours: {
            weekdays: "8:00 AM - 10:00 PM",
            weekends: "8:00 AM - 10:00 PM",
            emergency: false
        },
        facilities: ["Prescription Medicines", "OTC Products", "Health Devices (BP monitor, Glucometer)", "Home Delivery", "Online Orders"],
        rating: { average: 4.3, count: 167 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["English", "Hindi", "Punjabi"],
        specialNotes: "App से order करो - discount milta hai. Home delivery free on ₹500+"
    },
    {
        name: "MedPlus Pharmacy - Chandigarh",
        type: "Pharmacy",
        category: "Private",
        city: "Chandigarh",
        address: "Sector 17-C, Chandigarh",
        contact: "0172-5012345",
        website: "http://www.medplusmart.com",
        operatingHours: {
            weekdays: "8:00 AM - 11:00 PM",
            weekends: "8:00 AM - 11:00 PM",
            emergency: false
        },
        facilities: ["Medicines", "Health Products", "Baby Care", "Diabetic Products", "Home Delivery"],
        rating: { average: 4.4, count: 223 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["English", "Hindi", "Punjabi"],
        specialNotes: "Membership card लो - extra 5% discount. Chronic medicines stock में रहती हैं."
    },
    {
        name: "Jan Aushadhi Kendra",
        type: "Pharmacy",
        category: "Government",
        city: "Patiala",
        address: "GMCH Campus, Patiala",
        contact: "0175-2212350",
        operatingHours: {
            weekdays: "9:00 AM - 5:00 PM",
            weekends: "Closed",
            emergency: false
        },
        facilities: ["Generic Medicines at 50-90% cheaper prices", "Chronic Disease Medicines", "Quality Assured"],
        rating: { average: 4.6, count: 89 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["Hindi", "Punjabi"],
        specialNotes: "सरकारी दवाई - बहुत सस्ती! Same quality, different brand. Diabetes/BP medicines यहाँ लो."
    },
    // Ambulance Services
    {
        name: "108 Ambulance Service (FREE)",
        type: "Ambulance",
        category: "Government",
        city: "Punjab-wide",
        address: "Emergency Service - पंजाब भर में",
        contact: "108",
        operatingHours: {
            weekdays: "24 घंटे",
            weekends: "24 घंटे",
            emergency: true
        },
        facilities: ["Emergency Response", "Basic Life Support", "Patient Transport", "बिल्कुल FREE सेवा", "Oxygen Support"],
        rating: { average: 4.0, count: 1243 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Hindi", "Punjabi", "English"],
        specialNotes: "बिल्कुल FREE! 10-15 मिनट में पहुँच जाती है. Emergency में तुरंत call करें."
    },
    {
        name: "102 Ambulance Service (FREE)",
        type: "Ambulance",
        category: "Government",
        city: "Punjab-wide",
        address: "Non-Emergency Patient Transport",
        contact: "102",
        operatingHours: {
            weekdays: "24 घंटे",
            weekends: "24 घंटे",
            emergency: false
        },
        facilities: ["Non-Emergency Transport", "Pregnant Women", "Infants", "FREE Service"],
        rating: { average: 4.2, count: 567 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["Hindi", "Punjabi"],
        specialNotes: "गर्भवती महिलाओं के लिए. Hospital जाने के लिए FREE ambulance."
    },
    // Blood Banks
    {
        name: "Red Cross Blood Bank Patiala",
        type: "Blood Bank",
        category: "NGO",
        city: "Patiala",
        address: "Near Civil Hospital, Patiala",
        contact: "0175-2214567",
        email: "redcross.patiala@gmail.com",
        operatingHours: {
            weekdays: "9:00 AM - 5:00 PM",
            weekends: "9:00 AM - 2:00 PM",
            emergency: true
        },
        facilities: ["Blood Donation", "All Blood Groups", "Emergency Supply", "FREE for donors", "Blood Testing"],
        rating: { average: 4.5, count: 178 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Hindi", "Punjabi", "English"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Blood donate करो - life save होती है. Emergency में तुरंत blood मिलता है."
    },
    {
        name: "GMCH Blood Bank",
        type: "Blood Bank",
        category: "Government",
        city: "Patiala",
        address: "Govt Medical College, Patiala",
        contact: "0175-2212388",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        facilities: ["24/7 Blood Bank", "All Blood Groups", "Component Separation", "Plasma", "FREE for admitted patients"],
        rating: { average: 4.3, count: 234 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Hindi", "Punjabi", "English"],
        specialNotes: "GMCH में admit हो तो FREE. Emergency में 24 घंटे available."
    },
    // Diagnostic Centers
    {
        name: "Dr. Lal PathLabs Patiala",
        type: "Laboratory",
        category: "Private",
        city: "Patiala",
        address: "Leela Bhawan Road, Patiala",
        contact: "0175-2345678",
        email: "patiala@lalpathlabs.com",
        website: "http://www.lalpathlabs.com",
        operatingHours: {
            weekdays: "7:00 AM - 7:00 PM",
            weekends: "7:00 AM - 2:00 PM",
            emergency: false
        },
        facilities: ["Blood Tests", "X-Ray", "ECG", "Ultrasound", "Home Sample Collection (₹50)", "Online Reports"],
        rating: { average: 4.4, count: 567 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["Hindi", "Punjabi", "English"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "Online report same day. HbA1c ₹400, Lipid Profile ₹600. Packages available."
    },
    {
        name: "SRL Diagnostics Chandigarh",
        type: "Laboratory",
        category: "Private",
        city: "Chandigarh",
        address: "Sector 34-A, Chandigarh",
        contact: "0172-4617000",
        website: "http://www.srlworld.com",
        operatingHours: {
            weekdays: "6:30 AM - 8:00 PM",
            weekends: "6:30 AM - 2:00 PM",
            emergency: false
        },
        facilities: ["Complete Blood Tests", "CT Scan", "MRI", "PET Scan", "Home Collection", "COVID Testing"],
        rating: { average: 4.5, count: 789 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["English", "Hindi", "Punjabi"],
        specialNotes: "Advanced tests available. Senior citizen discount 10%. Online booking discount 20%."
    },
    // Mental Health Centers
    {
        name: "Government Mental Health Centre (DMHP)",
        type: "Mental Health Center",
        category: "Government",
        city: "Patiala",
        address: "GMCH Patiala Campus",
        contact: "0175-2212399",
        operatingHours: {
            weekdays: "9:00 AM - 2:00 PM",
            weekends: "Closed",
            emergency: false
        },
        specializations: ["Depression & Anxiety", "De-addiction (Nasha Mukti)", "Counseling", "Child Psychology"],
        facilities: ["FREE Consultation", "FREE Medicines", "Individual Counseling", "Group Therapy"],
        rating: { average: 4.2, count: 145 },
        isVerified: true,
        isActive: true,
        emergencyServices: false,
        languages: ["Hindi", "Punjabi"],
        accessibility: { wheelchairAccessible: true, parkingAvailable: true },
        specialNotes: "सब कुछ FREE. डॉक्टर fee ₹10. Medicines FREE. किसी को बताना जरूरी नहीं - confidential."
    },
    {
        name: "Vandana De-addiction & Rehab Centre",
        type: "Mental Health Center",
        category: "NGO",
        city: "Amritsar",
        address: "GT Road, Amritsar",
        contact: "0183-2234567",
        operatingHours: {
            weekdays: "24 Hours (Inpatient)",
            weekends: "24 Hours",
            emergency: true
        },
        specializations: ["Drug De-addiction (Chitta/Smack)", "Alcohol De-addiction", "Rehabilitation"],
        facilities: ["Inpatient Ward", "Detox Program", "Counseling", "Family Support", "Affordable (₹15,000-30,000/month)"],
        rating: { average: 4.6, count: 234 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Punjabi", "Hindi"],
        specialNotes: "Punjab drug problem के लिए best. 3-6 month program. Family counseling bhi hoti hai."
    },
    // Helplines
    {
        name: "National Health Helpline (राष्ट्रीय स्वास्थ्य हेल्पलाइन)",
        type: "Helpline",
        category: "Government",
        city: "India-wide",
        address: "Toll-Free Service - बिल्कुल FREE",
        contact: "1800-180-1104",
        operatingHours: {
            weekdays: "24 घंटे",
            weekends: "24 घंटे",
            emergency: true
        },
        facilities: ["Health Information", "Emergency Guidance", "Doctor Consultation", "Ambulance Info", "बिल्कुल FREE"],
        rating: { average: 4.1, count: 890 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Hindi", "Punjabi", "English", "Tamil", "Telugu", "Bengali"],
        specialNotes: "Koi bhi health query पूछो - FREE guidance milegi. 24 घंटे available."
    },
    {
        name: "Vandrevala Foundation Mental Health Helpline",
        type: "Helpline",
        category: "NGO",
        city: "India-wide",
        address: "24x7 FREE & Confidential",
        contact: "9152987821",
        operatingHours: {
            weekdays: "24 घंटे",
            weekends: "24 घंटे",
            emergency: true
        },
        facilities: ["Depression Support", "Suicide Prevention", "Crisis Counseling", "FREE & Confidential", "Professional Counselors"],
        rating: { average: 4.8, count: 456 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Hindi", "Punjabi", "English"],
        specialNotes: "Suicide thoughts हों तो तुरंत call करो. Confidential - kisi ko pata नहीं चलेगा."
    },
    {
        name: "COVID-19 Punjab Helpline",
        type: "Helpline",
        category: "Government",
        city: "Punjab",
        address: "Punjab COVID Task Force",
        contact: "104",
        operatingHours: {
            weekdays: "24 Hours",
            weekends: "24 Hours",
            emergency: true
        },
        facilities: ["COVID Testing Info", "Hospital Bed Availability", "Oxygen Cylinder", "Medicine Info", "Vaccination Info"],
        rating: { average: 4.3, count: 345 },
        isVerified: true,
        isActive: true,
        emergencyServices: true,
        languages: ["Punjabi", "Hindi", "English"],
        specialNotes: "COVID से related koi bhi query - testing, bed, oxygen, medicine."
    }
];

// Sample Prevention Tips - Punjab Context
const samplePrevention = [
    {
        title: "डेंगू से बचाव - कूलर और गमलों का पानी साप्ताहिक बदलें",
        category: "Environment",
        description: "मानसून में हर हफ्ते कूलर का पानी बदलें, गमलों में पानी जमा न होने दें, पुराने टायर और डिब्बे हटा दें। सुबह-शाम ओडोमोस क्रीम लगाएं और फुल स्लीव कपड़े पहनें। मच्छर डेंगू फैलाते हैं - रोकथाम ही बचाव है।",
        iconType: "spray"
    },
    {
        title: "डायबिटीज से बचें - पंजाबी खाने में संतुलन रखें",
        category: "Lifestyle",
        description: "रोजाना मक्खन-घी का इस्तेमाल कम करें (1-2 चम्मच से ज्यादा नहीं), सफेद चावल की जगह ब्राउन राइस खाएं, मल्टीग्रेन आटे की रोटी खाएं। रात के खाने के 30 मिनट बाद वॉक जरूर करें। 30 साल के बाद साल में एक बार HbA1c टेस्ट जरूर करवाएं। Punjab में diabetes बहुत common है - awareness जरूरी है।",
        iconType: "exercise"
    },
    {
        title: "TB (क्षय रोग) से बचाव - 3 हफ्ते से ज्यादा खांसी हो तो जांच करवाएं",
        category: "Hygiene",
        description: "अगर 3 हफ्ते से ज्यादा खांसी है तो नजदीकी PHC पर FREE sputum test करवाएं। TB मरीज मुंह ढककर खांसें और घर में अच्छी हवा आने दें। पौष्टिक खाना (दूध, अंडे, दाल) जरूर खाएं। परिवार के सभी लोग screening करवाएं। DOTS दवाई पूरी खाएं - 6 महीने भी miss न करें।",
        iconType: "mask"
    },
    {
        title: "हाई BP से बचें - नमक और अचार कम करें",
        category: "Lifestyle",
        description: "रोज़ का नमक 1 चम्मच से ज्यादा न हो, अचार कम खाएं, घी-मक्खन limited रखें। 30 साल के बाद महीने में एक बार BP जरूर check करें (PHC पर FREE या chemist पर)। Normal BP: 120/80, अगर 140/90 से ज्यादा हो तो तुरंत डॉक्टर से मिलें। High BP 'silent killer' है - symptoms नहीं दिखते।",
        iconType: "heart"
    },
    {
        title: "गर्मी में टाइफाइड से बचाव - पानी उबालकर पियें",
        category: "Hygiene",
        description: "गर्मी के मौसम में पानी हमेशा उबालकर पियें, गोलगप्पे-चाट से बचें, बाहर की ice से बनी चीज़ें न खाएं। खाना खाने से पहले साबुन से हाथ धोएं। Typbar-TCV vaccine लगवाएं (₹1500)। Punjab में गर्मियों में typhoid बहुत common है।",
        iconType: "hand-wash"
    },
    {
        title: "Pollution से बचाव - Stubble Burning सीजन में N95 Mask",
        category: "Environment",
        description: "October-November में जब stubble burning होती है तो बाहर जाते समय N95 mask जरूर पहनें (especially asthma/BP/heart patients)। घर में air purifier use करें या तुलसी के पौधे लगाएं। सुबह 6-7 बजे exercise न करें - pollution ज्यादा होता है। शाम को indoor exercise बेहतर है।",
        iconType: "lungs"
    },
    {
        title: "मानसिक स्वास्थ्य - डिप्रेशन को ignore न करें",
        category: "Lifestyle",
        description: "लगातार उदासी या suicide thoughts आएं तो mental health helpline 9152987821 पर call करें या GMCH के mental health center जाएं (सब FREE है)। Depression कोई कमजोरी नहीं - ये बीमारी है और ठीक हो सकती है। Family/दोस्तों से बात करें, yoga करें, social media कम use करें। Punjab youth में depression बढ़ रहा है - जागरूकता जरूरी है।",
        iconType: "meditation"
    },
    {
        title: "FREE टीकाकरण - बच्चों के लिए जरूरी vaccines",
        category: "Vaccination",
        description: "सभी government hospitals/PHC पर बच्चों के लिए FREE vaccines मिलते हैं - BCG (TB), Polio, DPT, Measles, Hepatitis B। Adults को Hepatitis A, Typhoid, और COVID booster dose लेनी चाहिए। 60+ age में flu vaccine जरूर लें (₹500-1000)। Vaccination chart follow करें - बच्चों की जान बचाता है।",
        iconType: "syringe"
    },
    {
        title: "NCD Program - Free दवाई और check-up (Diabetes/BP)",
        category: "Lifestyle",
        description: "अगर आपको diabetes या high BP है तो नजदीकी government hospital में NCD program में register करें - FREE medicines (Metformin, Amlodipine), FREE blood sugar/BP monitoring, FREE diet counseling। Punjab government की ये scheme बहुत अच्छी है - ₹500-1000/month बचता है। GMCH/Civil Hospital में registration करवाएं।",
        iconType: "checkup"
    },
    {
        title: "Hepatitis (Jaundice) से बचाव - गर्मी में सावधानी",
        category: "Hygiene",
        description: "गर्मियों में पानी उबालकर पियें, बाहर का खाना avoid करें, हाथ धोकर खाना खाएं। Hepatitis A और B के vaccine लगवाएं (combined ₹2000-3000 for lifetime protection)। Barber shop में नई blade का इस्तेमाल करवाएं। Sharing needles/razors से hepatitis फैलता है।",
        iconType: "hand-wash"
    },
    {
        title: "महिलाओं के लिए - Thyroid जांच जरूरी",
        category: "Lifestyle",
        description: "Punjab की हर 10 में से 1 महिला को thyroid problem है। 30 साल के बाद thyroid profile test (₹400-600) जरूर करवाएं। Symptoms: वजन बढ़ना, थकान, hair fall, irregular periods। Iodized salt use करें, dairy products खाएं। Early detection से treatment आसान है।",
        iconType: "checkup"
    },
    {
        title: "COVID-19 Booster - बुजुर्गों के लिए जरूरी",
        category: "Vaccination",
        description: "60+ age और chronic disease (diabetes/BP/heart) वालों को COVID booster dose जरूर लगवाएं - नजदीकी PHC/government hospital में FREE। भीड़ वाली जगह पर mask पहनें। Hand sanitizer साथ रखें। New variants आ रहे हैं - सावधानी जरूरी है।",
        iconType: "mask"
    }
];

// Sample Health Facts
const sampleFacts = [
    {
        title: "Hand Washing Effectiveness",
        content: "Washing hands with soap and water for 20 seconds can reduce respiratory infections by 16-21%.",
        category: "Hygiene",
        source: "WHO"
    },
    {
        title: "Exercise and Disease Prevention",
        content: "Regular physical activity can reduce the risk of heart disease, stroke, and diabetes by up to 35%.",
        category: "Lifestyle",
        source: "CDC"
    },
    {
        title: "TB Burden in India",
        content: "India has the highest burden of tuberculosis in the world, accounting for about 27% of global TB cases.",
        category: "Disease Facts",
        source: "WHO"
    },
    {
        title: "Mental Health Statistics",
        content: "Mental health conditions affect 1 in 4 people worldwide at some point in their lives.",
        category: "Mental Health",
        source: "WHO"
    },
    {
        title: "Hydration Benefits",
        content: "Drinking 8 glasses of water daily helps maintain body functions, improves skin health, and aids digestion.",
        category: "Nutrition",
        source: "Health Guidelines"
    },
    {
        title: "Sleep and Health",
        content: "Getting 7-9 hours of quality sleep each night is essential for immune function and overall health.",
        category: "Sleep",
        source: "Sleep Foundation"
    },
    {
        title: "Vaccination Impact",
        content: "Vaccination prevents 2-3 million deaths every year worldwide from diseases like measles, polio, and tetanus.",
        category: "Prevention",
        source: "WHO"
    },
    {
        title: "Healthy Weight Benefits",
        content: "Maintaining a healthy BMI (18.5-24.9) can significantly reduce the risk of chronic diseases like diabetes and heart disease.",
        category: "Wellness",
        source: "Medical Research"
    }
];

// Sample Alerts - Punjab Current Health Alerts
const sampleAlerts = [
    {
        diseaseName: "Dengue Fever (डेंगू)",
        location: "पूरे पंजाब में",
        description: "⚠️ मानसून में dengue cases बढ़ रहे हैं। हर हफ्ते कूलर का पानी बदलें, गमलों में पानी जमा न करें। सुबह-शाम ओडोमोस लगाएं। बुखार होने पर तुरंत NS1 test करवाएं। Platelet count monitor करें। Paracetamol के अलावा कोई दवाई न लें। Nearest government hospital में FREE testing & treatment available है। Emergency: Call 108",
        severity: "High"
    },
    {
        diseaseName: "Stubble Burning Air Pollution",
        location: "Punjab - Oct-Nov",
        description: "🚨 CRITICAL: अक्टूबर-नवम्बर में parali जलाने से AQI 400+ तक पहुंच जाता है। Asthma, BP, heart, diabetes patients को खास सावधानी चाहिए। N95 mask जरूर पहनें। सुबह की सैर avoid करें (pollution peak होता है)। बच्चों और बुजुर्गों को जितना हो सके indoor रखें। Inhaler साथ रखें। Oxygen level 94% से कम हो तो hospital जाएं।",
        severity: "Critical"
    },
    {
        diseaseName: "Typhoid (मियादी बुखार)",
        location: "Punjab - गर्मी का मौसम",
        description: "🌡️ गर्मियों में (May-September) typhoid cases बढ़ते हैं। पानी उबालकर पियें, बाहर का खाना avoid करें, गोलगप्पे न खाएं। बुखार 2-3 दिन से ज्यादा हो तो Widal test (₹200) करवाएं। Free treatment government hospitals में available। Typbar vaccine (₹1500) लगवा लें - 3-5 साल की protection मिलती है।",
        severity: "Medium"
    },
    {
        diseaseName: "Mental Health Crisis - Youth",
        location: "Punjab Youth",
        description: "⚠️ Punjab में youth suicide rate बढ़ रहा है (especially students & drug users)। Depression, anxiety को ignore न करें। FREE help available: Mental Health Helpline 9152987821 (24x7), GMCH Mental Health Center (FREE consultation & medicines)। परिवार से बात करें, अकेले problem face न करें। Depression ठीक हो सकती है - help लेना कोई शर्म की बात नहीं।",
        severity: "High"
    },
    {
        diseaseName: "COVID-19 New Variants",
        location: "India-wide including Punjab",
        description: "ℹ️ COVID के new variants आ रहे हैं। 60+ age और chronic disease (diabetes/BP) वालों को booster dose जरूर लगवाएं (FREE at govt centers)। भीड़ में mask पहनें। 3+ दिन बुखार हो तो RAT test करें (₹50)। घर पर isolation, steam inhalation, warm water पियें। Oxygen level <94% हो तो तुरंत hospital जाएं। Helpline: 104",
        severity: "Medium"
    }
];

// Sample Emergency Links
const sampleEmergencyLinks = [
    {
        label: "Emergency Medical Services",
        phone: "102",
        website: "",
        address: "Nationwide Emergency Service",
        order: 1
    },
    {
        label: "Ambulance Service",
        phone: "108",
        website: "",
        address: "Free Emergency Ambulance",
        order: 2
    },
    {
        label: "National Helpline",
        phone: "1800-180-1104",
        website: "",
        address: "Health Information Helpline",
        order: 3
    },
    {
        label: "Poison Control",
        phone: "1075",
        website: "",
        address: "24/7 Poison Helpline",
        order: 4
    },
    {
        label: "Mental Health Helpline",
        phone: "9152987821",
        website: "",
        address: "Crisis Counseling Support",
        order: 5
    }
];

// Sample Recovery Stories - Real Punjab Patient Experiences
const sampleRecoveryStories = [
    {
        userName: "Gurpreet Singh Sandhu",
        age: 48,
        city: "Patiala",
        diseaseName: "Type 2 Diabetes (मधुमेह)",
        diagnosisDate: new Date('2022-03-15'),
        recoveryDuration: "1.5 साल",
        symptoms: "बहुत प्यास लगना, बार-बार पेशाब, 18 kg वजन कम होना, आँखों में धुंधलापन, थकान",
        feelings: "Initially बहुत डर लग रहा था। सोचता था अब तो life खराब हो गई। परिवार में पहले से 3 लोग diabetes से हैं, सबको देखा था।",
        recoveryPath: "GMCH Patiala के NCD program में register किया। FREE medicines ली। Roti में makki-wheat mix की बजाय multi-grain लिया। Butter-ghee बिल्कुल कम कर दिया। रोज शाम को 4 km walk।",
        story: "मैं truck driver हूँ। 2022 में suddenly weight loss हुई और बहुत कमजोरी feel हुई। GMCH में HbA1c 11.2 आया था। Doctor ने डराया कि kidney खराब हो सकती है। फिर मैंने decide किया change लाना है। NCD program में register किया - FREE Metformin tablets मिलती हैं। Parantha-butter छोड़ दिया, अब सुबह दलिया खाता हूँ। रोज 30 min walk करता हूँ। 6 महीने में 12 kg weight कम हुआ। अब HbA1c 6.8 है। BP भी normal हो गया। Government hospital की NCD scheme बहुत अच्छी है - हर महीने ₹500-700 बचते हैं medicines में। Message: Diabetes से डरो मत, lifestyle change करो। Punjab के लोग बहुत butter-ghee खाते हैं - control जरूरी है।",
        treatmentDetails: "Metformin 500mg सुबह-शाम (FREE from GMCH NCD program), Monthly HbA1c check, Diet: दलिया, brown rice, रोटी without butter, Walk 30-40 min daily"
    },
    {
        userName: "Simran Kaur",
        age: 26,
        city: "Ludhiana",
        diseaseName: "Depression & Anxiety (डिप्रेशन)",
        diagnosisDate: new Date('2023-02-10'),
        recoveryDuration: "10 महीने",
        symptoms: "रोज रोना आना, suicide thoughts, नींद नहीं आती, कुछ अच्छा नहीं लगता, panic attacks",
        feelings: "लगता था मैं पागल हो रही हूँ। Family को बताने में शर्म आती थी - सोचेंगे कमजोर है। Social media पर sabki perfect life देखकर और बुरा लगता था।",
        recoveryPath: "GMCH के mental health center गई (OPD ₹10), Psychiatrist से counseling ली, Medicine start की। Family को बताया - वो support करने लगे। Social media almost band कर दिया। Yoga class join की।",
        story: "मेरी breakup हुई थी और job भी नहीं लग रही थी। धीरे-धीरे depression में चली गई। Suicide thoughts आने लगे। Fir ek friend ne helpline number 9152987821 दिया। वहां से mental health center का address मिला। GMCH Patiala गई तो वहां सब FREE था - consultation, medicines, counseling। Doctor बहुत supportive थे, medicine (Fluoxetine) दी और weekly counseling start हुई। 2-3 महीने में फर्क feel होने लगा। अब 10 महीने हो गए, main बहुत बेहतर हूँ। Job भी लग गई। Medicine अभी चल रही है। Message to Punjab youth: Depression कोई कमजोरी नहीं है, ये बीमारी है। Help लेना शर्म की बात नहीं। Government hospitals में FREE treatment है - जरूर जाओ। Stigma की tension मत लो। ",
        treatmentDetails: "Fluoxetine 20mg (FREE from GMCH), Weekly CBT sessions (FREE), Daily yoga 20 min, Social media limit (1 hr/day), Support group meetings"
    },
    {
        userName: "Baljinder Singh",
        age: 55,
        city: "Moga",
        diseaseName: "Tuberculosis (TB/क्षय रोग)",
        diagnosisDate: new Date('2022-08-05'),
        recoveryDuration: "9 महीने",
        symptoms: "2 महीने से खांसी, खून आना, रात को पसीना, 15 kg वजन कम, बुखार",
        feelings: "बहुत डर लग रहा था - TB तो बहुत serious होती है। परिवार को tension थी कि उन्हें भी तो नहीं हो जाएगी। कुछ लोग door-window बंद करने लगे जब पता चला।",
        recoveryPath: "Primary Health Center पर FREE sputum test हुई। TB confirm हुई। फिर DOTS center में register किया। 9 महीने तक रोज tablet खाई - एक भी dose miss नहीं की। Isolation में रहा 2 महीने। Nutritious diet - दूध, अंडे, दाल, फल। परिवार को भी test करवाया।",
        story: "मैं किसान हूँ। 2 महीने से खांसी थी, मैं टाल रहा था। फिर खून आने लगा तो PHC गया। वहां FREE में sputum test हुई और TB confirm हो गई। मुझे तो झटका लग गया। लेकिन health worker ne बहुत अच्छे से समझाया कि ये पूरी तरह ठीक हो जाती है, बस दवाई regularly खानी है। NTEP program के under सब FREE था - medicines, X-ray, tests, nutrition support (₹500/month)। मैंने 9 महीने तक एक भी dose miss नहीं की। 2 महीने तक alag room में रहा। अब पूरी तरह ठीक हूँ, खेती फिर से कर रहा हूँ। Message: TB से डरो मत। Ye पूरी तरह ठीक होती है। 3 हफ्ते से ज्यादा खांसी हो तो test जरूर करवाओ। Treatment complete करना बहुत जरूरी - बीच में मत छोड़ो। Sab FREE hai government में।",
        treatmentDetails: "9-month DOTS regimen (FREE): Rifampicin, Isoniazid, Pyrazinamide, Ethambutol. Weekly supervision at DOTS center. Nutrition support ₹500/month. Family screening done. Now fully cured."
    },
    {
        userName: "Jaspreet Kaur",
        age: 34,
        city: "Patiala",
        diseaseName: "Dengue Fever (डेंगू)",
        diagnosisDate: new Date('2023-09-15'),
        recoveryDuration: "2 हफ्ते",
        symptoms: "104°F बुखार, बहुत तेज body pain (हड्डियां टूटने जैसा दर्द), आँखों के पीछे pain, उल्टी, skin पर लाल चकत्ते",
        feelings: "बुखार इतना तेज था कि लग रहा था मर जाऊंगी। Body में इतना pain कभी feel नहीं किया था। डर लग रहा था platelet count गिर रही थी।",
        recoveryPath: "GMCH emergency में admit हुई। Platelet count daily check होती थी। Coconut water, ORS बहुत पिया। Paracetamol के अलावा कोई medicine नहीं ली। 5 दिन hospital में रही। Home isolation फिर 1 हफ्ता।",
        story: "September 2023 में मुझे तेज बुखार आया। मैंने सोचा viral है, 2 दिन Combiflam ले ली (mistake!)। तीसरे दिन बुखार 104 हो गया और body pain असहनीय था। GMCH गई तो NS1 test positive आया - Dengue। Platelet count 85,000 थी (normal 1.5-4 lakh होती है)। Admit कर लिया। Doctor ने कहा Aspirin/Combiflam bilkul mat lo - bleeding हो सकती है। सिर्फ Paracetamol। मैं रोज coconut water, ORS, nimbu pani पीती रही। Platelet count daily check होती थी - 4th day 45,000 तक गिरी, फिर बढ़ने लगी। 5वें दिन discharge हुई। 1 हफ्ता home rest किया। अब पूरी तरह ठीक हूँ। Message: Monsoon में बहुत सावधानी - कूलर का पानी हफ्ते में बदलो, mosquito repellent लगाओ। Dengue में Aspirin/Combiflam mat lo - sirf Paracetamol. Platelet बहुत कम हो तो papaya leaf juice helpful है। Government hospital में treatment FREE है।",
        treatmentDetails: "5 days hospital admission (FREE at GMCH), Daily platelet monitoring, IV fluids, Paracetamol 650mg, Coconut water 5-6 glasses/day, ORS, Complete bed rest for 2 weeks"
    },
    {
        userName: "Kuldeep Singh",
        age: 29,
        city: "Jalandhar",
        diseaseName: "Drug De-addiction (नशा मुक्ति - Chitta)",
        diagnosisDate: new Date('2022-11-01'),
        recoveryDuration: "6 महीने + ongoing",
        symptoms: "Chitta (heroin) addiction, withdrawal में body pain, anxiety, depression, family से door होना, job छूट गई",
        feelings: "Life बर्बाद हो गई थी। Family disappointed थी। खुद से नफरत होती थी। लगता था अब बच नहीं सकता।",
        recoveryPath: "Vandana De-addiction Center Amritsar में 6 महीने admit रहा। Detox phase बहुत painful था। Counseling daily होती थी। Family therapy भी हुई। Ab outpatient follow-up चल रहा है। NA (Narcotics Anonymous) meetings attend करता हूँ।",
        story: "मैं 22 साल की उम्र में chitta (synthetic heroin) में फंस गया। दोस्तों के साथ 'एक बार try करते हैं' से शुरू हुआ। 5 साल तक addiction रहा। घर से चोरी, झूठ, family से लड़ाई, job चली गई। 2022 में papa ne zabardasti Vandana Rehab center admit करवा दिया। Pehle 2 hafte bahut bure gaye - withdrawal symptoms (body pain, anxiety, vomiting). Par counselors ne bahut support kiya. 6 mahine ka program complete kiya. Family therapy se ghar wale bhi understand karne lage. Ab 1.5 saal clean hu. Fir se job mil gayi. Weekly NA meetings jata hun. Purane dost se door rahta hun. Message to Punjab youth: Drugs se dur raho - ek baar try mat karo. Addiction ek disease hai, shame ki baat nahi. Help available hai - Govt rehab centers, helplines. Family support bahut zaroori hai. Recovery possible hai - maine kiya, tum bhi kar sakte ho. Punjab drug problem se bahut suffer kar raha hai - awareness zaroori hai.",
        treatmentDetails: "6-month inpatient program at Vandana Rehab (₹20,000 total - affordable), Detox phase with medical support, Daily counseling, Group therapy, Family therapy, Post-rehab: Weekly NA meetings, Monthly psychiatrist follow-up, Staying away from triggers"
    }
];

// Seed Database Function
async function seedDatabase() {
    try {
        console.log('\n🌱 Starting Database Seeding Process...\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Disease.deleteMany({});
        await Resource.deleteMany({});
        await Prevention.deleteMany({});
        await Fact.deleteMany({});
        await Alert.deleteMany({});
        await EmergencyLink.deleteMany({});
        await RecoveryStory.deleteMany({});
        console.log('✅ Existing data cleared\n');

        // Seed Diseases
        console.log('📋 Seeding diseases...');
        const diseases = await Disease.insertMany(sampleDiseases);
        console.log(`✅ Added ${diseases.length} diseases`);

        // Seed Resources
        console.log('🏥 Seeding healthcare resources...');
        const resources = await Resource.insertMany(sampleResources);
        console.log(`✅ Added ${resources.length} resources`);

        // Seed Prevention Tips
        console.log('💡 Seeding prevention tips...');
        const prevention = await Prevention.insertMany(samplePrevention);
        console.log(`✅ Added ${prevention.length} prevention tips`);

        // Seed Health Facts
        console.log('📚 Seeding health facts...');
        const facts = await Fact.insertMany(sampleFacts);
        console.log(`✅ Added ${facts.length} health facts`);

        // Seed Alerts
        console.log('🚨 Seeding health alerts...');
        const alerts = await Alert.insertMany(sampleAlerts);
        console.log(`✅ Added ${alerts.length} health alerts`);

        // Seed Emergency Links
        console.log('📞 Seeding emergency links...');
        const emergencyLinks = await EmergencyLink.insertMany(sampleEmergencyLinks);
        console.log(`✅ Added ${emergencyLinks.length} emergency links`);

        // Seed Recovery Stories
        console.log('💪 Seeding recovery stories...');
        const stories = await RecoveryStory.insertMany(sampleRecoveryStories);
        console.log(`✅ Added ${stories.length} recovery stories`);

        // Initialize Today's Analytics
        console.log('📊 Initializing analytics...');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await Analytics.findOneAndUpdate(
            { date: today },
            { date: today },
            { upsert: true, new: true }
        );
        console.log('✅ Analytics initialized');

        // Display Summary
        console.log('\n═══════════════════════════════════════════');
        console.log('📊 DATABASE SEEDING COMPLETE');
        console.log('═══════════════════════════════════════════');
        console.log(`✅ Diseases:        ${diseases.length}`);
        console.log(`✅ Resources:       ${resources.length}`);
        console.log(`✅ Prevention Tips: ${prevention.length}`);
        console.log(`✅ Health Facts:    ${facts.length}`);
        console.log(`✅ Health Alerts:   ${alerts.length}`);
        console.log(`✅ Emergency Links: ${emergencyLinks.length}`);
        console.log(`✅ Recovery Stories: ${stories.length}`);
        console.log('═══════════════════════════════════════════');
        
        // Display breakdown
        console.log('\n📋 Disease Categories:');
        const diseaseCategories = await Disease.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        diseaseCategories.forEach(cat => {
            console.log(`   ${cat._id}: ${cat.count}`);
        });

        console.log('\n🏥 Resource Types:');
        const resourceTypes = await Resource.aggregate([
            { $group: { _id: "$type", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        resourceTypes.forEach(type => {
            console.log(`   ${type._id}: ${type.count}`);
        });

        console.log('\n🌍 Cities Covered:');
        const cities = await Resource.aggregate([
            { $group: { _id: "$city", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        cities.forEach(city => {
            console.log(`   ${city._id}: ${city.count}`);
        });

        console.log('\n✨ Database ready for use!');
        console.log('🌐 Start the server with: npm start');
        console.log('🌐 Visit: http://localhost:3000\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Seeding Error:', error);
        process.exit(1);
    }
}

// Run seeder
seedDatabase();
