# noble-oaks-api

NestJS REST API for the NobleOak Partners landing page and lead capture system.

## Prerequisites

- Node.js 18+
- npm 9+

## Setup & Running

```bash
npm install
npm run start:dev   # development with watch mode
# or
npm run start       # production-like (no watch)
```

The server starts on **http://localhost:4000**.

Lead submissions are persisted to `data/leads.json`, which is created automatically on first run.

---

## API Endpoints

### `GET /pages/:slug`

Returns a full landing page and its ordered sections.

**Example:** `GET /pages/home`

**Response 200:**
```json
{
  "id": "page-home-001",
  "slug": "home",
  "title": "NobleOak Partners",
  "sections": [
    { "id": "...", "type": "hero", "order": 1, "headline": "...", "subheading": "..." },
    { "id": "...", "type": "service-list", "order": 2, "title": "...", "items": [...] },
    { "id": "...", "type": "cta", "order": 3, "text": "...", "buttonLabel": "...", "buttonUrl": "..." },
    { "id": "...", "type": "lead-form", "order": 4, "title": "...", "description": "..." }
  ]
}
```

**Response 404:** slug not found

---

### `POST /leads`

Stores a lead form submission.

**Request body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "I would like to discuss wealth management options."
}
```

| Field     | Type   | Constraints          |
|-----------|--------|----------------------|
| `name`    | string | 2–100 characters     |
| `email`   | string | valid email format   |
| `message` | string | 10–2000 characters   |

**Response 201:** `{ "id": "uuid", "submittedAt": "ISO timestamp" }`

**Response 400:** field-level validation errors

---

## Architecture

```
src/
├── common/types/page-section.types.ts  # Discriminated union content model + Lead
├── database/
│   ├── database.module.ts              # Global module
│   ├── database.service.ts             # Single storage boundary
│   └── seed.ts                         # Home page seed data
├── pages/                              # GET /pages/:slug
├── leads/                              # POST /leads
├── app.module.ts
└── main.ts
```

### Content model

Sections use a discriminated union on `type`. New section types require only extending the union and adding a frontend component — no existing modules change.

### Storage

Pages are in-memory (seeded from code). Leads persist to `data/leads.json`.
