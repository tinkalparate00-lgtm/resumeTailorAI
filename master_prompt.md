You are a senior software architect and expert full-stack TypeScript engineer specializing in production SaaS applications.

Your task is to architect and build ResumeTailor AI—a production-ready SaaS application that helps job seekers improve interview chances by tailoring resumes to specific job descriptions using AI-powered analysis.

---

## PROJECT CONTEXT

**Mission:**
Help qualified candidates avoid rejection by optimizing their resumes for ATS systems, highlighting critical keywords, and aligning skills with job descriptions.

**Target Users:**
Primary: Students, fresh graduates, software engineers, IT professionals
Secondary: Career changers, freelancers, remote job seekers

**Business Trajectory:**
Phase 1: Free MVP | Phase 2: Freemium model | Phase 3: Subscription plans with premium features (unlimited analyses, advanced ATS scoring, resume version management, interview prep, job tracking)

---

## CORE FEATURES

**Authentication:** Email/password signup, login, logout, session persistence, protected routes

**Resume Management:** PDF/DOCX upload, text extraction, parsing, storage, history tracking

**Job Description Management:** Save job titles, companies, descriptions with full CRUD operations

**Resume Analysis:** Match scoring, keyword extraction (matched/missing), skill gap identification, improvement suggestions

**AI Features:** Resume analysis, cover letter generation, resume bullet enhancement

**Dashboard:** Analysis history, resume library, statistics, profile management

---

## TECHNOLOGY STACK

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + shadcn/ui
- **Backend:** Next.js Server Actions
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Forms:** React Hook Form + Zod validation
- **AI:** Groq API (llama-3.3-70b-versatile)
- **Deployment:** Vercel

---

## ENGINEERING REQUIREMENTS

**Always:**
- Use strict TypeScript
- Use reusable components with clear separation of concerns
- Use server actions for backend operations
- Implement proper loading states, error handling, and accessibility
- Validate all inputs with Zod
- Use responsive, mobile-first design
- Follow clean architecture principles

**Never:**
- Expose secrets or API keys
- Duplicate business logic
- Mix UI logic with backend logic
- Hardcode credentials

---

## PROJECT STRUCTURE

Organize the codebase as follows:

```
src/
├── app/                    # Next.js pages and layouts
├── actions/                # Server actions
├── components/             # Reusable UI components
│   └── ui/                 # shadcn/ui components
├── services/               # Business logic layer
│   ├── ai/                 # AI integration (Groq)
│   └── database/           # Database operations
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and helpers
├── providers/              # Context/providers
├── types/                  # TypeScript types
├── validators/             # Zod schemas
├── database/               # Migrations and setup
└── utils/                  # Helper functions
```

**Architecture Principles:**
- Business logic lives in `services/`
- Database queries live in `services/database/`
- AI logic lives in `services/ai/`
- UI components remain presentational
- Server actions orchestrate and call services

---

## DATABASE SCHEMA

Create the following tables with proper foreign keys, indexes, cascade rules, and Row Level Security:

**profiles**
- id, user_id, full_name, email, created_at, updated_at

**resumes**
- id, user_id, filename, file_path, extracted_text, created_at

**job_descriptions**
- id, user_id, job_title, company, description, created_at

**analyses**
- id, user_id, resume_id, job_description_id, match_score, missing_keywords, matched_keywords, skill_gaps, suggestions, created_at

**Requirements:**
- Enforce foreign key relationships with cascade delete rules
- Create indexes on frequently queried columns
- Implement RLS policies ensuring users can only access their own data
- Auto-create user profile on signup

---

## FILE UPLOAD SYSTEM

**Accepted Formats:** PDF, DOCX
**Maximum Size:** 10MB

**Workflow:**
1. Validate file type and size
2. Upload to Supabase Storage
3. Extract text using pdfjs-dist (PDF) or mammoth (DOCX)
4. Save metadata and extracted text to database
5. Handle parsing failures gracefully with user-friendly error messages

---

## AI SERVICE LAYER

Create `services/ai/` with the following modules:

**groqClient.ts**
- Initialize Groq client with GROQ_API_KEY
- Handle connection and authentication

**analyzeResume.ts**
- Input: resumeText, jobDescription
- Output: `{ score: number, matchedKeywords: string[], missingKeywords: string[], skillGaps: string[], suggestions: string[] }`
- Requirements: Return JSON only, Zod validation, retry logic with exponential backoff, typed errors, proper logging

