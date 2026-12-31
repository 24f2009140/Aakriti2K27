# AAKRITI 2K27 — Database-Agnostic Hackathon Registration Architecture & MongoDB Migration Design

This document describes the repository-based refactor keeping **Supabase PostgreSQL** active today while enabling a future migration to **MongoDB** without modifying frontend components or registration business logic.

---

## 1. Architecture Diagram

```mermaid
flowchart TD
    UI["HackathonRegisterPage.tsx<br/>(UI Only — Zero DB imports)"]
    Auth["AuthContext.tsx<br/>(Supabase Google OAuth / PKCE)"]
    Service["RegistrationService<br/>(Validation, Lifecycle, Error Handling)"]
    Repo["RegistrationRepository Interface<br/>(Database-Independent Contract)"]
    PgAdapter["SupabaseRegistrationRepository<br/>(ACTIVE — PostgreSQL + RLS)"]
    PgDB[("Supabase PostgreSQL<br/>public.hackathon_registrations")]
    MongoAdapter["Future: MongoRegistrationRepository<br/>(Server-Side Vercel API Only)"]
    MongoDB[("Future: MongoDB<br/>hackathon_registrations")]

    UI --> Auth
    UI --> Service
    Service --> Repo
    Repo -.implements.-> PgAdapter
    PgAdapter --> PgDB
    Repo -.future server-side impl.-> MongoAdapter
    MongoAdapter -.-> MongoDB
```

---

## 2. Folder Structure

```text
src/
├── domain/
│   └── registration.ts                     # Canonical model, errors, validation
├── repositories/
│   ├── registrationRepository.ts           # Database-independent contract
│   └── adapters/
│       └── supabaseRegistrationRepository.ts  # Active PostgreSQL adapter
├── services/
│   ├── registrationService.ts              # Business logic & lifecycle
│   └── hackathonRegistrationService.ts     # Composition root (adapter wiring)
├── lib/
│   └── supabase.ts                         # Supabase client (Auth + PG adapter)
├── context/
│   └── AuthContext.tsx                     # Google OAuth & session state
└── pages/
    └── HackathonRegisterPage.tsx           # Talks only to service + domain
```

---

## 3. Canonical Data Model (`src/domain/registration.ts`)

| Field | Type | Required | Validation / Constraint | Notes |
|---|---|---|---|---|
| `id` | `string` (UUID) | Yes | Unique internal PK | Separate from `registrationCode` |
| `userId` | `string` (UUID) | Yes | Unique per participant | Bound to verified auth identity |
| `certificateName` | `string` | Yes | Trimmed, 2–120 chars | Printed on certificate |
| `email` | `string` | Yes | Trimmed, lowercase, unique, 5–254 chars | From verified Google OAuth |
| `college` | `string` | Yes | Trimmed, 2–160 chars | Institution name |
| `department` | `string` | Yes | Trimmed, 2–120 chars | Branch / department |
| `academicYear` | `string` | Yes | Trimmed, 2–40 chars | Current academic year |
| `registrationCode` | `string` | Yes | Unique (`AK27-HACK-XXXXXX`) | Human-readable check-in ID |
| `createdAt` | `string` | Yes | ISO 8601 UTC timestamp | Normalized via `.toISOString()` |
| `updatedAt` | `string` | Yes | ISO 8601 UTC timestamp | Normalized via `.toISOString()` |

---

## 4. Constraint Ownership Matrix

| Guarantee | PostgreSQL (Active) | Application (`RegistrationService`) | Future MongoDB |
|---|---|---|---|
| Non-empty length validation | `CHECK` constraints | `validateRegistrationInput()` | JSON Schema `$jsonSchema` + API |
| Lowercase email normalization | `BEFORE INSERT` trigger | `normalizeEmail()` | Backend API + lowercase index |
| Unique `userId` | `UNIQUE (user_id)` | Duplicate error handling | Unique index `{ userId: 1 }` |
| Unique `email` | `UNIQUE INDEX (lower(email))` | Duplicate error handling | Unique index `{ email: 1 }` |
| Unique `registrationCode` | `UNIQUE (registration_code)` + atomic trigger | Preserved via repository | Unique index `{ registrationCode: 1 }` + retry loop |
| `registrationCode` generation | `BEFORE INSERT` trigger (`pgcrypto`) | Optional `registrationCode` field | Backend API (`crypto.randomBytes(3)`) |
| Owner-only read/insert | PostgreSQL **RLS** | Pre-flight auth check | Backend API JWT verification |
| No end-user update/delete | No RLS UPDATE/DELETE policy | Adapter maps `42501` → `UNAUTHORIZED` | Backend API returns `403` |

