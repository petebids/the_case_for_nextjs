// ─────────────────────────────────────────────────────────────────────────────
// Streaming with React Suspense
//
// The page shell (header, title) renders and streams to the browser immediately.
// The project list is wrapped in <Suspense> — it renders independently once its
// data fetch resolves, without blocking the initial paint.
//
// No client-side loading state. No useEffect. No skeleton management in JS.
// The fallback is server-rendered HTML too.
// ─────────────────────────────────────────────────────────────────────────────

// Force dynamic — in production a real DB query would trigger this automatically.
export const dynamic = "force-dynamic";

import { Suspense } from "react";
import { Card, CardTitle, CardDescription } from "@repo/ui/card";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";

type Project = {
  id: number;
  name: string;
  client: string;
  status: string;
  stack: string[];
  pm: string;
  kickoff: string;
};

// Simulate a slower database query (800ms)
async function getAllProjects(): Promise<Project[]> {
  await new Promise((r) => setTimeout(r, 800));
  return [
    {
      id: 1,
      name: "Platform Rewrite",
      client: "Acme Corp",
      status: "active",
      stack: ["Next.js", "PostgreSQL", "Vercel"],
      pm: "Sarah K.",
      kickoff: "Jan 2025",
    },
    {
      id: 2,
      name: "Mobile App MVP",
      client: "Bloom Health",
      status: "review",
      stack: ["React Native", "Expo", "Supabase"],
      pm: "James T.",
      kickoff: "Nov 2024",
    },
    {
      id: 3,
      name: "Data Pipeline",
      client: "Finco",
      status: "active",
      stack: ["Python", "dbt", "Snowflake"],
      pm: "Priya M.",
      kickoff: "Feb 2025",
    },
    {
      id: 4,
      name: "Design System",
      client: "Internal",
      status: "active",
      stack: ["React", "Storybook", "Turborepo"],
      pm: "Alex R.",
      kickoff: "Mar 2025",
    },
    {
      id: 5,
      name: "Auth & SSO",
      client: "Retool",
      status: "done",
      stack: ["Next.js", "Auth.js", "Okta"],
      pm: "Sarah K.",
      kickoff: "Sep 2024",
    },
  ];
}

const statusVariant: Record<string, "info" | "warning" | "success" | "default"> = {
  active: "info",
  review: "warning",
  done: "success",
};

// ── Async server component — renders when its data resolves ───────────────────
async function ProjectList() {
  const projects = await getAllProjects();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id}>
          <div className="flex items-start justify-between">
            <CardTitle>{project.name}</CardTitle>
            <Badge variant={statusVariant[project.status] ?? "default"}>
              {project.status}
            </Badge>
          </div>
          <CardDescription>{project.client}</CardDescription>
          <div className="mt-4 space-y-1.5 text-sm text-gray-500">
            <p>
              <span className="font-medium text-gray-700">PM:</span>{" "}
              {project.pm}
            </p>
            <p>
              <span className="font-medium text-gray-700">Kickoff:</span>{" "}
              {project.kickoff}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <Button variant="ghost" size="sm" href="/">
              View details →
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ── Skeleton shown while ProjectList streams in ───────────────────────────────
function ProjectSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-52 animate-pulse rounded-xl bg-gray-200" />
      ))}
    </div>
  );
}

// ── Page component ────────────────────────────────────────────────────────────
// This is NOT async — it renders immediately and streams the shell.
// ProjectList suspends independently; the header arrives at the browser first.

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Projects</h1>
          <p className="mt-1 text-sm text-gray-500">
            This header streamed instantly. The cards below streamed separately
            once the (simulated 800ms) query resolved — no client JS involved.
          </p>
        </div>
        <Button size="sm">+ New Project</Button>
      </div>

      {/* Suspense boundary: shell above renders immediately;
          ProjectList streams in when getAllProjects() resolves */}
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectList />
      </Suspense>
    </div>
  );
}
