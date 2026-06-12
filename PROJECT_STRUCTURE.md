# ResumeTailor AI — Project Structure

## Folder Organization

```
src/
├── app/                    # Next.js App Router pages and layouts
│   ├── (auth)/             # Auth route group (login, signup)
│   ├── dashboard/          # Protected dashboard routes
│   ├── api/                # API routes (if needed)
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── actions/                # Server actions (orchestration layer)
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui primitives
│   ├── auth/               # Auth-specific components
│   ├── dashboard/          # Dashboard components
│   └── shared/             # Shared layout components
├── services/               # Business logic layer
│   ├── ai/                 # Groq AI integration
│   └── database/           # Supabase database operations
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (supabase clients, cn helper)
├── providers/              # React context providers
├── types/                  # TypeScript type definitions
├── validators/             # Zod validation schemas
├── database/               # SQL migrations and setup docs
└── utils/                  # Helper functions (file parsing, etc.)
```

## Layer Responsibilities

### `app/` — Presentation Routes
- Page components and route layouts only
- Fetch data via server actions or direct service calls in Server Components
- No business logic

### `actions/` — Server Actions
- Validate inputs with Zod
- Authenticate user context
- Orchestrate service calls
- Return typed results with error handling

### `services/` — Business Logic
- **`services/database/`**: All Supabase queries, RLS-aware operations
- **`services/ai/`**: Groq client, analysis, cover letter, bullet enhancement
- Pure functions where possible; no React dependencies

### `components/` — UI
- Presentational components receiving props
- Form components using React Hook Form + Zod
- shadcn/ui primitives in `components/ui/`

### `validators/` — Input Validation
- Zod schemas for all user inputs
- Shared between client forms and server actions

### `types/` — TypeScript Types
- Database row types, API response types, domain models
- Strict typing; no `any`

## Naming Conventions

| Entity | Convention | Example |
|--------|------------|---------|
| Files | kebab-case | `analyze-resume.ts` |
| Components | PascalCase | `ResumeUploadForm.tsx` |
| Functions | camelCase | `analyzeResume` |
| Types/Interfaces | PascalCase | `AnalysisResult` |
| Constants | UPPER_SNAKE_CASE | `MAX_FILE_SIZE` |
| Server actions | camelCase with `Action` suffix optional | `createAnalysis` |

## Architectural Patterns

1. **Server Actions over API Routes** — Primary backend interface for mutations and data fetching
2. **Service Layer** — Business logic isolated from UI and transport
3. **RLS-First Security** — Database enforces row-level security; app layer validates user context
4. **Optimistic UI** — Loading states and skeletons for all async operations
5. **Error Boundaries** — Graceful degradation for React errors

## Import Order

1. React / Next.js
2. Third-party libraries
3. Internal services and actions
4. Components
5. Types and validators
6. Utils and lib
