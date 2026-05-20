"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { analytics } from "@/services/mock-data";

export function AnalyticsChartInner() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="h-80 min-h-80 border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold">Volunteer activity</h3>
        <ResponsiveContainer width="100%" height="88%">
          <LineChart data={analytics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="volunteers"
              stroke="var(--primary)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="h-80 min-h-80 border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold">Events and applications</h3>
        <ResponsiveContainer width="100%" height="88%">
          <BarChart data={analytics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="events" fill="var(--chart-2)" />
            <Bar dataKey="applications" fill="var(--chart-4)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
