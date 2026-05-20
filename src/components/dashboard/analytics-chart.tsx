"use client";

import dynamic from "next/dynamic";

const AnalyticsChartInner = dynamic(
  () =>
    import("@/components/dashboard/analytics-chart-inner").then(
      (mod) => mod.AnalyticsChartInner,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="h-80 border bg-card p-4" />
        <div className="h-80 border bg-card p-4" />
      </div>
    ),
  },
);

export function AnalyticsChart() {
  return <AnalyticsChartInner />;
}
