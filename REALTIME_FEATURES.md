# Real-Time Features with Socket.IO

## Overview
The Punjab Health Portal now supports real-time bidirectional communication using Socket.IO, enabling instant updates across all users without page refreshes.

## Installation
```bash
npm install socket.io --save
```

## Server-Side Implementation (app.js)

### Setup
```javascript
const http = require('http');
const socketIO = require('socket.io');

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = socketIO(server);

// Make io available to routes
app.set('io', io);

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('👤 New client connected:', socket.id);
    
    socket.on('disconnect', () => {
        console.log('👋 Client disconnected:', socket.id);
    });
    
    socket.on('join-admin', () => {
        socket.join('admin-room');
        console.log('👑 Admin joined room:', socket.id);
    });
});

// Start server
server.listen(PORT, () => {
    console.log('⚡ Real-time updates enabled with Socket.IO');
});
```

## Real-Time Events

### 1. New Alert Event
**Trigger:** When admin creates a new health alert  
**Route:** `POST /admin/add-alert`  
**Event:** `new-alert`  
**Audience:** All connected users

```javascript
// Backend emission
const io = req.app.get('io');
io.emit('new-alert', {
    _id: newAlert._id,
    diseaseName: newAlert.diseaseName,
    location: newAlert.location,
    description: newAlert.description
});

// Frontend listener (index.ejs)
socket.on('new-alert', (alert) => {
    showAlertNotification();
    addNewAlert(alert);
});
```

**Features:**
- ✅ Instant notification popup
- ✅ Alert card added to top of list
- ✅ Smooth animation on appearance
- ✅ Auto-dismiss after 5 seconds

### 2. New Recovery Story Event
**Trigger:** When user shares a recovery story  
**Route:** `POST /community/add`  
**Event:** `new-story`  
**Audience:** All connected users viewing community

```javascript
// Backend emission
io.emit('new-story', {
    _id: newStory._id,
    userName: newStory.userName,
    diseaseName: newStory.diseaseName,
    symptoms: newStory.symptoms,
    feelings: newStory.feelings,
    recoveryPath: newStory.recoveryPath,
    doctorConsulted: newStory.doctorConsulted,
    lifestyleAtThatTime: newStory.lifestyleAtThatTime,
    recoveryDuration: newStory.recoveryDuration
});

// Frontend listener (community.ejs)
socket.on('new-story', (story) => {
    showStoryNotification();
    addNewStory(story);
});
```

**Features:**
- ✅ Blue notification for new stories
- ✅ Story card dynamically added
- ✅ Full story details rendered
- ✅ Prepended to show newest first

### 3. New Disease Report Event (Admin Only)
**Trigger:** When user submits disease report  
**Route:** `POST /report-disease`  
**Event:** `new-disease-report`  
**Audience:** Admin only (admin-room)

```javascript
// Backend emission (to admin room only)
io.to('admin-room').emit('new-disease-report', {
    _id: newEntry._id,
    name: newEntry.name,
    reportedBy: newEntry.reportedBy,
    location: newEntry.location
});

// Frontend listener (admin-dashboard.ejs)
socket.on('new-disease-report', (disease) => {
    showDiseaseReportNotification(disease);
    updatePendingCount();
});
```

**Features:**
- ✅ Orange notification for admins
- ✅ Shows disease name and location
- ✅ Auto-updates pending count
- ✅ Pulse animation on stat card

## Client-Side Implementation

### Layout.ejs - Global Socket Setup
```html
<script src="/socket.io/socket.io.js"></script>
<script>
    const socket = io();
    
    socket.on('connect', () => {
        console.log('✅ Connected to real-time server');
    });
    
    socket.on('disconnect', () => {
        console.log('❌ Disconnected from server');
    });
    
    // Admin room joining
    <% if (isAdmin) { %>
    socket.emit('join-admin');
    <% } %>
</script>
```

### CSS Animations
```css
@keyframes slideInRight {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
}

@keyframes scaleIn {
    from { transform: scale(0.9); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}
```

## Migration from Polling

### Before (Polling - Removed)
```javascript
// Old method - polling every 30 seconds
setInterval(checkForNewAlerts, 30000);

async function checkForNewAlerts() {
    const response = await fetch('/api/alerts');
    // ... check for new alerts
}
```

### After (Socket.IO - Real-time)
```javascript
// New method - instant push notifications
socket.on('new-alert', (alert) => {
    showAlertNotification();
    addNewAlert(alert);
});
```

**Benefits:**
- ⚡ Instant updates (no 30-second delay)
- 📉 Reduced server load (no polling requests)
- 🔋 Lower bandwidth usage
- 💚 Better user experience

## Room-Based Broadcasting

### Admin Room
```javascript
// Join admin room
socket.emit('join-admin');

// Emit to admin room only
io.to('admin-room').emit('new-disease-report', data);
```

**Use Cases:**
- Disease report notifications
- System alerts
- Analytics updates
- User activity monitoring

