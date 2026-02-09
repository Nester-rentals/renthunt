# CLAUDE.md - RentHunt AI Assistant Guide

## Project Overview

RentHunt is a mobile-first apartment rental platform with roommate compatibility matching. It is a React SPA (no backend yet) targeting the Israeli rental market, with English/Hebrew bilingual support including RTL layout.

**Current status**: Frontend MVP with mock data. No backend, no auth, no database.

## Tech Stack

- **Framework**: React 19 + TypeScript 5.8 (strict mode)
- **Bundler**: Vite 7 with SWC
- **Styling**: TailwindCSS 4 + shadcn/ui (new-york style, Radix primitives)
- **State**: Zustand 5 with `persist` middleware (localStorage)
- **Routing**: React Router DOM 7 (createBrowserRouter)
- **Forms**: React Hook Form + Zod validation
- **Animation**: Framer Motion 12
- **Icons**: lucide-react

## Commands

```bash
npm run dev              # Start dev server (Vite)
npm run build            # TypeScript check + Vite build
npm run lint             # ESLint (--max-warnings 0, strict)
npm run lint:fix         # ESLint with auto-fix
npm run format           # Prettier format src/**/*.{ts,tsx}
npm run test             # Run unit tests (Vitest) + e2e (Playwright)
npm run test:unit        # Vitest in watch mode
npm run test:unit:coverage  # Vitest with coverage
npm run test:e2e         # Playwright tests
```

## Project Structure

```
src/
├── components/
│   ├── atoms/           # Base primitives: Button, Text, Icon, Input, Card
│   ├── molecules/       # Composite components (scaffolded, mostly empty)
│   ├── organisms/       # Complex components (scaffolded, mostly empty)
│   ├── templates/       # Page templates (scaffolded, mostly empty)
│   ├── layout/          # RootLayout, OnboardingLayout, MobileAppShell
│   ├── pages/
│   │   └── landing/     # Landing page + persona wizards (Landlord/Realtor/Renter)
│   └── ui/              # shadcn/ui primitives (button, card, input, label)
├── screens/             # Full-page screen components
│   ├── HomeScreen.tsx           # Apartment swiping interface
│   ├── ShortlistScreen.tsx      # Saved apartments
│   ├── ViewingsScreen.tsx       # Scheduled viewings
│   ├── ProfileScreen.tsx        # User profile
│   └── onboarding/              # 7-step onboarding flow
├── stores/              # Zustand stores (7 total, all with localStorage persist)
├── types/               # TypeScript type definitions (apartment, user, viewings, etc.)
├── constants/           # App constants and landing page tokens
├── data/                # Static content data (landing, winnowing)
├── hooks/               # Custom React hooks
├── lib/                 # Utilities (cn() helper from shadcn)
├── utils/               # General utilities
├── styles/              # Global CSS (Tailwind base + CSS variables)
├── router/              # React Router configuration
├── App.tsx              # Root component (RouterProvider)
└── main.tsx             # Entry point
```

## Routing

```
/                           → LandingPage
/join/landlord              → LandlordWizard
/join/realtor               → RealtorWizard
/join/renter                → RenterWizard
/app                        → Redirects to /app/onboarding
/app/onboarding             → WelcomeScreen (+ nested onboarding steps)
/app/onboarding/living-situation
/app/onboarding/location
/app/onboarding/budget
/app/onboarding/timeline
/app/onboarding/roommate-preferences
/app/onboarding/review
/app/home                   → HomeScreen (inside MobileAppShell)
/app/shortlist              → ShortlistScreen
/app/viewings               → ViewingsScreen
/app/profile                → ProfileScreen
```

## Code Conventions

### TypeScript

- **Strict mode** is enabled with all strict flags (`noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`, etc.)
- **Explicit return types** are required on all functions (`@typescript-eslint/explicit-function-return-type`)
- **Consistent type imports**: Use `import type { ... }` for type-only imports (`@typescript-eslint/consistent-type-imports`)
- **Array types**: Use `Array<T>` generic syntax, not `T[]` (`@typescript-eslint/array-type` with `"default": "generic"`)
- **Path alias**: Use `@/` for imports from `src/` (e.g., `import { Button } from '@/components/atoms'`)
- **Named exports** preferred — barrel files (`index.ts`) re-export from each directory

### Formatting (Prettier)

- **Indentation**: Tabs, width 2
- **Quotes**: Double quotes (`"`)
- **Semicolons**: Yes
- **Trailing commas**: ES5
- **Print width**: 80 characters
- **Arrow parens**: Always (`(x) => ...`)
- **Line endings**: LF

### Linting (ESLint)

Zero warnings allowed (`--max-warnings 0`). Key enforced rules:

- `camelCase` naming convention
- `react/jsx-sort-props` — props must be sorted (reserved first, shorthand first, callbacks last)
- `react-hooks/exhaustive-deps` — error level
- `jsx-a11y/*` — accessibility rules enforced
- `unicorn/prevent-abbreviations` — no abbreviations except: `db`, `arg`, `args`, `env`, `fn`, `prop`, `props`, `ref`, `refs`
- `import/no-anonymous-default-export` — error
- `no-await-in-loop` — error

### Component Patterns

- Atomic design structure: atoms → molecules → organisms → templates → pages
- Components use named exports (not default exports)
- shadcn/ui components live in `src/components/ui/` and use `class-variance-authority` for variants
- Use `cn()` from `@/lib/utils` to merge Tailwind classes (combines `clsx` + `tailwind-merge`)

### State Management

7 Zustand stores, all persisted to localStorage:

| Store | Key | Purpose |
|---|---|---|
| `useUserPreferencesStore` | `renthunt-user-preferences` | User onboarding data, apartment/roommate preferences |
| `useApartmentsStore` | `renthunt-apartments` | Apartment inventory, swipe state, filters |
| `useShortlistStore` | `renthunt-shortlist` | Saved apartments, notes, sort order |
| `useViewingsStore` | `renthunt-viewings` | Scheduled viewings, time slots, booking |
| `useFeedbackStore` | (feedback storage) | Post-viewing feedback (personal + fairness) |
| `useLanguageStore` | `nester-language-storage` | Language (en/he) and text direction (ltr/rtl) |
| `useWinnowingStore` | (not persisted) | Transient landing page wizard state |

### Commit Conventions

- Uses commitlint with conventional commits (`@commitlint/config-conventional`)
- Commitizen configured for interactive commits (`cz-conventional-changelog`)
- Format: `type(scope): description` (e.g., `feat(onboarding): add budget screen`)

## Testing

- **Unit**: Vitest + React Testing Library + jest-dom matchers
- **E2E**: Playwright (configured but no playwright.config.ts found)
- **Test setup**: `vitest.setup.ts` extends expect with jest-dom matchers and runs cleanup after each test
- **Environment**: jsdom
- No tests have been written yet

## Key Architectural Context

- The `persistent_context/` directory contains detailed architectural documentation (product intent, domain model, system architecture, decision logs, implementation roadmap)
- The project follows an Atomic Design component hierarchy
- Multi-language support is built-in (English/Hebrew with RTL)
- All data is currently mock/local — no API calls exist
- The app is designed as a mobile-first experience with a bottom navigation shell

## Environment Variables

No environment variables are currently required. The app runs entirely client-side with mock data. Future `.env` files should use `VITE_` prefix for client-side variables.
