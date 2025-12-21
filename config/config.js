/**
 * Configuration Module
 * Centralizes all environment configuration
 */

require('dotenv').config();

const config = {
    // Server
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT) || 3000,
    
    // Database
    db: {
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || '27017',
        name: process.env.DB_NAME || 'healthDB',
        uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/healthDB'
    },
    
    // Session
    session: {
        secret: process.env.SESSION_SECRET || 'punjab-health-portal-secret-key',
        maxAge: parseInt(process.env.SESSION_MAX_AGE) || 86400000 // 24 hours
    },
    
    // Admin
    admin: {
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'aman123'
    },
    
    // Security
    security: {
        bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 10,
        jwtSecret: process.env.JWT_SECRET || 'your-jwt-secret',
        jwtExpire: process.env.JWT_EXPIRE || '7d'
    },
    
    // Rate Limiting
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
        max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
    },
    
    // Pagination
    pagination: {
        defaultPageSize: parseInt(process.env.DEFAULT_PAGE_SIZE) || 20,
        maxPageSize: parseInt(process.env.MAX_PAGE_SIZE) || 100
    },
    
    // File Upload
    upload: {
        maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024, // 5MB
        uploadDir: process.env.UPLOAD_DIR || './uploads'
    },
    
    // Logging
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        file: process.env.LOG_FILE || './logs/app.log'
    }
};

module.exports = config;
