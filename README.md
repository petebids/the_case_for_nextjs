# The Case for Next.js

> One set of React components. Static site. Server-rendered dashboard. Client interactivity.
> Zero duplication. Minimal incremental cost to add each new paradigm.

This monorepo is a working demonstration for a consulting pitch. It shows that **Next.js is the lowest-friction way to share React code across fundamentally different deployment paradigms** — without forcing you to choose one upfront, and without paying a tax when you add a new one later.

---

## The Thesis

React components are UI logic. They shouldn't care whether the output is a static HTML file cached at the edge, a server-rendered response generated per-request, or a hydrated client component with interactive state. But most frameworks force you to pick a lane early, and switching lanes later is expensive.

Next.js doesn't. The same component can render statically, dynamically on the server, or interactively on the client — determined by how you *use* it, not how you *write* it.

This repo proves it with a single shared component library consumed by two very different apps.

---

## Structure

```
packages/ui/          ← shared components — no build step required
apps/marketing/       ← port 3000 — fully static, zero client JS
apps/dashboard/       ← port 3001 — dynamic SSR + Suspense streaming + client state
```

**Run it:**

```bash
pnpm dev              # both apps, hot reload
pnpm build            # production build — see ○/ƒ output next to each route
```

---

## The Shared Library: Write Once

[`packages/ui/src/`](packages/ui/src/) contains six components. Five are plain React server components — no `'use client'`, no hooks, no browser APIs. They render to HTML and ship zero JavaScript:

| Component | What it does |
|---|---|
| [`button.tsx`](packages/ui/src/button.tsx) | Polymorphic — renders `<a>` or `<button>`, variant + size system |
| [`card.tsx`](packages/ui/src/card.tsx) | Layout shell: `Card`, `CardTitle`, `CardDescription` |
| [`badge.tsx`](packages/ui/src/badge.tsx) | Five colour variants: default / success / warning / danger / info |
| [`nav.tsx`](packages/ui/src/nav.tsx) | Brand, links array, and actions slot — fully composable |
| [`stat-card.tsx`](packages/ui/src/stat-card.tsx) | Label / value / delta / trend — works with static or live data |
| [`counter.tsx`](packages/ui/src/counter.tsx) | **The only `'use client'` file.** `useState`, +/- buttons. |

The library has **no build step**. Both apps set [`transpilePackages: ["@repo/ui"]`](apps/marketing/next.config.ts) in their Next.js config, so the compiler processes the raw TypeScript source directly. The [package exports map](packages/ui/package.json) points straight to `.tsx` files:

```json
"./button": "./src/button.tsx",
"./counter": "./src/counter.tsx"
```

Tailwind class detection crosses the package boundary because both apps scan `../../packages/ui/src/**/*.{ts,tsx}` in their [`tailwind.config.ts`](apps/marketing/tailwind.config.ts).

---

## Paradigm 1: Static Site

[`apps/marketing/`](apps/marketing/) — the Meridian Consulting marketing site.

The [home page](apps/marketing/app/page.tsx) imports `Button`, `Card`, `Badge`, `Nav`, and `StatCard` from `@repo/ui` and composes a full marketing page: hero, four key stats, three service cards, and a CTA section. **No `'use client'` anywhere.** The entire [layout](apps/marketing/app/layout.tsx) is static.

```
Route   Size
○ /     121 B    ← zero client JS
```

At build time (`pnpm build`) Next.js emits this as a static HTML file. It can be deployed to a CDN with no server. The `○` in the build output is the proof.

**Incremental cost to get here:** zero. Server components are the default. You just write React.

---

## Paradigm 2: Server-Rendered Dynamic App

[`apps/dashboard/`](apps/dashboard/) — a per-request server-rendered dashboard for the same company.

The [dashboard home page](apps/dashboard/app/page.tsx) uses the same `StatCard` and `Card` components from `@repo/ui`, but now they display live data fetched on the server:

```ts
export const dynamic = "force-dynamic"   // every request hits the server

const [stats, projects] = await Promise.all([
  getStats(),      // 40ms simulated DB latency
  getProjects(),   // 60ms simulated DB latency
])
```

The page renders a timestamp that updates on every refresh, proving there is no caching. All data fetching happens server-side — the client receives finished HTML. No `useEffect`, no loading spinners wired to client state, no API endpoints to maintain.

**Incremental cost over the static site:** `export const dynamic = "force-dynamic"` and an async page component. The shared components are unchanged.

---

## Paradigm 3: Suspense Streaming

[`apps/dashboard/app/projects/page.tsx`](apps/dashboard/app/projects/page.tsx) demonstrates React 19's server-side streaming.

```tsx
export default function ProjectsPage() {
  return (
    <>
      <PageShell />                              {/* streams immediately */}
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectList />                          {/* streams after 800ms */}
      </Suspense>
    </>
  )
}
```

`ProjectList` is an async server component that simulates 800ms of database latency. The page shell — nav, heading, layout chrome — arrives in the browser immediately. The skeleton pulses. Eight hundred milliseconds later the server streams the finished project cards into the same response. **No JavaScript is involved in the loading experience.** The skeleton is CSS. The streaming is HTTP chunked transfer.

**Incremental cost over a regular dynamic page:** wrap the slow part in `<Suspense>`. That's it.

---

## Paradigm 4: Client Interactivity

[`packages/ui/src/counter.tsx`](packages/ui/src/counter.tsx) is the only component in the entire repo with `'use client'`. It uses `useState` to maintain a click count. It appears at the bottom of the [dashboard home page](apps/dashboard/app/page.tsx).

```
Route   Size
ƒ /     695 B    ← includes Counter's client bundle
```

Compare to the marketing site's `121 B`. The **574 B difference is the entire measurable cost of adding client state to the page** — and it's isolated to the one component that actually needs it. Every other element on the same dashboard page is server HTML.

This is the key Next.js primitive: `'use client'` is a boundary, not a mode. You draw it at the lowest level that needs the browser, and everything above stays on the server.

**Incremental cost to add interactivity:** add `'use client'` to one component. Import it anywhere. Pay the JS budget only for that component.

---

## The Cost Table

| What you get | What you add |
|---|---|
| Static HTML output | Nothing — server components are the default |
| Per-request server rendering | `export const dynamic = "force-dynamic"` |
| Streaming with loading states | `<Suspense>` wrapper |
| Client interactivity | `'use client'` on the component that needs it |
| A second app sharing the same components | A new workspace entry in [`pnpm-workspace.yaml`](pnpm-workspace.yaml) |

Each row is genuinely additive. None of them require rewriting the components you already have.

---

## Why This Matters for a Consulting Engagement

A typical consulting project starts as a marketing site, grows into a product with a dashboard, then needs some interactive data visualisation, then needs an authenticated portal. Each transition is usually a rewrite — a new framework, new conventions, new component library.

With Next.js and this architecture:

- The marketing site and the dashboard share the same design system with a single `import`
- Adding SSR to a static page is one line
- Adding a loading state is one `<Suspense>` wrapper
- Adding a client widget is one `'use client'` directive on the smallest possible component

The monorepo structure ([`turbo.json`](turbo.json), [`pnpm-workspace.yaml`](pnpm-workspace.yaml)) means both apps build and develop in parallel from a single repo root. The shared component library at [`packages/ui/`](packages/ui/) has no build step of its own — no separate CI job, no publish cycle, no version pinning dance.

The technical answer to "what framework should we standardise on?" is the one where each new capability costs the least to add. This repo shows that answer is Next.js.
