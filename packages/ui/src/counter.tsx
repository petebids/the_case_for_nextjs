"use client";

// ─────────────────────────────────────────────────────────────────────────────
// This is the ONLY file in @repo/ui marked 'use client'.
//
// Everything else in this package (Button, Card, Badge, Nav, StatCard) is a
// server component — it renders to HTML on the server and ships zero JS.
//
// When you need interactivity, you opt in with a single directive.
// The rest of the tree stays server-rendered. There's no big architectural
// shift, no new mental model, no separate framework to learn.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

export function Counter({ initialCount = 0 }: { initialCount?: number }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div className="flex flex-wrap items-center gap-6 rounded-xl border border-indigo-100 bg-indigo-50 p-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-medium hover:bg-gray-50"
        >
          −
        </button>
        <span className="w-12 text-center text-2xl font-bold text-gray-900">
          {count}
        </span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-medium hover:bg-gray-50"
        >
          +
        </button>
      </div>

      <div className="text-sm text-gray-600">
        <p>
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-mono text-indigo-600 shadow-sm">
            'use client'
          </code>{" "}
          at the top of{" "}
          <code className="text-xs font-mono text-gray-700">counter.tsx</code>{" "}
          is the entire cost of adding state.
        </p>
        <p className="mt-1 text-gray-500">
          The rest of this page — Nav, StatCards, Cards — remains server-rendered HTML.
        </p>
      </div>
    </div>
  );
}
