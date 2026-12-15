
## Run with Maven Wrapper (no separate Maven installation required)

The project includes `mvnw` and `mvnw.cmd`. Java 17 or newer is required. On the first run, the wrapper downloads Apache Maven 3.9.9; an internet connection is required for this initial download.

**Windows PowerShell:**

```powershell
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

**macOS/Linux:**

```bash
./mvnw clean install
./mvnw spring-boot:run
```

# Complaint Management System – Backend (FSD-15)

Spring Boot REST API for the T.I.M.E. FSD-15 assignment. Backend only; no frontend is included. Uses MongoDB persistence, JWT authentication and USER/SUPPORT role authorization.

## Requirements
- Java 17+
- Maven 3.9+ (or import `pom.xml` in VS Code/IntelliJ)
- MongoDB Atlas cluster or local MongoDB

## Configure and run (PowerShell)
1. Open this folder in VS Code.
2. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and a strong Base64-encoded `JWT_SECRET` (at least 32 decoded bytes).
3. Set environment variables in the terminal (Spring does not automatically load `.env`):

```powershell
$env:MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/complaint_management?retryWrites=true&w=majority"
$env:JWT_SECRET="<base64-secret-at-least-32-bytes>"
$env:JWT_EXPIRATION_MS="86400000"
$env:DEFAULT_SLA_HOURS="48"
```

4. Run:
```powershell
mvn spring-boot:run
```
 Server: `http://localhost:8080`.

## Roles and security
- Public: registration and login. Registration always creates `USER`; it cannot self-assign `SUPPORT`.
- `USER`: create complaints, view own complaints, submit feedback for own CLOSED complaints.
- `SUPPORT`: view all complaints, update complaint status, inspect audit logs, update SLA.
- Every protected API requires `Authorization: Bearer <JWT>`. Create the first SUPPORT account by registering a normal account, then securely changing that user's `role` to `SUPPORT` directly in MongoDB. Do not expose a public role-escalation endpoint.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register USER |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| POST | `/api/complaints` | USER | Raise complaint |
| GET | `/api/complaints/my` | USER | List own complaints |
| GET | `/api/complaints/{id}` | USER | Read own complaint |
| GET | `/api/support/complaints` | SUPPORT | List all complaints |
| PATCH | `/api/support/complaints/{id}/status` | SUPPORT | Move OPEN→IN_PROGRESS→CLOSED |
| GET | `/api/support/complaints/{id}/audit-logs` | SUPPORT | View complaint audit history |
| GET | `/api/support/workflow-config` | SUPPORT | Read SLA configuration |
| PUT | `/api/support/workflow-config/sla` | SUPPORT | Update SLA hours |
| POST | `/api/feedback/complaints/{complaintId}` | USER | Submit feedback after closure |

## Sample JSON
Register: `{"name":"Reshma","email":"user@example.com","password":"Password@123"}`

Login: `{"email":"user@example.com","password":"Password@123"}`

Create complaint: `{"title":"Internet connection issue","description":"Internet connection has been unavailable since this morning."}`

Update status: `{"status":"IN_PROGRESS"}` then `{"status":"CLOSED"}`

Feedback: `{"rating":5,"comment":"Issue resolved quickly."}`

## MongoDB collections
`users`, `complaints`, `feedbacks`, `audit_logs`, `workflow_config`, `counters`, `revoked_tokens`. The collections align with the supplied `project_db.md`. Complaint reference numbers are generated atomically by MongoDB counter document.

## Business rules implemented
- Complaints persist in MongoDB; no in-memory application storage.
- Users can read only complaints they created.
- Only SUPPORT can view all complaints or update status.
- Status transitions are restricted to `OPEN → IN_PROGRESS → CLOSED`; invalid transitions are rejected.
- Feedback is rejected unless the complaint is `CLOSED`; only its owner can submit it, and only one feedback document per complaint is allowed.
- Passwords are BCrypt hashed.
- Sensitive configuration is read from environment variables.
- Audit records are written for registration, complaint creation, status changes, feedback and SLA changes.

## Notes
- The assignment specifies JWT protection and role validation. This backend uses stateless JWTs. The `revoked_tokens` collection is included in the documented data model but a logout/revocation endpoint is not exposed in this starter backend.
- CORS is left at Spring defaults; configure allowed frontend origins when integrating a frontend.
- Run a full Maven build and test against your own Atlas cluster before submission.
