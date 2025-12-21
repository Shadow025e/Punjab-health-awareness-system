/**
 * Utility Functions
 * Common helper functions used across the application
 */

/**
 * Sanitize user input to prevent XSS and injection attacks
 * @param {string} input - User input string
 * @returns {string} Sanitized string
 */
const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    
    return input
        .trim()
        .replace(/[<>]/g, '') // Remove < and >
        .replace(/javascript:/gi, '') // Remove javascript: protocol
        .replace(/on\w+\s*=/gi, ''); // Remove event handlers
};

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} True if valid
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate phone number (Indian format)
 * @param {string} phone - Phone number
 * @returns {boolean} True if valid
 */
const isValidPhone = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

/**
 * Format date in a readable format
 * @param {Date} date - Date object
 * @param {string} locale - Locale string
 * @returns {string} Formatted date
 */
const formatDate = (date, locale = 'en-US') => {
    if (!date) return 'N/A';
    
    return new Date(date).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

/**
 * Format date with time
 * @param {Date} date - Date object
 * @returns {string} Formatted date with time
 */
const formatDateTime = (date) => {
    if (!date) return 'N/A';
    
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

/**
 * Calculate time ago from date
 * @param {Date} date - Date object
 * @returns {string} Time ago string
 */
const timeAgo = (date) => {
    if (!date) return 'Unknown';
    
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
        }
    }
    
    return 'Just now';
};

/**
 * Generate pagination data
 * @param {number} currentPage - Current page number
 * @param {number} totalItems - Total number of items
 * @param {number} pageSize - Items per page
 * @returns {object} Pagination object
 */
const getPagination = (currentPage, totalItems, pageSize) => {
    const totalPages = Math.ceil(totalItems / pageSize);
    const hasNext = currentPage < totalPages;
    const hasPrev = currentPage > 1;
    
    return {
        currentPage,
        totalPages,
        totalItems,
        pageSize,
        hasNext,
        hasPrev,
        nextPage: hasNext ? currentPage + 1 : null,
        prevPage: hasPrev ? currentPage - 1 : null,
        startIndex: (currentPage - 1) * pageSize,
        endIndex: Math.min(currentPage * pageSize, totalItems)
    };
};

/**
 * Slugify a string
 * @param {string} text - Text to slugify
 * @returns {string} Slugified string
 */
const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

/**
 * Truncate text to a specific length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
const truncate = (text, length = 100) => {
    if (!text || text.length <= length) return text;
    return text.substring(0, length) + '...';
};

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string} Random string
 */
const generateRandomString = (length = 10) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

/**
 * Calculate percentage
 * @param {number} value - Current value
 * @param {number} total - Total value
 * @returns {number} Percentage
 */
const calculatePercentage = (value, total) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
};

/**
 * Deep clone an object
 * @param {object} obj - Object to clone
 * @returns {object} Cloned object
 */
const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if object is empty
 * @param {object} obj - Object to check
 * @returns {boolean} True if empty
 */
const isEmpty = (obj) => {
    return Object.keys(obj).length === 0;
};

/**
 * Capitalize first letter
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * Parse query parameters for filtering
 * @param {object} query - Express query object
 * @returns {object} Parsed filters
 */
const parseFilters = (query) => {
    const filters = {};
    
    // Remove page and limit from filters
    const { page, limit, ...rest } = query;
    
    for (const [key, value] of Object.entries(rest)) {
        if (value && value !== 'all' && value.trim() !== '') {
            filters[key] = value;
        }
    }
    
    return filters;
};

/**
 * Create success response
 * @param {any} data - Response data
 * @param {string} message - Success message
 * @returns {object} Success response
 */
const successResponse = (data, message = 'Success') => {
    return {
        success: true,
        message,
        data
    };
};

/**
 * Create error response
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @returns {object} Error response
 */
const errorResponse = (message, statusCode = 500) => {
    return {
        success: false,
        message,
        statusCode
    };
};

module.exports = {
    sanitizeInput,
    isValidEmail,
    isValidPhone,
    formatDate,
    formatDateTime,
    timeAgo,
    getPagination,
    slugify,
    truncate,
    generateRandomString,
    calculatePercentage,
    deepClone,
    isEmpty,
    capitalize,
    formatNumber,
    parseFilters,
    successResponse,
    errorResponse
};
