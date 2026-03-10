// ─────────────────────────────────────────────────────────────────────────────
// apps/marketing — Static marketing site
//
// This entire page is a React Server Component. It renders to plain HTML at
// build time and ships ZERO JavaScript to the browser (aside from Next.js's
// tiny router chunk).
//
// Every import below comes from @repo/ui — the same package the dashboard uses.
// One component library. Two very different rendering strategies.
// ─────────────────────────────────────────────────────────────────────────────

import { Button } from "@repo/ui/button";
import { Card, CardTitle, CardDescription } from "@repo/ui/card";
import { Badge } from "@repo/ui/badge";
import { Nav } from "@repo/ui/nav";
import { StatCard } from "@repo/ui/stat-card";

const services = [
  {
    title: "Product Strategy",
    description:
      "From discovery to roadmap, we help you prioritize ruthlessly and ship the right thing first.",
    badge: "Strategy" as const,
  },
  {
    title: "Full-Stack Engineering",
    description:
      "Modern React, Next.js, and TypeScript teams embedded directly in your organization.",
    badge: "Engineering" as const,
  },
  {
    title: "Platform & DevOps",
    description:
      "CI/CD, infrastructure-as-code, and observability that actually scales with your team.",
    badge: "Platform" as const,
  },
];

export default function HomePage() {
  return (
    <>
      <Nav
        brand="Meridian"
        links={[
          { label: "Services", href: "#services" },
          { label: "Work", href: "#work" },
          { label: "About", href: "#about" },
        ]}
        actions={
          <>
            <Button variant="ghost" href="http://localhost:3001">
              Client portal
            </Button>
            <Button href="#contact">Get started</Button>
          </>
        }
      />

      {/* Hero ---------------------------------------------------------------- */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="info">Now hiring senior engineers</Badge>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold tracking-tight text-gray-900">
            Ship better software,{" "}
            <span className="text-indigo-600">with less overhead.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-500">
            Meridian embeds world-class engineering teams into your
            organization. We move fast, document well, and leave your team
            stronger than we found it.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="lg" href="#contact">
              Work with us
            </Button>
            <Button size="lg" variant="secondary" href="#services">
              See our services
            </Button>
          </div>
        </div>
      </section>

      {/* Stats --------------------------------------------------------------- */}
      <section className="border-y border-gray-200 bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* StatCard used here with static copy-data — same component the
              dashboard uses with live server-fetched data. */}
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <StatCard label="Clients served" value="120+" />
            <StatCard label="Engineers deployed" value="340+" />
            <StatCard label="Years in business" value="12" />
            <StatCard label="Client NPS" value="72" />
          </div>
        </div>
      </section>

      {/* Services ------------------------------------------------------------ */}
      <section id="services" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900">What we do</h2>
          <p className="mt-4 text-lg text-gray-500">
            Three focused practice areas. No sprawl.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title}>
                <Badge variant="info">{service.badge}</Badge>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
                <div className="mt-4">
                  <Button variant="ghost" size="sm" href="#contact">
                    Learn more →
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA ----------------------------------------------------------------- */}
      <section id="contact" className="bg-indigo-600 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Ready to build something great?
          </h2>
          <p className="mt-4 text-lg text-indigo-200">
            Let&apos;s talk about your next project.
          </p>
          <div className="mt-10">
            <Button
              size="lg"
              variant="secondary"
              href="mailto:hello@meridian.dev"
            >
              hello@meridian.dev
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 py-12 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Meridian Consulting. All rights reserved.
      </footer>
    </>
  );
}