---

## 5. Future MongoDB Design (Not Yet Activated)

### Collection: `hackathon_registrations`

```json
{
  "_id": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "9c2e1f10-4b2a-4e2a-8b1e-1d2c3b4a5e6f",
  "certificateName": "Participant Full Name",
  "email": "participant@example.com",
  "college": "JNTUH University College of Engineering Manthani",
  "department": "CSE",
  "academicYear": "3rd Year",
  "registrationCode": "AK27-HACK-A1B2C3",
  "createdAt": ISODate("2027-01-10T09:15:30.000Z"),
  "updatedAt": ISODate("2027-01-10T09:15:30.000Z")
}
```

### Required Indexes

```javascript
db.hackathon_registrations.createIndex({ userId: 1 }, { unique: true, name: "uniq_user_id" });
db.hackathon_registrations.createIndex({ email: 1 }, { unique: true, name: "uniq_email" });
db.hackathon_registrations.createIndex({ registrationCode: 1 }, { unique: true, name: "uniq_reg_code" });
db.hackathon_registrations.createIndex({ createdAt: -1 }, { name: "idx_created_at_desc" });
```

*(Store UUID strings directly in `_id` instead of `ObjectId` so PostgreSQL UUIDs survive migration unchanged.)*

---

## 6. Migration & Reconciliation Strategy (PostgreSQL → MongoDB)

Do **not** run live dual-writes. When migrating:

1. **Freeze window (or final delta export):** Pause new writes briefly or export again after the cutover read.
2. **Export PostgreSQL:** Export `public.hackathon_registrations` ordered by `created_at ASC` to NDJSON/JSON (via `psql \copy` or Supabase Dashboard).
3. **Transform to canonical model:**
   - Map `snake_case` → `camelCase` (`user_id` → `userId`, `certificate_name` → `certificateName`, etc.).
   - Keep `id` verbatim as Mongo `_id` (UUID string).
   - Preserve `registration_code` verbatim as `registrationCode`.
   - Normalize `email` to `trim().toLowerCase()`.
   - Convert `created_at` / `updated_at` to UTC `Date` / ISO 8601 strings.
4. **Pre-import duplicate audit:** Fail fast if the export contains duplicate `id`, `userId`, `email`, or `registrationCode`.
5. **Idempotent bulk import:** Use MongoDB `bulkWrite` with `updateOne({ _id: doc._id }, { $setOnInsert: doc }, { upsert: true })` so re-running the import is safe.
6. **Reconciliation checks:**
   - Exact count match: `pg_count === mongo_count`.
   - Sample/full set comparison on `id`, `email`, and `registrationCode`.
   - Spot-check timestamps in UTC.
7. **Cutover:** Swap the composition root in `src/services/hackathonRegistrationService.ts` to an API-backed repository calling Vercel serverless functions (`/api/hackathon/register`, `/api/hackathon/me`), then verify live registration end-to-end before retiring PG writes.

---

## 7. Security & Vercel Deployment Considerations

- **Never connect to MongoDB from the browser.** When MongoDB is activated, credentials (`MONGODB_URI`, `MONGODB_DB_NAME`) must live strictly in server-side Vercel Environment Variables (no `VITE_` prefix).
- **Verified identity on the backend:** Every Vercel serverless function must verify the caller's Google/Supabase JWT (`Authorization: Bearer <token>`) and derive `userId` and `email` from the verified token — never trusting `userId` or `email` sent in the request body.
- **No persistent local files / long-running servers:** Vercel serverless functions are stateless; cache the MongoDB client across warm invocations on `globalThis`.

---

## 8. Honest Portability Boundaries

**Already portable (zero component/service changes):**
- `HackathonRegisterPage.tsx`
- `Registration` domain model & validation (`src/domain/registration.ts`)
- `RegistrationService` business rules & duplicate handling
- `RegistrationRepository` contract

**Still database/provider-specific (requires work at MongoDB cutover):**
- Authentication (`AuthContext.tsx` currently uses Supabase Auth PKCE).
- `SupabaseRegistrationRepository` (replaced by an HTTP adapter calling Vercel API routes).
- Server-side Vercel API routes (`/api/...`) + MongoDB driver (`mongodb`) — intentionally **not** installed or created yet.
- Atomic `registration_code` generation (currently a PostgreSQL trigger; moves into the API handler).
- RLS enforcement (replaced by JWT verification + owner checks in the API handler).
