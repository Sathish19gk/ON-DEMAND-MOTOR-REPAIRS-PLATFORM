# Agent Guide

## Project Map
- React 19 + Vite frontend: `src/`, routes in `src/App.jsx`, shared auth/job state in `src/context/AppContext.jsx`, API wrapper in `src/api/axios.js`.
- Spring Boot 3.5 + JPA/MySQL backend: `backend/src/main/java/com/roadsideassist/`, configuration in `backend/src/main/resources/application.properties`.
- Backend entry point: `backend/src/main/java/com/roadsideassist/RoadsideAssistApplication.java`.
- Read [PROJECT_DOCS.md](PROJECT_DOCS.md) for the feature/API overview and [README.md](README.md) for repository setup context.

## Run and Verify
- Frontend install/run: `npm install`, `npm run dev`, `npm run build`, `npm run lint`.
- Backend: `cd backend && mvn spring-boot:run`.
- Backend compile/tests: `cd backend && mvn clean compile` and `cd backend && mvn test`.
- Default URLs are `http://localhost:5173` for Vite and `http://localhost:8081` for Spring.
- MySQL is expected at `localhost:3306/Odmrp_1`; verify credentials/database availability before diagnosing unrelated application code.

## Architecture and Conventions
- Keep browser-facing API calls in `src/api/axios.js`; backend REST paths are relative to `/api`.
- Preserve role separation: `customer` routes use `/request`, `/mechanics`, `/booking-success`, `/connect`, `/tracking`; mechanic work uses `/mechanic-dashboard`.
- Spring REST classes belong in `controller/`, persistence in `repository/`, entities in `model/`, and authentication/JWT logic in `security/`.
- Use Spring constructor injection for services and repositories. Do not add `@Autowired` to a constructor or field when a single constructor can be used.
- Use JPA entities/repositories and DTOs as the current backend patterns; do not introduce a second persistence abstraction.
- Do not commit secrets or real MySQL, JWT, OAuth, or Google credentials. Use configuration/environment variables for deployment values.

## Changes and Validation
- Keep frontend and backend edits scoped to the owning feature; update matching REST paths and role handling together.
- Add or update focused tests near the touched backend controller/service behavior where test infrastructure permits.
- Run the narrowest relevant validation before broad checks: backend Maven compile/test or frontend lint/build.
- Do not upgrade the Spring Boot parent or change database technology unless the task explicitly requires it.
