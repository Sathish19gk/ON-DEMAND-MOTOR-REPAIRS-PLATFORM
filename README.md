# On Demand Motor Repairs Platform

A full-stack platform connecting vehicle owners with mechanics for on-demand motor repair and roadside assistance: service requests, mechanic listing and dashboards, job tracking, chat, and payments.

## Tech stack
- **Frontend:** React + Vite, React Router, Tailwind CSS
- **Backend:** Java, Spring Boot, Spring Security (JWT + Google OAuth2), WebSocket, REST APIs
- **Database:** MySQL with Spring Data JPA / Hibernate

## Structure
- `src/` — React frontend (pages: landing, auth, request service, mechanic listing/dashboard, job tracking, chat, profile)
- `backend/` — Spring Boot backend (`com.roadsideassist`: controllers, models, repositories, security)

## Configuration
Copy the environment variables below and set your own values; never commit real secrets.
Backend reads `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` (see `backend/src/main/resources/application.properties`).

## Run locally
Frontend: `npm install && npm run dev`
Backend: configure MySQL, then run the Spring Boot app in `backend/` (Maven project, `pom.xml`).
