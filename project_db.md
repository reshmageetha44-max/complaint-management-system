# COMPLAINT MANAGEMENT SYSTEM – DATABASE DOCUMENTATION

## 1. Collection names and number of sample documents

| Collection Name | Number of Sample Documents |
|---|---:|
| users | 3 |
| complaints | 5 |
| feedbacks | 2 |
| audit_logs | 5 |
| workflow_config | 1 |
| counters | 1 |
| revoked_tokens | 0 |

*Note: These are sample counts for documentation purposes, not actual database records.*

---

## 2. Collection names and why they exist

| Collection Name | Why it exists |
|---|---|
| users | Stores registered users and support staff details, including name, email, password and role. |
| complaints | Stores complaints raised by users, including title, description, complaint number and current status. |
| feedbacks | Stores ratings and comments submitted by users after their complaints are closed. |
| audit_logs | Stores records of important activities performed by users and support staff. |
| workflow_config | Stores complaint workflow settings, such as the allowed SLA duration. |
| counters | Generates unique complaint reference numbers. |
| revoked_tokens | Stores invalidated login tokens until they expire. |

---

## 3. ER diagram

```mermaid
erDiagram

    USERS ||--o{ COMPLAINTS : raises
    USERS o|--o{ COMPLAINTS : handles
    USERS o|--o{ COMPLAINTS : updates
    COMPLAINTS ||--o| FEEDBACKS : receives
    USERS ||--o{ FEEDBACKS : submits
    USERS ||--o{ AUDIT_LOGS : performs
    COMPLAINTS ||--o{ AUDIT_LOGS : has
    USERS ||--o{ REVOKED_TOKENS : has
    USERS ||--o{ WORKFLOW_CONFIG : updates
    WORKFLOW_CONFIG ||--o{ COMPLAINTS : configures
    COUNTERS ||--o{ COMPLAINTS : generates

    USERS {
        ObjectId _id PK
        string name
        string email
        string password
        string role
    }

    COMPLAINTS {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId assignedSupportId FK
        ObjectId updatedBy FK
        string complaintNumber
        string title
        string description
        string status
    }

    FEEDBACKS {
        ObjectId _id PK
        ObjectId complaintId FK
        ObjectId userId FK
        number rating
        string comment
    }

    AUDIT_LOGS {
        ObjectId _id PK
        ObjectId actorUserId FK
        string entityType
        ObjectId entityId
        string action
    }

    WORKFLOW_CONFIG {
        ObjectId _id PK
        ObjectId updatedBy FK
        number slaHours
    }

    COUNTERS {
        ObjectId _id PK
        number seq
    }

    REVOKED_TOKENS {
        ObjectId _id PK
        ObjectId userId FK
        string token
        date expiresAt
    }
```

---

## 4. Relationships – 9 essential relationships

Cardinality: 1:M means one-to-many.

| No. | Relationship | Type | Field / implementation | Meaning |
|---|---|---|---|---|
| 1 | Users → Complaints (creator) | 1:M | complaints.userId | One user can raise many complaints; each complaint has one creator. |
| 2 | Users → Complaints (support staff) | 1:M | complaints.assignedSupportId | One support staff member can handle many complaints; a complaint may have zero or one assigned support staff member. |
| 3 | Users → Complaints (status updater) | 1:M | complaints.updatedBy | One support staff member can update the status of many complaints; the field records who last updated the complaint. |
| 4 | Users → Audit logs | 1:M | audit_logs.actorUserId | One user can perform many logged activities; an audit entry records the user who performed the action. |
| 5 | Complaints → Audit logs | 1:M | audit_logs.entityType + entityId | One complaint can have many audit entries; the entity fields identify which complaint an audit entry refers to. |
| 6 | Users → Revoked tokens | 1:M | revoked_tokens.userId | One user can have many revoked tokens; each revoked token belongs to a user. |
| 7 | Users → Workflow settings | 1:M (normally one settings document) | workflow_config.updatedBy | Records the support user who last updated the workflow settings. |
| 8 | Workflow settings → Complaints | 1:M (copied value) | workflow_config.slaHours → complaints.dueAt | The configured SLA duration is used to calculate a complaint's due date. The calculated due date is stored in the complaint. |
| 9 | Counter → Complaints | 1:M (generated value) | counters.seq → complaints.complaintNumber | The counter generates unique complaint numbers. The generated number is stored in the complaint; it is not a foreign-key reference. |

