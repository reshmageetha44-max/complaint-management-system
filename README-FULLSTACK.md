# Complaint Management System — Full Stack

This workspace contains the supplied Spring Boot backend plus a React/Vite frontend integrated with its REST APIs.

## Structure
- `backend-main/backend`: Spring Boot 3.4.2, Java 17, MongoDB, JWT
- `frontend`: React 18, Vite, React Router, Axios

## 1. Run backend (PowerShell)
Open VS Code terminal in `backend-main\backend`.

```powershell
$env:MONGODB_URI="YOUR_MONGODB_ATLAS_CONNECTION_STRING"
$env:JWT_SECRET="YOUR_BASE64_SECRET_WITH_AT_LEAST_32_DECODED_BYTES"
$env:JWT_EXPIRATION_MS="86400000"
$env:DEFAULT_SLA_HOURS="48"
$env:CORS_ALLOWED_ORIGINS="http://localhost:5173"
.\mvnw.cmd spring-boot:run
```
Backend: http://localhost:8080

Do not commit real MongoDB credentials or JWT secrets.

## 2. Run frontend (PowerShell)
Open a second VS Code terminal in `frontend`.

```powershell
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```
Frontend: http://localhost:5173

The frontend `.env` uses `VITE_API_BASE_URL=http://localhost:8080/api`. Change it only if your backend runs at another URL, then restart Vite.

## 3. First SUPPORT account
Public registration intentionally creates USER only. Register a normal account, then promote that account to SUPPORT directly in MongoDB Atlas:
1. Open database `complaint_management`.
2. Open collection `users`.
3. Find the registered user by email.
4. Change only `role` from `USER` to `SUPPORT`.
5. Log in again in the browser so a fresh JWT contains the SUPPORT role.

Never add a public role-selection field to registration.

## 4. Included frontend flows
- Register and login
- Role-based navigation to USER or SUPPORT dashboard
- USER: create complaint, view own complaints, submit feedback only for CLOSED complaints
- SUPPORT: view all complaints, advance OPEN → IN_PROGRESS → CLOSED, view audit logs
- JWT is attached as `Authorization: Bearer <token>` on API calls

## 5. Important notes
- Feedback visibility is controlled by the frontend, but the backend also enforces CLOSED status and complaint ownership.
- Status transitions are enforced by the backend. The UI does not offer invalid transitions.
- JWT is stored in browser localStorage in this starter implementation. For a production deployment, consider a stronger token-storage design and HTTPS.
- Test against your own Atlas database before deployment.
