# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Chabota Mwenda's engineering portfolio website with Gemini AI-powered project analyzer.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (conversations, messages tables for Gemini chat)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: Gemini via Replit AI Integrations (`@workspace/integrations-gemini-ai`)

## Artifacts

### Portfolio (`artifacts/portfolio`)
- React + Vite frontend, serves at `/`
- Single-page portfolio for Chabota Mwenda (Mechatronics Engineer)
- All content lives in `artifacts/portfolio/src/data/portfolioData.ts` — edit this file to update projects, skills, achievements, etc.
- Sections: Hero, What I Do, Featured Projects, Explorations, Skills, Achievements, About, AI Analyzer, Contact
- Dark/light mode toggle
- AI Analyzer feature calls POST /api/portfolio/analyze

### API Server (`artifacts/api-server`)
- Express 5 server, serves at `/api`
- Routes:
  - `POST /api/portfolio/analyze` — Gemini AI project description analyzer
  - `GET/POST /api/gemini/conversations` — Gemini chat conversations
  - `GET/DELETE /api/gemini/conversations/:id` — Conversation management
  - `GET/POST /api/gemini/conversations/:id/messages` — Messages with SSE streaming
  - `POST /api/gemini/generate-image` — Image generation

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
  - **Note**: After codegen, immediately run: `echo 'export * from "./generated/api";' > lib/api-zod/src/index.ts` to fix the duplicate export issue
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Updating the Portfolio

To add or edit content, modify `artifacts/portfolio/src/data/portfolioData.ts`. This file contains:
- Your projects (featured and explorations)
- Skills by category
- Achievements and activities
- About section text
- Contact links

No design or component code needs to be touched for content updates.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
