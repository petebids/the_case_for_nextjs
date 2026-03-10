// No 'use client' — pure server component.
// Used in both the marketing site (static data) and the dashboard (live server data).
// Same import, same component, different rendering context.

type StatCardProps = {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "neutral";
};

const trendColor = {
  up: "text-green-600",
  down: "text-red-600",
  neutral: "text-gray-500",
};

const trendIcon = {
  up: "↑",
  down: "↓",
  neutral: "",
};

export function StatCard({
  label,
  value,
  delta,
  trend = "neutral",
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      {delta && (
        <p className={`mt-1 text-sm font-medium ${trendColor[trend]}`}>
          {trendIcon[trend]} {delta}
        </p>
      )}
    </div>
  );
}
