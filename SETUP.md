# ResumeTailor AI — Setup Guide

## Prerequisites

- Node.js 20+ (22 recommended)
- npm
- Supabase account ([supabase.com](https://supabase.com))
- Groq API key ([console.groq.com](https://console.groq.com))

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Fill in your Supabase and Groq credentials in `.env.local`.

### 3. Set Up Supabase

Follow the instructions in `src/database/SETUP.md`:

1. Create a Supabase project
2. Run the SQL migration from `src/database/migrations/001_initial_schema.sql`
3. Create the `resumes` storage bucket with RLS policies
4. Enable email authentication

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Verify

1. Sign up with a test email
2. Upload a PDF or DOCX resume
3. Add a job description
4. Run an analysis from the dashboard

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key (client-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | No* | Service role key for admin operations |
| `GROQ_API_KEY` | Yes | Groq API key for AI features |

*Service role key is reserved for future admin features; not required for MVP.

## Troubleshooting

**"GROQ_API_KEY is not configured"** — Add your Groq API key to `.env.local` and restart the dev server.

**Upload fails** — Ensure the `resumes` storage bucket exists and RLS policies are applied.

**Auth redirect loop** — Check that `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct.

**PDF parsing fails** — Some image-based PDFs cannot be parsed. Try a text-based PDF or DOCX file.
