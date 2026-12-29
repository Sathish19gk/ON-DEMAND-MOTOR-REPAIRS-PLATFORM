# 🚀 Quick Start - Google Maps Booking Feature

## Installation Steps

### Step 1: Install Dependencies
```bash
cd "c:\New folder (2)"
npm install
```

### Step 2: Get Google Maps API Key
1. Visit: https://console.cloud.google.com/
2. Create project → Enable "Maps JavaScript API"  
3. Go to Credentials → Create API Key
4. Copy your API key

### Step 3: Create .env File
In the project root create a `.env` file:
```
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
REACT_APP_BACKEND_URL=https://localhost:8080
```

### Step 4: Start the Application
```bash
# Terminal 1 - Backend
cd backend
mvn spring-boot:run

# Terminal 2 - Frontend  
npm run dev
```

## Feature Overview

### 1. 📍 Booking Dialog
- Click **"Select with Google Maps"** button on RequestService page
- Interactive map appears in modal
- Click on map to select service location
- See distance and ETA automatically calculated

### 2. 🗺️ Google Map Component
- Real-time user location marker (blue)
- Mechanic location marker (red)
- Selected location marker (green)
- Automatic directions between user and mechanic

### 3. 📡 Location Tracking
- Auto-tracks user position during job
- Syncs with backend every location change
- Shows mechanic's live position
- Calculates distance and ETA

### 4. 🎯 Location Utilities
- Haversine distance calculation
- GPS accuracy tracking
- Location history management
- Automatic location updates

## Component File Structure

```
src/
├── components/
│   ├── GoogleMap.jsx         ← Map rendering component
│   └── BookingDialog.jsx     ← Location selection modal
├── utils/
│   └── LocationTracker.js    ← GPS tracking utility
├── pages/
│   └── RequestService.jsx    ← Updated with booking button
├── context/
│   └── AppContext.jsx        ← Updated with location tracking
├── api/
│   └── axios.js              ← API client
└── App.jsx
```

## Testing Checklist

### ✅ Frontend Testing

- [ ] Booking dialog opens when clicking "Select with Google Maps"
- [ ] Map loads with user's current location (blue marker)
- [ ] Can click on map to select service location (green marker)
- [ ] Distance shows in km
- [ ] Estimated arrival time shows in minutes
- [ ] Coordinates display with 6 decimal precision
- [ ] Dialog closes on Cancel button
- [ ] Booking data saved when clicking Confirm

### ✅ Backend Location Endpoint

Test with curl:
```bash
curl -X PUT https://localhost:8081/api/jobs/job123/location \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": 28.6139,
    "longitude": 77.2090,
    "accuracy": 10,
    "role": "customer",
    "timestamp": "2025-05-05T10:30:00Z"
  }'
```

### ✅ User Flow Testing

1. **Customer Journey**
   - [ ] Navigate to "Request Service" page
   - [ ] Select vehicle and issue types
   - [ ] Add description
   - [ ] Click "Select with Google Maps"
   - [ ] Map dialog opens
   - [ ] Select location on map
   - [ ] Click "Confirm Location & Book"
   - [ ] Submit booking request
   - [ ] Redirected to booking success page

2. **Real-Time Tracking**
   - [ ] After accepting job, see mechanic location on map
   - [ ] Watch live movement of mechanic
   - [ ] See auto-updating distance
   - [ ] Location line connects user to mechanic

## Code Examples

### Use Location in Component
```javascript
import { useApp } from '../context/AppContext';

function MyComponent() {
  const { userLocation, mechanicLocation, startLocationTracking } = useApp();
  
  useEffect(() => {
    startLocationTracking();
    return () => stopLocationTracking();
  }, []);
  
  return (
    <div>
      User: {userLocation?.lat}, {userLocation?.lng}
      Mechanic: {mechanicLocation?.lat}, {mechanicLocation?.lng}
    </div>
  );
}
```

### Calculate Distance
```javascript
import { LocationTracker } from '../utils/LocationTracker';

const distance = LocationTracker.calculateDistance(
  { lat: 28.6139, lng: 77.2090 },
  { lat: 28.6150, lng: 77.2100 }
);
console.log(`Distance: ${distance.toFixed(2)} km`);
```

### Start Tracking Session
```javascript
import { TrackingSession } from '../utils/LocationTracker';

const session = new TrackingSession('job123', 'user456', 'customer');
await session.start();

// Later...
session.stop();
const history = session.getLocationHistory();
const totalDistance = session.getDistance();
```

## Environment Notes

- **CORS**: Both frontend and backend must use HTTPS for geolocation
- **API Key**: Can be restricted to specific domains for security
- **Browser**: Requires location permission from user
- **Privacy**: Location only collected during active jobs

## Troubleshooting

### Map not showing
```javascript
// Check if API key is loaded
console.log('API Key:', process.env.REACT_APP_GOOGLE_MAPS_API_KEY);

// Verify component imports
import GoogleMapComponent from '../components/GoogleMap';
```

### Location permission denied
```javascript
// Add permission request UI before tracking
async function requestPermission() {
  const permission = await navigator.permissions.query({ name: 'geolocation' });
  console.log('Permission status:', permission.state);
}
```

### Backend not responding
```bash
# Check backend is running
curl https://localhost:8081/api/jobs/active -H "Authorization: Bearer TOKEN"

# Check logs
cd backend && tail -f logs/application.log
```

## Next: Advanced Features

After basic setup, consider:
1. **WebSocket Integration** - Real-time location push
2. **Turn-by-Turn Directions** - Google Directions Matrix
3. **Offline Map Caching** - Service Workers
4. **Analytics Dashboard** - Track all deliveries
5. **Mobile Optimization** - Responsive map controls

## Support

- 📖 Full docs: See `BOOKING_SETUP.md`
- 🐛 Issues: Check browser console and backend logs
- 🔧 API: Update to support location endpoints