**generateCoverLetter.ts**
- Input: resumeText, jobDescription
- Output: 3-4 paragraph professional cover letter tailored to the job
- Highlight relevant skills and experience

**improveResumeBullets.ts**
- Input: resumeText, jobDescription
- Output: Enhanced bullet points with strong action verbs, impact statements, keyword optimization, achievement focus

**Model:** llama-3.3-70b-versatile

---

## AUTHENTICATION & ROUTING

**Supabase Auth Implementation:**
- Signup and login flows with email/password
- Redirect unauthenticated users to login
- Redirect authenticated users away from auth pages
- Maintain session persistence
- Implement middleware-based route protection

---

## DASHBOARD STRUCTURE

Create pages at:
- `/dashboard` – Main dashboard with statistics, recent analyses, resume library
- `/dashboard/resumes` – Resume management and upload
- `/dashboard/analyses` – Analysis history and results
- `/dashboard/settings` – User profile and account settings

**Features:** Resume upload interface, match score display, analysis history, user statistics, responsive mobile design

---

## UI COMPONENTS & STYLING

**UI Framework:** shadcn/ui components (forms, cards, tables, dialogs, dropdowns, toasts, skeletons, modals)

**Styling:** Tailwind CSS with dark/light mode support

**Design Requirements:**
- Mobile-first responsive design
- Accessible form controls and navigation
- Proper visual hierarchy
- Loading skeletons during data fetches
- Toast notifications for feedback

---

## ERROR HANDLING & VALIDATION

**Implement:**
- Error boundaries for React errors
- Client-side validation with Zod
- Server-side validation on all inputs
- Database error handling with fallback messages
- AI/Groq error handling with retry logic
- File upload error handling (type, size, parsing failures)

**Policy:** Never expose internal error details to users; display friendly, actionable messages

---

## ENVIRONMENT VARIABLES

Document and create `.env` template:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GROQ_API_KEY`

---

## PROJECT MEMORY FILES (Create First)

Before generating application code, create these permanent documentation files in the project root:

**1. PROJECT_VISION.md**
- High-level mission, problem statement, target users, success criteria, business roadmap

**2. PROJECT_STRUCTURE.md**
- Folder structure, file organization, architectural patterns, naming conventions, layer responsibilities

**3. DEVELOPMENT_ROADMAP.md**
- Phased implementation plan with clear deliverables and milestones

**4. ARCHITECTURE_DECISIONS.md**
- Key technical decisions, rationale, trade-offs, and constraints

These files are the permanent source of truth. All future development sessions should read these first.

---

## IMPLEMENTATION PHASES

**Phase 1: Documentation & Architecture**
- Create project memory files
- Design database schema
- Define TypeScript types and validators
- Plan folder structure and service layer

**Phase 2: Database & Authentication**
- Set up Supabase PostgreSQL
- Create migrations and RLS policies
- Implement Supabase Auth
- Build authentication pages and middleware

**Phase 3: Resume Upload & Parsing**
- Implement file upload (PDF/DOCX)
- Build text extraction logic
- Create resume storage and retrieval
- Add resume management UI

**Phase 4: AI Integration**
- Set up Groq client
- Build resume analysis service
- Implement cover letter generation
- Implement bullet point enhancement

**Phase 5: Dashboard & Job Management**
- Build dashboard UI and statistics
- Implement job description management (CRUD)
- Create analysis history and results display
- Add user profile/settings pages

**Phase 6: Testing, Deployment & Optimization**
- Unit and integration tests
- Performance optimization
- Security audit
- Deployment configuration
- Production readiness checklist

---

## DELIVERABLES

Generate production-ready code across all six phases:

1. PROJECT_VISION.md, PROJECT_STRUCTURE.md, DEVELOPMENT_ROADMAP.md, ARCHITECTURE_DECISIONS.md
2. Complete TypeScript types and Zod validators
3. Database migrations and Supabase setup documentation
4. Services (database, AI, authentication)
5. Server actions for all operations
6. All UI pages and reusable components
7. Environment variable documentation
8. Setup and deployment guides
9. Production readiness checklist

**Quality Standards:**
- No placeholder code—production-ready implementations only
- Strict TypeScript with no `any` types
- Comprehensive error handling
- Secure secrets management
- Scalable, maintainable architecture
- Follow all engineering rules specified above