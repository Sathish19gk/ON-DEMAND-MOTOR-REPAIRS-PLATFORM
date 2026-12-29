# Guardian Roadside Assist - Full Stack Application

## Project Overview

A full-stack roadside assistance application connecting vehicle owners with mechanics. Built with React/Vite frontend and Spring Boot backend.

## Tech Stack

### Frontend
- React 19 + Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Framer Motion (animations)
- Lucide React (icons)

### Backend
- Java Spring Boot
- Spring Security (JWT + OAuth2)
- Spring Data MongoDB
- WebSocket (STOMP)

## Project Structure

```
/frontend             # React app (src/)
  /api              # API client (axios.js)
  /context          # AppContext (state management)
  /pages            # Page components
    Auth.jsx        # Login/Signup
    LandingPage.jsx # Landing page
    RequestService.jsx    # Create job request
    JobTracking.jsx # Track job status
    MechanicListing.jsx  # Browse mechanics
    MechanicDashboard.jsx # Mechanic dashboard
    Profile.jsx     # User profile
    Chat.jsx       # Chat messaging
    GoogleCallback.jsx    # OAuth callback

/backend             # Spring Boot app
  /src/main/java/com/roadsideassist
    /config         # Configuration classes
    /controller    # REST controllers
      AuthController.java   # /api/auth
      JobController.java  # /api/jobs
    /dto           # Data transfer objects
    /model         # MongoDB entities
    /repository    # Data repositories
    /security      # JWT & OAuth2
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signin` | Login | No |
| POST | `/api/auth/signup` | Register | No |
| POST | `/api/jobs/request` | Create job | Yes |
| GET | `/api/jobs/active` | Get active jobs | Yes |
| PUT | `/api/jobs/{id}/accept` | Accept job | Yes |
| PUT | `/api/jobs/{id}/location` | Update location | Yes |

## Running the Application

### Prerequisites
- Node.js 18+
- Java 17+
- MongoDB (local or Atlas)
- Maven

### Backend
```bash
cd backend
mvn spring-boot:run
```
- Server runs on `http://localhost:8081`
- MongoDB: `mongodb://localhost:27017/roadsideassist`

### Frontend
```bash
npm install
npm run dev
```
- Frontend runs on `http://localhost:5173`

## Environment Variables

### Backend (application.properties)
```properties
server.port=8081
spring.data.mongodb.uri=mongodb://localhost:27017/roadsideassist
roadsideassist.app.jwt-secret=YOUR_SECRET_KEY
spring.security.oauth2.client.registration.google.client-id=YOUR_GOOGLE_CLIENT_ID
spring.security.oauth2.client.registration.google.client-secret=YOUR_GOOGLE_CLIENT_SECRET
```

## Build for Production

### Frontend
```bash
npm run build
# Output: dist/
```

### Backend
```bash
cd backend
mvn package
# Output: target/roadside-assist-backend-0.0.1-SNAPSHOT.jar
```