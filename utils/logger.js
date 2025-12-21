/**
 * Logger Utility
 * Centralized logging with different levels and optional file logging
 */

const fs = require('fs');
const path = require('path');
const config = require('../config/config');

// Log levels
const LogLevel = {
    ERROR: 'ERROR',
    WARN: 'WARN',
    INFO: 'INFO',
    DEBUG: 'DEBUG'
};

// ANSI color codes for console
const colors = {
    ERROR: '\x1b[31m', // Red
    WARN: '\x1b[33m',  // Yellow
    INFO: '\x1b[36m',  // Cyan
    DEBUG: '\x1b[35m', // Magenta
    RESET: '\x1b[0m'
};

// Icons for different log levels
const icons = {
    ERROR: '❌',
    WARN: '⚠️ ',
    INFO: 'ℹ️ ',
    DEBUG: '🐛'
};

class Logger {
    constructor() {
        this.logDir = path.dirname(config.logging.file);
        this.logFile = config.logging.file;
        this.level = config.logging.level.toUpperCase();
        
        // Create logs directory if it doesn't exist
        this.ensureLogDirectory();
    }
    
    ensureLogDirectory() {
        if (!fs.existsSync(this.logDir)) {
            fs.mkdirSync(this.logDir, { recursive: true });
        }
    }
    
    shouldLog(level) {
        const levels = ['ERROR', 'WARN', 'INFO', 'DEBUG'];
        const currentLevelIndex = levels.indexOf(this.level);
        const messageLevelIndex = levels.indexOf(level);
        
        return messageLevelIndex <= currentLevelIndex;
    }
    
    formatMessage(level, message, data = null) {
        const timestamp = new Date().toISOString();
        const dataStr = data ? `\n${JSON.stringify(data, null, 2)}` : '';
        return `[${timestamp}] [${level}] ${message}${dataStr}`;
    }
    
    writeToFile(message) {
        try {
            fs.appendFileSync(this.logFile, message + '\n', 'utf8');
        } catch (error) {
            console.error('Failed to write to log file:', error);
        }
    }
    
    log(level, message, data = null) {
        if (!this.shouldLog(level)) return;
        
        const formattedMessage = this.formatMessage(level, message, data);
        const coloredMessage = `${colors[level]}${icons[level]} ${formattedMessage}${colors.RESET}`;
        
        // Console output
        if (level === 'ERROR') {
            console.error(coloredMessage);
        } else {
            console.log(coloredMessage);
        }
        
        // File output
        if (config.env === 'production') {
            this.writeToFile(formattedMessage);
        }
    }
    
    error(message, data = null) {
        this.log(LogLevel.ERROR, message, data);
    }
    
    warn(message, data = null) {
        this.log(LogLevel.WARN, message, data);
    }
    
    info(message, data = null) {
        this.log(LogLevel.INFO, message, data);
    }
    
    debug(message, data = null) {
        this.log(LogLevel.DEBUG, message, data);
    }
    
    // Database operation logging
    dbLog(operation, collection, details = null) {
        this.debug(`DB ${operation}: ${collection}`, details);
    }
    
    // API request logging
    apiLog(method, endpoint, status, duration) {
        const message = `${method} ${endpoint} - ${status} (${duration}ms)`;
        if (status >= 400) {
            this.error(message);
        } else {
            this.info(message);
        }
    }
    
    // User action logging
    userAction(action, userId, details = null) {
        this.info(`User Action: ${action} by ${userId}`, details);
    }
    
    // Admin action logging
    adminAction(action, adminId, details = null) {
        this.info(`Admin Action: ${action} by ${adminId}`, details);
    }
}

// Create singleton instance
const logger = new Logger();

module.exports = logger;
