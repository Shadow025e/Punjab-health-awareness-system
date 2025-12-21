/**
 * Validation Schemas
 * Input validation schemas using simple validation logic
 */

const { isValidEmail, isValidPhone } = require('../utils/helpers');

/**
 * Validate disease data
 */
const validateDisease = (data) => {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 3) {
        errors.push('Disease name must be at least 3 characters');
    }
    
    if (!data.description || data.description.trim().length < 20) {
        errors.push('Description must be at least 20 characters');
    }
    
    if (!data.symptoms || data.symptoms.trim().length < 10) {
        errors.push('Symptoms must be at least 10 characters');
    }
    
    if (!data.nextSteps || data.nextSteps.trim().length < 10) {
        errors.push('Next steps must be at least 10 characters');
    }
    
    const validCategories = ['Infectious', 'Chronic', 'Mental Health', 'Respiratory', 'Cardiovascular', 'Neurological', 'Other'];
    if (data.category && !validCategories.includes(data.category)) {
        errors.push('Invalid category');
    }
    
    const validSeverities = ['Low', 'Medium', 'High', 'Critical'];
    if (data.severity && !validSeverities.includes(data.severity)) {
        errors.push('Invalid severity level');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate resource data
 */
const validateResource = (data) => {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 3) {
        errors.push('Resource name must be at least 3 characters');
    }
    
    if (!data.type) {
        errors.push('Resource type is required');
    }
    
    if (!data.city || data.city.trim().length < 2) {
        errors.push('City is required');
    }
    
    if (!data.address || data.address.trim().length < 10) {
        errors.push('Address must be at least 10 characters');
    }
    
    if (!data.contact || data.contact.trim().length < 10) {
        errors.push('Valid contact number is required');
    }
    
    if (data.email && !isValidEmail(data.email)) {
        errors.push('Invalid email format');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate feedback data
 */
const validateFeedback = (data) => {
    const errors = [];
    
    if (!data.type) {
        errors.push('Feedback type is required');
    }
    
    if (!data.title || data.title.trim().length < 5) {
        errors.push('Title must be at least 5 characters');
    }
    
    if (!data.description || data.description.trim().length < 10) {
        errors.push('Description must be at least 10 characters');
    }
    
    if (data.type === 'rating' && (!data.rating || data.rating < 1 || data.rating > 5)) {
        errors.push('Rating must be between 1 and 5');
    }
    
    if (data.userContact && data.userContact.email && !isValidEmail(data.userContact.email)) {
        errors.push('Invalid email format');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate user data
 */
const validateUser = (data) => {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Valid email is required');
    }
    
    if (data.phone && !isValidPhone(data.phone)) {
        errors.push('Invalid phone number format');
    }
    
    if (!data.gender || !['Male', 'Female', 'Other'].includes(data.gender)) {
        errors.push('Valid gender is required');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate login credentials
 */
const validateLogin = (data) => {
    const errors = [];
    
    if (!data.username || data.username.trim().length < 3) {
        errors.push('Username must be at least 3 characters');
    }
    
    if (!data.password || data.password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate recovery story
 */
const validateRecoveryStory = (data) => {
    const errors = [];
    
    if (!data.userName || data.userName.trim().length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    
    if (!data.diseaseName || data.diseaseName.trim().length < 3) {
        errors.push('Disease name must be at least 3 characters');
    }
    
    if (!data.story || data.story.trim().length < 50) {
        errors.push('Story must be at least 50 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate prevention tip
 */
const validatePrevention = (data) => {
    const errors = [];
    
    if (!data.diseaseName || data.diseaseName.trim().length < 3) {
        errors.push('Disease name is required');
    }
    
    if (!data.tip || data.tip.trim().length < 10) {
        errors.push('Prevention tip must be at least 10 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate alert
 */
const validateAlert = (data) => {
    const errors = [];
    
    if (!data.diseaseName || data.diseaseName.trim().length < 3) {
        errors.push('Disease name is required');
    }
    
    if (!data.location || data.location.trim().length < 2) {
        errors.push('Location is required');
    }
    
    if (!data.description || data.description.trim().length < 20) {
        errors.push('Description must be at least 20 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Validate health fact
 */
const validateFact = (data) => {
    const errors = [];
    
    if (!data.content || data.content.trim().length < 10) {
        errors.push('Fact content must be at least 10 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

module.exports = {
    validateDisease,
    validateResource,
    validateFeedback,
    validateUser,
    validateLogin,
    validateRecoveryStory,
    validatePrevention,
    validateAlert,
    validateFact
};
