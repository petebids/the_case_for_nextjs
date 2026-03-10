// No 'use client' — pure server component.
// Navigation rendered entirely on the server; no hydration cost.

import React from "react";

type NavProps = {
  brand: React.ReactNode;
  links?: { label: string; href: string }[];
  actions?: React.ReactNode;
};

export function Nav({ brand, links = [], actions }: NavProps) {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <div className="text-xl font-bold text-gray-900">{brand}</div>
          {links.length > 0 && (
            <ul className="hidden items-center gap-6 md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-3">{actions}</div>
        )}
      </div>
    </nav>
  );
}
