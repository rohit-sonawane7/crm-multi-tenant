# NestJS Firestore Alignment Task

Minimal NestJS-style project to satisfy the alignment task:
- Firestore multi-tenant structure: /tenants/{tenantId}/leads/{leadId}
- Endpoints:
  - GET /api/board/:tenantId/:stageId
  - GET /api/leads/:tenantId/:leadId
- Seed script to create ~10 leads: `npm run seed`

## Setup

1. Copy `env.example` to `.env` and fill values.

2. Install dependencies:
   ```
   npm install
   ```
3. Seed sample data:
   ```
   npm run seed
   ```
4. Start server:
   ```
   npm start
   ```

## Notes

- This is a minimal scaffold using NestJS-style modules/controllers/services. It expects `firebase-admin` credentials.
- The project focuses on clarity and structure; adapt as needed.

## A Postman collection is included for easy testing:

File: crm-kanban.postman_collection.json

Import it into Postman to test the endpoints quickly.

It contains:
   (1)Get Leads by Stage → /api/board/tenant_1/new
   (2)Get Lead by ID → /api/leads/tenant_1/lead_1