// ─────────────────────────────────────────────────────────────────────────────
// apps/dashboard — Server-rendered dynamic app
//
// This page is also a React Server Component, but unlike the marketing site
// it fetches live data on every request. No useEffect. No loading spinners
// from the client. No API routes to proxy through. Data lives on the server;
// the HTML arrives ready to paint.
//
// The imports are identical to marketing — @repo/ui components don't know or
// care whether they're being rendered statically or dynamically.
// ─────────────────────────────────────────────────────────────────────────────

// Force dynamic rendering so Next.js re-runs this on every request.
// With a real database this would happen automatically (dynamic data source =
// dynamic rendering). With our simulated data we opt in explicitly.
export const dynamic = "force-dynamic";

import { StatCard } from "@repo/ui/stat-card";
import { Card, CardTitle, CardDescription } from "@repo/ui/card";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Counter } from "@repo/ui/counter";

// ── Server-side data fetching ─────────────────────────────────────────────────
// In production these would be database queries, ORM calls, or internal APIs.
// They run on the server — credentials never touch the client.

async function getStats() {
  await new Promise((r) => setTimeout(r, 40)); // simulate db latency
  return {
    activeProjects: 8,
    teamMembers: 23,
    tasksThisWeek: 142,
    velocity: "94%",
  };
}

async function getProjects() {
  await new Promise((r) => setTimeout(r, 60));
  return [
    { id: 1, name: "Platform Rewrite", client: "Acme Corp", status: "active", progress: 68 },
    { id: 2, name: "Mobile App MVP", client: "Bloom Health", status: "review", progress: 91 },
    { id: 3, name: "Data Pipeline", client: "Finco", status: "active", progress: 34 },
    { id: 4, name: "Design System", client: "Internal", status: "active", progress: 55 },
  ];
}

const statusVariant: Record<string, "info" | "warning" | "success" | "default"> = {
  active: "info",
  review: "warning",
  done: "success",
};

// ── Page component ────────────────────────────────────────────────────────────

export default async function DashboardPage() {
  // Both fetches run in parallel — no waterfall, no boilerplate.
  const [stats, projects] = await Promise.all([getStats(), getProjects()]);

  // This timestamp is stamped on the server at render time.
  // Refresh the page and it updates — no client JavaScript involved.
  const renderedAt = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="space-y-12">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning, team.</h1>
        <p className="mt-1 text-sm text-gray-500">
          Server-rendered at{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs">
            {renderedAt}
          </code>
          . Refresh to see it update — no client JS required.
        </p>
      </div>

      {/* Stats grid ──────────────────────────────────────────────────────────
          StatCard is imported from @repo/ui — the SAME component the marketing
          site uses for its static numbers. Here it renders live server data. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Projects"
          value={stats.activeProjects}
          delta="2 new this month"
          trend="up"
        />
        <StatCard
          label="Team Members"
          value={stats.teamMembers}
          delta="3 onboarding"
          trend="up"
        />
        <StatCard
          label="Tasks This Week"
          value={stats.tasksThisWeek}
          delta="vs 128 last week"
          trend="up"
        />
        <StatCard
          label="Sprint Velocity"
          value={stats.velocity}
          delta="on target"
          trend="neutral"
        />
      </div>

      {/* Project list */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Active Projects
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.id}>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>{project.client}</CardDescription>
                </div>
                <Badge variant={statusVariant[project.status] ?? "default"}>
                  {project.status}
                </Badge>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-indigo-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-4">
          <Button variant="secondary" size="sm" href="/projects">
            View all projects →
          </Button>
        </div>
      </div>

      {/* Client interactivity demo ───────────────────────────────────────────
          Everything above is server-rendered HTML.
          Counter is the only client component on this page.
          It's imported from @repo/ui just like everything else. */}
      <div>
        <h2 className="mb-1 text-lg font-semibold text-gray-900">
          Adding Interactivity
        </h2>
        <p className="mb-4 text-sm text-gray-500">
          The Nav, StatCards, and project Cards above are all server-rendered —
          no JS sent for them. When you need state, the opt-in cost is exactly
          one line:
        </p>
        <Counter initialCount={0} />
      </div>

    </div>
  );
}
