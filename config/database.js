/**
 * Database Connection Utility
 * Handles MongoDB connection with proper error handling and retry logic
 */

const mongoose = require('mongoose');
const config = require('./config');

let isConnected = false;

const connectDB = async (retries = 5) => {
    if (isConnected) {
        console.log('📦 Using existing database connection');
        return;
    }

    const options = {
        maxPoolSize: 10,
        minPoolSize: 2,
        socketTimeoutMS: 45000,
        serverSelectionTimeoutMS: 5000,
        family: 4 // Use IPv4
    };

    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            console.log(`🔄 Attempting to connect to database (Attempt ${attempt}/${retries})...`);
            
            await mongoose.connect(config.db.uri, options);
            
            isConnected = true;
            console.log('✅ Database Connected Successfully');
            console.log(`📦 Database: ${config.db.name}`);
            console.log(`🌍 Environment: ${config.env}`);
            
            // Handle connection events
            mongoose.connection.on('disconnected', () => {
                console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
                isConnected = false;
            });

            mongoose.connection.on('error', (err) => {
                console.error('❌ MongoDB connection error:', err);
                isConnected = false;
            });

            mongoose.connection.on('reconnected', () => {
                console.log('✅ MongoDB reconnected successfully');
                isConnected = true;
            });

            return;
        } catch (error) {
            console.error(`❌ Connection attempt ${attempt} failed:`, error.message);
            
            if (attempt === retries) {
                console.error('❌ Failed to connect to database after maximum retries');
                throw error;
            }
            
            // Wait before retrying (exponential backoff)
            const delay = Math.min(1000 * Math.pow(2, attempt), 10000);
            console.log(`⏳ Waiting ${delay / 1000} seconds before retry...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};

const disconnectDB = async () => {
    if (!isConnected) {
        return;
    }
    
    try {
        await mongoose.connection.close();
        isConnected = false;
        console.log('👋 Database connection closed');
    } catch (error) {
        console.error('❌ Error closing database connection:', error);
        throw error;
    }
};

const getConnectionStatus = () => {
    return {
        isConnected,
        readyState: mongoose.connection.readyState,
        host: mongoose.connection.host,
        name: mongoose.connection.name
    };
};

module.exports = {
    connectDB,
    disconnectDB,
    getConnectionStatus
};