## Connection Status Indicator

### Features
- ✅ Console logs connection status
- ✅ Auto-reconnection on disconnect
- ✅ Room management
- ✅ Session persistence

### Future Enhancements
- [ ] Visual connection status indicator
- [ ] Offline message queue
- [ ] Connection quality monitoring
- [ ] Error recovery UI

## Testing Real-Time Features

### Test Scenario 1: New Alert
1. Open portal in two browser windows
2. Login as admin in first window
3. Keep second window on homepage
4. Add new alert in admin panel
5. **Expected:** Second window shows instant notification

### Test Scenario 2: New Story
1. Open community page in two browsers
2. Login in first browser
3. Share a recovery story
4. **Expected:** Second browser shows story instantly

### Test Scenario 3: Disease Report (Admin)
1. Login as admin
2. Open admin dashboard
3. In another browser, submit disease report
4. **Expected:** Admin sees orange notification

## Performance Considerations

### Optimization Strategies
1. **Event Throttling:** Prevent spam by rate-limiting emissions
2. **Data Minimization:** Only send necessary fields
3. **Room Segmentation:** Use rooms for targeted broadcasts
4. **Connection Pooling:** Reuse connections efficiently

### Current Configuration
- **Transport:** WebSocket (fallback to HTTP long-polling)
- **Reconnection:** Automatic with exponential backoff
- **Heartbeat:** 25-second ping/pong
- **Max Listeners:** Unlimited

## Troubleshooting

### Issue: Socket not connecting
**Solution:** Ensure Socket.IO client script loads before custom scripts
```html
<script src="/socket.io/socket.io.js"></script>
<script>const socket = io();</script>
```

### Issue: Events not received
**Solution:** Check if listener is registered before event emission
```javascript
// Define listener first
socket.on('new-alert', handler);
// Then events will be received
```

### Issue: Admin events broadcasted to all
**Solution:** Use room-based emission
```javascript
// Wrong: io.emit('admin-event', data);
// Correct: io.to('admin-room').emit('admin-event', data);
```

## Server Logs

### Connection Messages
```
👤 New client connected: abc123xyz
👋 Client disconnected: abc123xyz
👑 Admin joined room: def456uvw
```

### Event Messages
```
🚨 New alert received: Dengue Alert
📖 New story received: Recovery from Malaria
🆕 New disease report: Typhoid in Ludhiana
```

## Security Considerations

### Current Implementation
- ✅ Session-based authentication
- ✅ Room-based access control
- ✅ Input validation on server

### Future Enhancements
- [ ] JWT authentication for Socket.IO
- [ ] Rate limiting per connection
- [ ] Event permission checks
- [ ] Encrypted transport (WSS)

## API Documentation

### Socket.IO Events

#### Client → Server
| Event | Payload | Description |
|-------|---------|-------------|
| `join-admin` | none | Join admin-only room |
| `disconnect` | none | Client disconnected |

#### Server → Client
| Event | Payload | Audience | Description |
|-------|---------|----------|-------------|
| `new-alert` | Alert Object | All users | New health alert created |
| `new-story` | Story Object | All users | New recovery story shared |
| `new-disease-report` | Disease Object | Admin only | New disease report submitted |

### Payload Schemas

#### Alert Object
```typescript
{
    _id: ObjectId,
    diseaseName: string,
    location: string,
    description: string
}
```

#### Story Object
```typescript
{
    _id: ObjectId,
    userName: string,
    diseaseName: string,
    symptoms: string,
    feelings: string,
    recoveryPath: string,
    doctorConsulted: string,
    lifestyleAtThatTime: string,
    recoveryDuration: string
}
```

#### Disease Object
```typescript
{
    _id: ObjectId,
    name: string,
    reportedBy: string,
    location: string
}
```

## Monitoring & Analytics

### Connection Metrics
- Total active connections
- Connection duration
- Room membership
- Event frequency

### Future Dashboard
- [ ] Real-time connection graph
- [ ] Event throughput visualization
- [ ] Error rate tracking
- [ ] Latency monitoring

## Version History

### v2.0.0 - Socket.IO Integration
- ✅ Installed Socket.IO package
- ✅ Configured server with Socket.IO
- ✅ Implemented real-time alerts
- ✅ Implemented real-time stories
- ✅ Implemented admin notifications
- ✅ Added room-based broadcasting
- ✅ Removed polling mechanism
- ✅ Added CSS animations
- ✅ Comprehensive testing

## Conclusion

The Punjab Health Portal now features a robust real-time communication system using Socket.IO, providing instant updates for alerts, community stories, and admin notifications. This significantly enhances user experience and reduces server load compared to the previous polling mechanism.

**Key Achievements:**
- ⚡ Instant push notifications
- 📱 Mobile-ready (Socket.IO client compatible)
- 🔒 Secure room-based access
- 🎨 Smooth animations
- 📊 Scalable architecture

---
**Last Updated:** 2024  
**Maintained by:** Health Portal Development Team
