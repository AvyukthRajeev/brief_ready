# BriefReady

BriefReady turns a vague client message into an evidence-backed brief. It quotes requests verbatim, separates **Confirmed**, **Unclear**, **Missing**, and **Unverified** requirements, asks targeted follow-up questions, and prepares an editable brief, deliverables checklist, progress tracker, and mind map—without inventing details.

> **Status:** Project scaffold only (no features implemented yet).

## Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, `react-router-dom`, `@xyflow/react`
- **Backend:** Vercel Serverless Functions (`/api`)
- **Validation & Data:** Zod, Firebase Admin SDK (`firebase-admin` / Firestore)
- **AI:** Google Gemini API (`@google/genai`)

## Folder Structure

```text
api/               Vercel serverless functions (currently returning 501)
  _lib/            Server-side helper stubs (firebase, gemini, verify, schema)
shared/            Shared TypeScript types (types.ts)
src/
  components/      Reusable UI components
  lib/             Client-side utilities
  mocks/           Mock data for development
  pages/           Route views (Home, Intake, Workspace)
tests/             Test suite
```

## Routes

- `/` — Home
- `/intake/:token` — Client intake view
- `/workspace/:token` — Freelancer workspace view

## API Endpoints (501 stubs)

- `/api/sessions`
- `/api/session`
- `/api/analyse`
- `/api/answer`
- `/api/submit`
- `/api/requirement`
- `/api/task`

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your credentials (never commit `.env` or `.env.local`):
   ```bash
   cp .env.example .env.local
   ```
3. Run the dev server or build:
   ```bash
   npm run dev
   npm run build
   ```

## Security

- `firestore.rules` denies all direct client reads and writes. All data access goes through server-side Vercel functions using `firebase-admin`.

## Team & Roles

- **Eklavya Sharma** – Frontend & UI/UX
- **Deepika A** – Backend & Data (Firebase Firestore)
- **Omjit Mitra** – AI & Prompt Engineering (Gemini API)
- **Avyukth Rajeev** – Repo Management, Testing, Deployment & Pitch

## Disclosures (AI & External Tools)

- Built with React, TypeScript, Vite, Tailwind CSS, and Firebase Firestore (Spark Free Tier).
- AI analysis powered by Google Gemini API (Free Tier).
- Code generation/assistance: [List tools used, e.g., Lovable / Bolt / Gemini / ChatGPT / Claude Pro].
