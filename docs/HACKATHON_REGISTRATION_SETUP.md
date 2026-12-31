# AAKRITI 2K27 — Hackathon Registration Setup Guide

This project uses **Supabase Auth (Google OAuth)** and **Supabase PostgreSQL** with **Row Level Security (RLS)**, deployed on **Vercel**.

No secrets are committed to Git. Follow the steps below to enable live Google sign-in and database persistence.

---

## 1. Create a Supabase Project

1. Sign in to [Supabase](https://supabase.com/dashboard) and click **New Project**.
2. Choose a name (e.g., `aakriti-2k27`), a strong database password, and a region near Hyderabad (e.g., `ap-south-1` Mumbai).
3. Wait for provisioning to complete.
4. Go to **Project Settings → API** and note:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **anon public key** (safe for browser use when RLS is enabled)
   - **Never** expose the `service_role` key in frontend code or `VITE_*` variables.

---

## 2. Database Schema & Migration

1. Open **Supabase Dashboard → SQL Editor → New query**.
2. Paste and run the full contents of:
   `supabase/migrations/001_hackathon_registrations.sql`
3. This creates:
   - Table `public.hackathon_registrations` with `CHECK` constraints and unique constraints on `user_id`, `lower(email)`, and `registration_code`.
   - Trigger `trg_hackathon_registration_before_insert` that binds every row to `auth.uid()` + verified JWT email and atomically generates a unique `AK27-HACK-XXXXXX` code.
   - Trigger `trg_hackathon_registration_updated_at`.
   - **Row Level Security (RLS)** enabled with policies allowing authenticated users to **read and insert only their own row**. No `UPDATE` or `DELETE` policies are granted to end users.

---

## 3. Google Cloud Project Setup

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project (e.g., `AAKRITI 2K27`).

### OAuth Consent Screen
1. Go to **APIs & Services → OAuth consent screen** (or **Google Auth Platform**).
2. Choose **External** (for any Google account) and click **Create**.
3. Enter:
   - App name: `AAKRITI 2K27`
   - User support email & Developer contact email: your email.
4. Add scopes: `openid`, `email`, `profile` (default Google Sign-In scopes).
5. While in **Testing** mode, add test Google accounts under **Test users**. Publish the app before public fest registrations open.

### Create OAuth 2.0 Client ID
1. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
2. Application type: **Web application**.
3. Name: `AAKRITI 2K27 Supabase Web`.
4. **Authorized JavaScript origins**:
   - `http://localhost:5173`
   - `https://<your-vercel-domain>`
5. **Authorized redirect URIs**:
   - `https://<project-ref>.supabase.co/auth/v1/callback`
   *(Copy the exact Callback URL shown in Supabase → Authentication → Providers → Google.)*
6. Save and copy the **Client ID** and **Client Secret**.

---

## 4. Configure Google Provider in Supabase

1. In Supabase Dashboard, go to **Authentication → Providers → Google**.
2. Toggle **Enable Sign in with Google**.
3. Paste the **Client ID** and **Client Secret** from Google Cloud Console.
4. Click **Save**.
5. Go to **Authentication → URL Configuration**:
   - **Site URL**: `https://<your-vercel-domain>` (or `http://localhost:5173` while developing locally).
   - **Redirect URLs** (add both):
     - `http://localhost:5173/hackathon/register`
     - `https://<your-vercel-domain>/hackathon/register`

---

## 5. Environment Variables

Copy `.env.example` to `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-public-key>
```

These same two variables must be added in **Vercel → Project → Settings → Environment Variables**.

---

## 6. Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/hackathon/register`.

---

## 7. Vercel Deployment

1. Import the GitHub repository into [Vercel](https://vercel.com/).
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Environment Variables.
4. Deploy. `vercel.json` is already included with SPA rewrites so refreshing `/hackathon/register` works directly.
5. After the first deploy, add the live `https://<your-vercel-domain>` origin in Google Cloud Console and `https://<your-vercel-domain>/hackathon/register` in Supabase Redirect URLs.

---

## 8. Notes

- **Email delivery**: Registration confirmation is shown on-screen with a copyable ID. Automated invitation emails / SMTP dispatch are intentionally **not** enabled yet.
- **Countdown date**: Configured in a single place: `src/config/hackathonConfig.ts` (`countdownTargetIso`).
