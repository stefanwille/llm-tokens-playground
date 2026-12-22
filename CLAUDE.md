# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application demonstrating LLM tokenization using the `gpt-tokenizer` library. The app provides an interactive UI where users can input text and see how it's tokenized using the o200k_base encoding, visualizing the token-to-text mapping.

## Architecture

- **Next.js 16 App Router**: Uses the App Router architecture with `src/app/` as the root
- **Client Components**: Main functionality in `HomeComponent.tsx` (src/app/HomeComponent.tsx:1) uses "use client" directive for interactivity
- **UI Components**: shadcn/ui components in `src/components/ui/` (Table, Input)
- **Tokenization**: `gpt-tokenizer` library with o200k_base encoding imported from `gpt-tokenizer/encoding/o200k_base`, initialized as a module-level singleton (src/app/HomeComponent.tsx:19)
- **Dark Mode**: Theme provider wraps the app, using Tailwind class-based strategy with localStorage persistence and system preference fallback

## Key Commands

Development:
```bash
pnpm dev          # Start dev server (Turbopack is default in v16)
pnpm build        # Production build (Turbopack is default in v16)
pnpm start        # Start production server
```

Code quality:
```bash
pnpm lint         # Run Biome linter/checker
pnpm format       # Format code with Biome
pnpm typecheck    # Run the TypeScript compiler without emitting files
pnpm test         # Run the smoke test (needs pnpm build first)
```

## Technology Stack

- Node.js 26.15.1 (pinned in `mise.toml`, `engines` in package.json)
- Next.js 16.5.3 with React 19.3.1
- TypeScript 5
- Tailwind CSS 4
- Biome (linting/formatting)
- gpt-tokenizer for tokenization
- shadcn/ui components
- Turbopack bundler

## Code Structure

- `src/app/page.tsx` - Root page component (wrapper)
- `src/app/HomeComponent.tsx` - Main tokenization demo logic
- `src/app/layout.tsx` - Root layout with theme provider
- `src/components/theme-provider.tsx` - Theme context and management
- `src/components/theme-toggle.tsx` - Theme toggle button
- `src/components/ui/` - shadcn/ui components (table, input)
- `src/app/Code.tsx` - Custom code display component
- `src/app/TokensTable.tsx` - Table mapping token ids to token text
- `src/lib/utils.ts` - Utility functions (cn helper)

## Dark Mode Implementation

- Context-based theme management (`src/components/theme-provider.tsx`)
- Tailwind class-based strategy using `dark:` utilities
- Theme persisted in localStorage with system preference fallback
- Uses `suppressHydrationWarning` on html element to prevent hydration mismatches
- Theme toggle component in header (`src/components/theme-toggle.tsx`)

## TypeScript Configuration

- Path alias `@/*` maps to `./src/*`
- Strict mode enabled
- Target: ES2017
- Module resolution: bundler (Next.js 13+)

## Testing

`pnpm test` runs `test/smoke.test.ts` with Node's built-in test runner. It checks the tokenizer and the server-rendered home page against the production build, so run `pnpm build` first.

CI (`.github/workflows/ci.yml`) runs lint, build, typecheck and the smoke test on every pull request and on pushes to `main`.

## Biome Configuration

- 2-space indentation
- Imports auto-organized on save
- Next.js and React recommended rules enabled
- Ignores: node_modules, .next, dist, build
