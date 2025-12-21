/**
 * Custom Middleware Functions
 * Authentication, authorization, validation, and utility middleware
 */

const config = require('../config/config');
const { sanitizeInput } = require('../utils/helpers');

/**
 * Authentication middleware - Check if user is admin
 */
const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.isAdmin) {
        return next();
    }
    
    // Check if it's an API request
    if (req.path.startsWith('/api/')) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    
    res.redirect('/admin/login');
};

/**
 * Set security headers
 */
const securityHeaders = (req, res, next) => {
    // Prevent clickjacking
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    
    // Prevent MIME type sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // Enable XSS protection
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Referrer policy
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    // Content Security Policy (basic)
    if (config.env === 'production') {
        res.setHeader(
            'Content-Security-Policy',
            "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;"
        );
    }
    
    next();
};

/**
 * Request logger middleware
 */
const requestLogger = (req, res, next) => {
    const start = Date.now();
    
    // Log when response finishes
    res.on('finish', () => {
        const duration = Date.now() - start;
        const logMessage = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;
        
        if (res.statusCode >= 400) {
            console.error(`❌ ${logMessage}`);
        } else if (config.env === 'development') {
            console.log(`📝 ${logMessage}`);
        }
    });
    
    next();
};

/**
 * Error handler middleware
 */
const errorHandler = (err, req, res, next) => {
    console.error('❌ Error:', err);
    
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    
    // API error response
    if (req.path.startsWith('/api/')) {
        return res.status(statusCode).json({
            success: false,
            message: config.env === 'production' ? 'An error occurred' : message,
            ...(config.env === 'development' && { stack: err.stack })
        });
    }
    
    // Web page error response
    res.status(statusCode).render('500', {
        title: 'Server Error',
        error: config.env === 'production' ? 'Something went wrong' : message
    });
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res) => {
    // API 404 response
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            success: false,
            message: 'Endpoint not found'
        });
    }
    
    // Web page 404 response
    res.status(404).render('404', {
        title: 'Page Not Found',
        url: req.originalUrl
    });
};

/**
 * Input sanitization middleware
 */
const sanitizeInputs = (req, res, next) => {
    // Sanitize body
    if (req.body) {
        for (const [key, value] of Object.entries(req.body)) {
            if (typeof value === 'string') {
                req.body[key] = sanitizeInput(value);
            }
        }
    }
    
    // Sanitize query
    if (req.query) {
        for (const [key, value] of Object.entries(req.query)) {
            if (typeof value === 'string') {
                req.query[key] = sanitizeInput(value);
            }
        }
    }
    
    next();
};

/**
 * Rate limiting middleware (simple implementation)
 */
const rateLimitStore = new Map();

const rateLimit = (options = {}) => {
    const windowMs = options.windowMs || config.rateLimit.windowMs;
    const max = options.max || config.rateLimit.max;
    const message = options.message || 'Too many requests, please try again later';
    
    return (req, res, next) => {
        const key = req.ip || req.connection.remoteAddress;
        const now = Date.now();
        
        // Get or create record for this IP
        let record = rateLimitStore.get(key);
        
        if (!record) {
            record = { count: 0, resetTime: now + windowMs };
            rateLimitStore.set(key, record);
        }
        
        // Reset if window has passed
        if (now > record.resetTime) {
            record.count = 0;
            record.resetTime = now + windowMs;
        }
        
        record.count++;
        
        // Check if limit exceeded
        if (record.count > max) {
            const retryAfter = Math.ceil((record.resetTime - now) / 1000);
            res.setHeader('Retry-After', retryAfter);
            
            if (req.path.startsWith('/api/')) {
                return res.status(429).json({
                    success: false,
                    message
                });
            }
            
            return res.status(429).send(message);
        }
        
        // Set rate limit headers
        res.setHeader('X-RateLimit-Limit', max);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, max - record.count));
        res.setHeader('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000));
        
        next();
    };
};

// Cleanup rate limit store periodically
setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitStore.entries()) {
        if (now > record.resetTime) {
            rateLimitStore.delete(key);
        }
    }
}, 60000); // Clean up every minute

/**
 * Validation middleware factory
 */
const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errors = error.details.map(detail => detail.message);
            
            if (req.path.startsWith('/api/')) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors
                });
            }
            
            return res.status(400).send(`Validation Error: ${errors.join(', ')}`);
        }
        
        next();
    };
};

/**
 * Cache control middleware
 */
const cacheControl = (duration = 3600) => {
    return (req, res, next) => {
        res.setHeader('Cache-Control', `public, max-age=${duration}`);
        next();
    };
};

/**
 * Locals middleware - Add common variables to res.locals
 */
const setLocals = (req, res, next) => {
    res.locals.isAdmin = req.session?.isAdmin || false;
    res.locals.currentYear = new Date().getFullYear();
    res.locals.appName = 'Punjab Health Portal';
    res.locals.appVersion = '2.0.0';
    res.locals.env = config.env;
    
    // Helper functions
    res.locals.formatDate = (date) => {
        if (!date) return 'N/A';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };
    
    res.locals.formatDateTime = (date) => {
        if (!date) return 'N/A';
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    res.locals.truncate = (text, length = 100) => {
        if (!text || text.length <= length) return text;
        return text.substring(0, length) + '...';
    };
    
    next();
};

/**
 * CORS middleware for API routes
 */
const corsMiddleware = (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    // Handle preflight
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    
    next();
};

/**
 * Async handler wrapper to catch async errors
 */
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

module.exports = {
    isAuthenticated,
    securityHeaders,
    requestLogger,
    errorHandler,
    notFoundHandler,
    sanitizeInputs,
    rateLimit,
    validate,
    cacheControl,
    setLocals,
    corsMiddleware,
    asyncHandler
};
