# Supabase Setup Guide

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and API keys from **Settings → API**

## 2. Run Database Migration

1. Open **SQL Editor** in Supabase dashboard
2. Copy and run the contents of `src/database/migrations/001_initial_schema.sql`
3. Verify tables appear in **Table Editor**: `profiles`, `resumes`, `job_descriptions`, `analyses`

## 3. Create Storage Bucket

1. Go to **Storage** in Supabase dashboard
2. Create a new bucket named `resumes`
3. Set it to **Private** (not public)
4. Run the storage policies from the bottom of the migration file in SQL Editor

Alternatively, run this SQL:

```sql
INSERT INTO storage.buckets (id, name, public) VALUES ('resumes', 'resumes', false);

CREATE POLICY "Users can upload own resumes"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view own resumes"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'resumes' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own resumes"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'resumes' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## 4. Configure Authentication

1. Go to **Authentication → Providers**
2. Enable **Email** provider
3. Disable email confirmation for development (optional): **Authentication → Settings → Enable email confirmations** → OFF

## 5. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

## 6. Verify Setup

After starting the dev server, sign up a test user and verify:
- Profile is auto-created in `profiles` table
- You can upload a resume to Storage
- RLS prevents accessing other users' data
