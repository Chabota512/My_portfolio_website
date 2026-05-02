# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Chabota Mwenda's engineering portfolio website with Gemini AI-powered project analyzer and a protected admin dashboard for content editing and AI chat.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect with PKCE, sessions in PostgreSQL)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: Gemini via Replit AI Integrations (`@workspace/integrations-gemini-ai`)

## Database Tables

- `sessions` — auth sessions (required for Replit Auth)
- `users` — authenticated users
- `conversations` — Gemini AI chat conversations
- `messages` — Gemini AI chat messages
- `portfolio_content` — editable portfolio content sections (overrides defaults)

## Artifacts

### Portfolio (`artifacts/portfolio`)
- React + Vite frontend, serves at `/`
- **Public side** (`/`): Single-page portfolio for visitors — Hero, What I Do, Featured Projects, Explorations, Skills, Achievements, About, AI Analyzer, Contact
- **Admin side** (`/admin`): Protected dashboard (requires login)
  - Content Editor: Edit all portfolio sections live (Hero, Projects, Skills, etc.) and save to database
  - AI Chat: Full Gemini conversation interface with real-time streaming
- Default content lives in `artifacts/portfolio/src/data/portfolioData.ts` — used as fallback when DB has no override
- Edited content is stored in the `portfolio_content` DB table (keyed by section name)

### API Server (`artifacts/api-server`)
- Express 5 server, serves at `/api`
- Auth routes: `GET /api/auth/user`, `GET /api/login`, `GET /api/callback`, `GET /api/logout`
- Admin routes (auth-protected): `GET /api/admin/content`, `PUT /api/admin/content`
- Portfolio routes: `POST /api/portfolio/analyze`
- Gemini routes: conversations, messages (SSE streaming), image generation

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
  - **Note**: After codegen, immediately run: `echo 'export * from "./generated/api";' > lib/api-zod/src/index.ts`
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Updating the Portfolio Content

**Via the admin dashboard (recommended):** Go to `/admin`, log in, and use the Content Editor to update any section. Changes are saved to the database immediately.

**Via the data file (code-level defaults):** Edit `artifacts/portfolio/src/data/portfolioData.ts`. These are the defaults shown when no database override exists.

## How the Admin Works

1. Navigate to `/admin`
2. Click "Log In" — you'll be redirected to authenticate with your Replit account
3. After auth, you're taken back to the admin dashboard
4. Use **Content Editor** to edit any section and hit Save
5. Use **AI Chat** to have Gemini help with project descriptions, feedback, brainstorming, etc.
6. Visitors at `/` only see the public portfolio — they never see or have access to the admin

## Libs

- `lib/db` — Drizzle ORM schema and client
- `lib/api-spec` — OpenAPI spec (source of truth for all endpoints)
- `lib/api-zod` — generated Zod schemas for server-side validation
- `lib/api-client-react` — generated React Query hooks for frontend
- `lib/replit-auth-web` — `useAuth()` hook for browser-side auth state
- `lib/integrations-gemini-ai` — Gemini AI integration helpers
