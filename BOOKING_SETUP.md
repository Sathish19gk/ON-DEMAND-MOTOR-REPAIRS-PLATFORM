# 📍 Google Maps Booking System - Setup Guide

## Overview

The new booking system integrates Google Maps for real-time location selection, distance calculation, and ETA estimation for both users and mechanics.

## Features

✅ **Interactive Google Maps Integration**
- Select exact service location on map
- Real-time distance calculation  
- Estimated mechanic arrival time
- User and mechanic location tracking

✅ **Real-Time Location Tracking**
- Continuous user location updates
- Mechanic live position tracking
- Location history logging
- Automatic backend sync

✅ **Booking Dialog UI**
- Modal popup for location selection
- Visual distance & ETA display
- Coordinate precision positioning
- Confirmation workflow

## Setup Instructions

### 1. Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Maps JavaScript API**
4. Create an API key in the Credentials section
5. Restrict key to **HTTP referrers** (add your domain)

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```bash
# Frontend - Add your Google Maps API key
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
REACT_APP_BACKEND_URL=https://localhost:8081
```

### 3. Install Dependencies

```bash
npm install
```

This installs the new Google Maps dependency:
- `@react-google-maps/api@2.19.2`

### 4. Backend Configuration

Ensure your backend has these endpoints:

#### Location Update Endpoint
```
PUT /api/jobs/{jobId}/location
Headers: Authorization: Bearer {token}
Body: {
  latitude: number,
  longitude: number,
  accuracy: number,
  role: "customer" | "mechanic",
  timestamp: ISO8601
}
```

#### Job Request Endpoint (Updated)
```
POST /api/jobs/request
Headers: Authorization: Bearer {token}
Body: {
  customerId: string,
  vehicleType: "CAR" | "BIKE",
  issueType: string,
  description: string,
  urgency: "LOW" | "MEDIUM" | "HIGH",
  location: string,
  latitude: number,
  longitude: number,
  status: "REQUESTED"
}
```

## Usage

### For Users (Customers)

1. **Create Service Request**
   - Select vehicle type and issue
   - Describe the problem
   - Upload photos (optional)

2. **Select Location with Map**
   - Click "Select with Google Maps" button
   - Click on map to pin exact location
   - View distance and ETA
   - Confirm location

3. **Confirm Booking**
   - Review booking details
   - Click "Alert Nearby Mechanics Now"
   - Get real-time tracking

4. **Live Tracking**
   - View mechanic's live location
   - See distance and ETA
   - Chat with assigned mechanic
   - Share updated location

### For Mechanics

1. **Accept Booking**
   - View incoming service requests
   - See customer location on map
   - Accept job from notification queue

2. **Real-Time Navigation**
   - View optimal route to customer
   - Get live traffic updates
   - Share location with customer
   - Update status when arriving

## Component Documentation

### `GoogleMap.jsx`
Main map component with marker rendering

**Props:**
```javascript
{
  userLocation: {lat: number, lng: number},
  mechanicLocation: {lat: number, lng: number},
  selectedLocation: {lat: number, lng: number},
  onLocationSelect: (location) => void,
  showDirections: boolean,
  onLocationChange: (location) => void,
  isBooking: boolean
}
```

### `BookingDialog.jsx`
Modal dialog for location selection

**Props:**
```javascript
{
  isOpen: boolean,
  onClose: () => void,
  onConfirm: (booking: BookingData) => void
}
```

**onConfirm returns:**
```javascript
{
  location: {lat, lng},
  distance: number,  // in km
  estimatedTime: number,  // in minutes
  latitude: number,
  longitude: number
}
```

### `LocationTracker.js`
Utility for GPS tracking

**Usage:**
```javascript
import { LocationTracker, TrackingSession } from '@/utils/LocationTracker';

// Individual tracking
const tracker = new LocationTracker((location) => {
  console.log('New location:', location);
});
tracker.startTracking();

// Job-specific session
const session = new TrackingSession(jobId, userId, 'customer');
await session.start();
// ... later
session.stop();
```

## API Integration Points

### Context (AppContext.jsx)
```javascript
const {
  userLocation,           // Current user location
  setUserLocation,        // Update user location
  mechanicLocation,       // Current mechanic location
  setMechanicLocation,    // Update mechanic location
  bookingLocation,        // Selected booking location
  setBookingLocationData, // Set booking location
  isTrackingActive,       // Tracking status
  startLocationTracking,  // Begin tracking
  stopLocationTracking,   // End tracking
} = useApp();
```

## Distance Calculation

Uses **Haversine Formula** for accurate distance:

```javascript
// Example
import { LocationTracker } from '@/utils/LocationTracker';

const distance = LocationTracker.calculateDistance(
  {lat: 28.6139, lng: 77.2090},  // User
  {lat: 28.6200, lng: 77.2100}   // Mechanic
);
console.log(distance); // km
```

## Real-Time Updates

### WebSocket Integration (Optional)
For real-time mechanic location updates:

```javascript
// Backend should emit location updates via WebSocket
useEffect(() => {
  const socket = new WebSocket('wss://localhost:8081/ws');
  
  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.type === 'LOCATION_UPDATE') {
      setMechanicLocation({
        lat: data.latitude,
        lng: data.longitude
      });
    }
  };

  return () => socket.close();
}, []);
```

## Troubleshooting

### Google Maps Not Loading
- ✅ Verify API key is correct in `.env`
- ✅ Check API key has Maps JavaScript enabled
- ✅ Verify domain is whitelisted in API restrictions

### Location Permission Denied
- ✅ Check browser geolocation permissions
- ✅ Ensure site uses HTTPS (required for CORS)
- ✅ Add site to browser location allowlist

### Tracking Stops
- ✅ Verify backend location endpoint is working
- ✅ Check token is valid and not expired
- ✅ Ensure user hasn't denied location permission

### High Latency
- ✅ Reduce update frequency in LocationTracker
- ✅ Batch location updates to backend
- ✅ Implement debouncing for location changes

## Performance Tips

1. **Limit Update Frequency**
   - Default: Update only if moved >10 meters
   - Adjust in `LocationTracker` constructor

2. **Batch Updates**
   - Send location every 5 seconds instead of instant
   - Group multiple updates together

3. **Map Zoom Optimization**
   - Auto-fit map to showing both user & mechanic
   - Use Google Maps LatLngBounds

4. **Memory Management**
   - Keep last 100 locations in history
   - Clear old tracking sessions
   - Stop tracking when job complete

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Geolocation API | ✅ | ✅ | ✅ | ✅ |
| Google Maps API | ✅ | ✅ | ✅ | ✅ |
| HTTPS Requirement | ✅ | ✅ | ✅ | ✅ |

## Security Considerations

1. **API Key Security**
   - Never commit `.env` files
   - Rotate keys regularly
   - Restrict to your domains only

2. **Location Privacy**
   - Only collect location during active jobs
   - Clear history after job completion
   - Allow users to opt-out of tracking

3. **Token Management**
   - Verify token before location endpoint calls
   - Implement token refresh on expiry
   - Validate role before location updates

## Next Steps

1. ✅ Add real-time WebSocket integration
2. ✅ Implement GPS permission request UI
3. ✅ Add turn-by-turn directions
4. ✅ Create location history analytics
5. ✅ Add dark mode map theme
6. ✅ Implement offline fallback

## Support

For issues or questions:
- Check backend logs for location endpoint errors
- Verify GeometryService calculations
- Test with both Chrome DevTools Throttling
- Check browser console for API errors
