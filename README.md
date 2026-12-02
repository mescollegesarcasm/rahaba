# RAHABA — Student Learning Platform Starter

**Brand:** RAHABA  
**Tagline:** Learn. Share. Grow.  
**Stack:** Next.js 14, React, TypeScript, Tailwind CSS, Supabase-ready.

This is the first complete front-end foundation for the RAHABA platform. It includes a responsive public landing page and navigable workspace pages for dashboard, AI tutor, notes, exams, planner, focus timer, community, scholarships, tools, admin placeholder, and settings.

## Important: what is and is not live
The UI and local interactions are implemented. The planner and focus timer work in the current browser session. Supabase schema/client scaffolding is included.

The following require credentials, backend implementation, content, and security testing before public launch:
- Account registration, login, password reset, and profile persistence
- Real AI responses and PDF analysis (server-side provider integration)
- Secure notes uploads, downloads, search, and moderation
- Online exams, verified question bank, scoring, and analytics
- Community posts, replies, reporting, and moderation
- Admin permissions, subscriptions, notifications, and persistent analytics

The interface does not pretend sample cards or counters are real user data.

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP and open the `rahaba-final-starter` folder in VS Code.
3. Open Terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Supabase setup
1. Create a Supabase project.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Copy `.env.example` to `.env.local` and fill in the values.
4. Open SQL Editor and run `supabase/schema.sql`.
5. Create a private Storage bucket named `notes`.
6. Before allowing uploads, add strict Storage policies for authenticated users, file size/type limits, and malware/content review.

Never put a Supabase service-role key or AI provider secret in a `NEXT_PUBLIC_` variable or browser code.

## AI provider integration
The AI tutor page is intentionally a safe UI placeholder. Implement a Next.js server route (for example `app/api/ai/route.ts`) that:
- reads the provider key from a server-only environment variable;
- authenticates and rate-limits the user;
- validates prompt length and file types;
- handles provider errors and usage limits;
- avoids exposing secrets or private uploaded files.

Add `GEMINI_API_KEY` (or another server-side provider key) to local environment variables and Vercel project environment settings only after implementing the server route.

## Before public launch
- Protect admin routes with server-side role checks.
- Review and test every Supabase Row Level Security policy.
- Add terms, privacy notice, copyright/reporting process, and community rules.
- Moderate uploaded notes and confirm uploaders have permission to share them.
- Add backups, rate limits, logging, accessibility checks, and mobile testing.
- Test signup, account recovery, storage permissions, and abuse cases.

## Deploy
Push the project to a private/public GitHub repository, import it into Vercel, and set environment variables. Deploy only after completing the security checklist above.

## Brand notes
The included RAHABA mark is a clean typographic starter mark. A dedicated polished logo asset and full brand kit can be added as the next design deliverable.
