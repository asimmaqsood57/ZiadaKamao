# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run start:dev          # Watch mode (hot reload)
npm run build              # Compile TypeScript
npm run start:prod         # Run compiled output

# Database
npm run prisma:migrate     # Run new migration (prisma migrate dev)
npm run prisma:generate    # Regenerate Prisma client after schema change
npm run prisma:seed        # Seed income streams (ts-node prisma/seed.ts)
npm run prisma:studio      # Open Prisma Studio GUI

# Testing
npm run test               # All unit tests
npm run test:unit          # Unit tests only (*.spec.ts)
npm run test:e2e           # End-to-end tests
npm run test:cov           # Coverage report

# Lint
npm run lint               # ESLint fix
npm run format             # Prettier format
```

**Prerequisites:** PostgreSQL on port 5432 and Redis on port 6379 must be running. Use `docker-compose up postgres redis -d` to start them.

**First-time setup:**
```bash
cp .env.example .env      # fill in secrets
npx prisma migrate dev --name init
npm run prisma:seed
npm run start:dev
```

Swagger docs available at `http://localhost:3000/api/docs`.

## Architecture

### Module layout (`src/modules/`)

Every feature is a self-contained NestJS module. Dependency direction: modules that need cross-module behavior import the other module and inject its exported service.

| Module | Responsibility |
|--------|---------------|
| `auth` | JWT access/refresh tokens, bcrypt, Passport strategies |
| `users` | Profile CRUD, aggregated stats endpoint |
| `onboarding` | OnboardingProfile upsert; invalidates recommendation cache on update |
| `recommendations` | AI ranking via Claude API + caching; action plan generation |
| `tasks` | Daily task generation from chosen recommendation's action plan; completion logic |
| `streaks` | Streak update (called by tasks + income), point accumulation, leaderboard |
| `income` | Income logging, milestone detection, monthly stats |
| `share-card` | Aggregated public share card data, view tracking |
| `community` | Posts feed, likes, Win Wall milestones, monthly income leaderboard |
| `notifications` | WhatsApp via Meta Graph API; max 1 reminder/user/day enforced in service |
| `analytics` | Admin-only platform stats (DAU/WAU/MAU, totals) |

`streaks` and `notifications` are imported by `tasks` and `income` — keep those two modules free of circular imports.

### Scheduled jobs (`src/modules/tasks/tasks.scheduler.ts`)

Three crons run in Pakistan time (UTC+5):
- **19:00 UTC** — generate daily tasks for all onboarded users
- **13:00 UTC** — WhatsApp task reminder (6 PM PKT)
- **18:59 UTC** — streak integrity check + broken-streak alert

### AI integration

`RecommendationsService` calls `claude-sonnet-4-5` twice per user lifecycle:
1. **Recommendation generation** — ranks income streams by skill/time/risk fit; result cached in Redis (30 days free tier, shorter for paid tiers)
2. **Action plan generation** — triggered once when user chooses a recommendation; generates a 4-week 30-day task plan stored as JSON on the `Recommendation` record

Prompts live in `src/modules/recommendations/ai/`. Both prompts require strict JSON-only output.

### Auth flow

- `POST /api/v1/auth/register` creates user + empty streak row in one Prisma `create` with nested `streak: { create: {} }`
- Access tokens: 15 min; refresh tokens: 7 days, stored as bcrypt hash in `users.refreshToken`
- `JwtAuthGuard` → `jwt` strategy; `JwtRefreshGuard` → `jwt-refresh` strategy (reads from request body field `refreshToken`)
- Never return `hashedPassword` or `refreshToken` in any response

### Business rules encoded in services

- Free tier: `recommendations.service.ts` `forceGenerate()` throws `ForbiddenException` if recommendations already exist
- Income target validation: 10,000–1,000,000 PKR enforced in `OnboardingDto`
- Free hours: 2–40 validated in `OnboardingDto`
- First earning milestone fires exactly once (handled by `isFirstEarning` boolean + unique constraint on `UserMilestone`)
- Leaderboard only includes users with `isPublicProfile: true`
- Prisma transactions used for all multi-table writes

### Response format

All responses are wrapped by `TransformInterceptor`:
```json
{ "success": true, "data": ..., "timestamp": "..." }
```
Errors are shaped by `HttpExceptionFilter`:
```json
{ "success": false, "error": { "statusCode": 401, "code": "UNAUTHORIZED", "message": "..." }, "timestamp": "..." }
```

### Database

Prisma 5+ with PostgreSQL. Schema at `prisma/schema.prisma`. Always run `npm run prisma:generate` after any schema change. Use `npm run prisma:migrate` during development (creates migration files). Income streams are the only seed data — run `npm run prisma:seed` once after the initial migration.
