# ResumeTailor AI — Deployment Guide

## Vercel Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial ResumeTailor AI setup"
git remote add origin https://github.com/your-username/resume-tailor-ai.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com) and import your repository
2. Framework preset: **Next.js**
3. Root directory: `.` (default)

### 3. Configure Environment Variables

In Vercel project settings → Environment Variables, add:

| Variable | Environment |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | Production |
| `GROQ_API_KEY` | Production, Preview |

### 4. Configure Supabase for Production

1. In Supabase → Authentication → URL Configuration:
   - **Site URL**: `https://your-domain.vercel.app`
   - **Redirect URLs**: Add `https://your-domain.vercel.app/**`

2. Verify RLS policies are active on all tables

3. Verify storage bucket policies are configured

### 5. Deploy

Vercel deploys automatically on push to `main`. Monitor the build logs for errors.

## Post-Deployment Checklist

- [ ] Sign up flow works on production URL
- [ ] Resume upload and storage works
- [ ] AI analysis returns results
- [ ] Cover letter generation works
- [ ] Mobile navigation functions correctly
- [ ] Dark mode renders properly
- [ ] No secrets exposed in client bundle

## Custom Domain (Optional)

1. Add domain in Vercel project settings
2. Update Supabase redirect URLs with custom domain
3. Update `Site URL` in Supabase auth settings

## Monitoring

- **Vercel Analytics**: Enable in project settings for performance monitoring
- **Supabase Dashboard**: Monitor database usage and auth metrics
- **Groq Console**: Monitor API usage and rate limits
