# Punjab Health Portal - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
# Copy the example env file
copy .env.example .env

# Edit .env with your configuration (optional, defaults work for development)
```

### 3. Seed the Database
```bash
npm run seed
```

### 4. Start the Server
```bash
npm start
```

The application will be available at: **http://localhost:3000**

## Admin Access
- **URL**: http://localhost:3000/admin/login
- **Username**: admin
- **Password**: aman123

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with auto-reload
- `npm run seed` - Seed database with comprehensive sample data
- `npm run seed:resources` - Seed only resources data
- `npm run setup` - Install dependencies and seed database

## What's New in v2.1

### 🔒 Security Enhancements
- Environment-based configuration
- Input sanitization middleware
- Rate limiting on API endpoints
- Security headers (XSS, clickjacking protection)
- Session security improvements

### ⚡ Performance Optimizations
- Database connection pooling
- Query optimization with lean()
- Efficient indexing
- Parallel promise execution
- Pagination for large datasets

### 🛠️ Code Quality
- Centralized configuration
- Modular middleware system
- Comprehensive error handling
- Structured logging system
- Input validation utilities

### 📊 Enhanced Features
- Comprehensive seed data (50+ items)
- Better analytics tracking
- Improved API endpoints
- Enhanced admin dashboard
- Better error messages

## Project Structure

```
health-portal/
├── config/
│   ├── config.js          # Central configuration
│   └── database.js        # Database connection
├── middleware/
│   └── index.js           # All middleware functions
├── models/                # Mongoose models
├── utils/
│   ├── helpers.js         # Helper functions
│   ├── validators.js      # Input validation
│   └── logger.js          # Logging utility
├── views/                 # EJS templates
├── public/                # Static assets
├── logs/                  # Application logs
├── app.js                 # Main application
├── seed.js                # Comprehensive database seeder
├── .env.example           # Environment template
└── package.json           # Dependencies

```

## Environment Variables

Key environment variables (see .env.example for full list):

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `SESSION_SECRET` - Session encryption key
- `ADMIN_USERNAME` - Admin login username
- `ADMIN_PASSWORD` - Admin login password

## Features

### Public Features
- ✅ Disease information database
- ✅ Symptom checker
- ✅ Healthcare resources directory
- ✅ Prevention tips
- ✅ Health facts
- ✅ Community recovery stories
- ✅ Emergency contacts

### Admin Features
- ✅ Dashboard with analytics
- ✅ Disease management (CRUD)
- ✅ Resource management
- ✅ Alert management
- ✅ Feedback management
- ✅ Content moderation
- ✅ System health monitoring

### API Endpoints
- ✅ RESTful API for all public data
- ✅ Rate limiting
- ✅ CORS support
- ✅ Pagination
- ✅ Mobile app ready

## Database Collections

- **diseases** - Health conditions and diseases
- **resources** - Healthcare facilities
- **prevention** - Prevention tips
- **facts** - Health facts
- **alerts** - Health alerts
- **emergencylinks** - Emergency contacts
- **recoverystories** - User recovery stories
- **feedbacks** - User feedback
- **analytics** - Usage analytics

## Security Best Practices

1. **Change default credentials** in production
2. **Set strong SESSION_SECRET** in .env
3. **Enable HTTPS** in production
4. **Regular backups** of database
5. **Monitor logs** for suspicious activity
6. **Keep dependencies updated**

## Troubleshooting

### MongoDB Connection Issues
```bash
# Make sure MongoDB is running
# Windows:
net start MongoDB

# Check connection
mongo --eval "db.adminCommand('ping')"
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001
```

### Clear Database and Reseed
```bash
# Drop all collections and reseed
npm run seed
```

## Support

For issues or questions:
1. Check the logs in `logs/app.log`
2. Review error messages in console
3. Verify MongoDB is running
4. Ensure all dependencies are installed

## License

MIT License - See LICENSE file for details
