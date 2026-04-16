# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # tsc --noEmit (if added to package.json)
```

## Architecture

**Stack**: Next.js 16 (App Router) · TypeScript strict · Tailwind v4 · Redux Toolkit + RTK Query · Framer Motion · Shadcn/UI · Sonner toasts

### Key architectural decisions

**Tailwind v4** — No `tailwind.config.ts`. All colors/tokens are CSS custom properties in `src/app/globals.css` under `@theme inline { ... }`. Use `text-brand-navy`, `bg-income-green` etc. directly as Tailwind classes.

**RTK Query for all API calls** — `src/store/api/baseApi.ts` is the single RTK Query base. All API slices are injected via `baseApi.injectEndpoints()`. The base query wraps all requests with Authorization header and implements automatic token refresh on 401 (refreshes, retries once, then dispatches `logout()` and redirects to `/login`).

**Auth token flow**:
- Access token: Redux memory only (never persisted to localStorage/cookies)
- Refresh token: `localStorage['zk-refresh-token']` + `localStorage['zk-user']`
- Route protection: `zk-logged-in=1` cookie, read by `src/middleware.ts` (Next.js Edge)
- On app load: `HydrateAuth` client component (inside `Providers`) dispatches `hydrateAuth(hydrateAuthFromStorage())` to rehydrate user + refreshToken from localStorage

**Route groups**:
- `(auth)/` — login, register — no bottom nav, centered layout
- `(app)/` — all authenticated pages — TopBar + BottomNav shell
- `share/[userId]/` — public share card, SSR, no auth required

**Store**: `src/store/index.ts` — registers `authReducer`, `onboardingReducer`, and `baseApi.reducer`. All API modules must be imported in `store/index.ts` (even if not used elsewhere) to register their endpoints.

**Environment**: Single env var `NEXT_PUBLIC_API_URL` — backend base URL without trailing slash. Copy `.env.local.example` → `.env.local`.

### File organization

```
src/
  app/
    (app)/          # Authenticated app pages
    (auth)/         # Login / register
    share/[userId]/ # Public share card (server component)
    globals.css     # Tailwind v4 theme + global styles
    layout.tsx      # Root layout (Providers wrapper)
  components/
    common/         # Providers, LoadingSpinner, EmptyState, SubscriptionGate
    daily/          # StreakBanner, TaskCard, WeekDots, AiInsightCard
    income/         # GoalProgressBar, IncomeChart, LogIncomeForm, FirstPkrCelebration
    landing/        # HeroSection, LiveCounter, HowItWorks, SuccessStories, PricingSection
    recommendations/# RecommendationCard, ActionPlanView, MatchScoreBar
    onboarding/     # OnboardingWizard + step components
    layout/         # TopBar, BottomNav
    ui/             # Shadcn components (do not modify manually)
  store/
    api/            # RTK Query endpoint slices (one file per domain)
    slices/         # auth.slice.ts, onboarding.slice.ts
    hooks.ts        # useAppSelector, useAppDispatch
    index.ts        # Store configuration + all API imports
  types/            # TypeScript interfaces (api.types, user.types, income.types, etc.)
  lib/
    utils/          # cn(), formatPkr(), formatDate()
    validations/    # Zod schemas
  middleware.ts     # Edge middleware — cookie-based route protection
```

### RTK Query tags

Tags used for cache invalidation: `User`, `Streak`, `DailyTasks`, `IncomeStats`, `IncomeLogs`, `Community`, `Leaderboard`, `ShareCard`

### Subscription tiers

`free` | `pro` | `plus` | `b2b` — gated via `selectSubscriptionTier` selector. Use `<SubscriptionGate minTier="pro">` to wrap premium UI.

### PKR formatting

Use `formatPkr(amount, compact?)` from `@/lib/utils/formatPkr`. Compact mode: `85K`, `1.2M`. Full: `₨85,000`.

### Optimistic updates

`completeTask` mutation in `tasksApi.ts` uses `onQueryStarted` + `updateQueryData` for immediate UI update with `undo()` on failure. Follow this pattern for other mutations where instant feedback matters.

### First-earning celebration

`FirstPkrCelebration` component fires canvas-confetti on mount. Triggered when `logIncome` response has `isFirstEarning: true`. Shown in `income/log/page.tsx`.
