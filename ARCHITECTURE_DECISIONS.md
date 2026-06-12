# ResumeTailor AI — Architecture Decisions

## ADR-001: Next.js 15 App Router

**Decision:** Use Next.js 15 with App Router as the full-stack framework.

**Rationale:**
- Server Components reduce client bundle size
- Server Actions eliminate need for separate API layer for most operations
- Built-in routing, layouts, and middleware for auth protection
- First-class Vercel deployment support

**Trade-offs:**
- App Router learning curve vs Pages Router
- Server Actions are newer; some patterns still evolving

---

## ADR-002: Supabase for Database, Auth, and Storage

**Decision:** Use Supabase PostgreSQL for data, Supabase Auth for authentication, and Supabase Storage for file uploads.

**Rationale:**
- Single platform for auth, database, and storage
- Row Level Security (RLS) enforces data isolation at database level
- Real-time capabilities available for future features
- Generous free tier for MVP

**Trade-offs:**
- Vendor lock-in to Supabase ecosystem
- RLS policies add complexity but provide defense-in-depth

---

## ADR-003: Groq API for AI Features

**Decision:** Use Groq API with `llama-3.3-70b-versatile` model for all AI operations.

**Rationale:**
- Fast inference speeds (critical for UX)
- Cost-effective for MVP phase
- JSON-mode capable for structured analysis output
- Single model simplifies prompt engineering

**Trade-offs:**
- Less capable than GPT-4 for nuanced writing
- Rate limits on free tier require retry logic

---

## ADR-004: Service Layer Pattern

**Decision:** Isolate business logic in `services/` directory; server actions orchestrate only.

**Rationale:**
- Testable business logic without React/Next.js dependencies
- Clear separation: UI → Actions → Services → Database/AI
- Reusable across server actions and potential future API routes

**Trade-offs:**
- Additional abstraction layer
- Must discipline team to not skip service layer

---

## ADR-005: Zod for Validation

**Decision:** Use Zod schemas in `validators/` shared between client and server.

**Rationale:**
- Single source of truth for validation rules
- TypeScript type inference from schemas
- AI response validation ensures structured output

**Trade-offs:**
- Schema duplication if not carefully shared
- Runtime validation overhead (negligible)

---

## ADR-006: shadcn/ui + Tailwind CSS

**Decision:** Use shadcn/ui component library with Tailwind CSS for styling.

**Rationale:**
- Copy-paste components (no dependency bloat)
- Full customization control
- Accessible primitives (Radix UI)
- Dark/light mode support built-in

**Trade-offs:**
- Components live in codebase (maintenance burden)
- Consistent design requires discipline

---

## ADR-007: File Parsing Strategy

**Decision:** Client-side text extraction using `pdfjs-dist` (PDF) and `mammoth` (DOCX) before upload.

**Rationale:**
- Reduces server compute for parsing
- Extracted text stored in database for fast analysis
- Original file preserved in Supabase Storage

**Trade-offs:**
- Large PDFs may slow client; fallback to server parsing possible
- pdfjs-dist adds to client bundle (lazy-loaded)

---

## ADR-008: Middleware-Based Auth Protection

**Decision:** Use Next.js middleware with Supabase session refresh for route protection.

**Rationale:**
- Runs before page render; no flash of protected content
- Centralized auth logic in `middleware.ts`
- Redirects unauthenticated users to login

**Trade-offs:**
- Edge runtime limitations for some Node.js APIs
- Must keep middleware lightweight

---

## Constraints

- **No `any` types** — Strict TypeScript throughout
- **No exposed secrets** — API keys server-side only
- **No internal errors to users** — Friendly, actionable error messages
- **10MB file limit** — Enforced client and server side
- **RLS mandatory** — All tables have user-scoped policies
