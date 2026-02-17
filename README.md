# API Directory for Agents (v1)

A tiny “API marketplace” for agent workflows.

- **Next.js App Router**
- **Tailwind CSS**
- **shadcn/ui**
- **pnpm**

The core idea: agents and vibecoded tools often need *dozens* of external APIs (search, browser automation, messaging, calendars, payments, CRMs). This directory is optimized for quickly picking the right integration based on what the agent needs and how it authenticates.

## Run locally

From this folder:

```bash
pnpm install
pnpm dev
```

Build:

```bash
pnpm build
pnpm start
```

> Note: `next.config.ts` sets `experimental.cpus = 2` to prevent Next from spawning dozens of build workers in constrained environments.

## Add / edit API entries

All data lives in a single local file:

- `src/data/apis.ts`

Each entry includes:

- `name`, `tagline`
- `category` (for filtering)
- `auth` (`api-key` | `oauth` | `no-auth`)
- `description` (what it does)
- `whyAgentsUseIt` (bullets)
- `pricingNotes`
- `links`
- `agentActions` (2-3 example prompts)

When you add a new entry, pick a unique `slug` - the detail page route is:

- `/apis/[slug]`

## Pages

- Home + searchable/filterable grid: `src/app/page.tsx`
- Detail page per API: `src/app/apis/[slug]/page.tsx`

