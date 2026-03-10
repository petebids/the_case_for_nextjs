import type { Metadata } from "next";
import { Nav } from "@repo/ui/nav";
import { Button } from "@repo/ui/button";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meridian Portal",
  description: "Client project dashboard",
};

// The layout imports Nav and Button from @repo/ui — the same package
// the marketing site uses. One component library, two apps.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Nav
          brand="Meridian Portal"
          links={[
            { label: "Overview", href: "/" },
            { label: "Projects", href: "/projects" },
          ]}
          actions={
            <Button variant="ghost" size="sm" href="http://localhost:3000">
              ← Marketing site
            </Button>
          }
        />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
