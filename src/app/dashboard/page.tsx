import { AppShell } from "@/components/layout/app-shell";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { Badge } from "@/components/ui/badge";
import {
  applications,
  events,
  organizations,
  projects,
} from "@/services/mock-data";

const stats = [
  { label: "Projects", value: projects.length },
  { label: "Applications", value: applications.length },
  { label: "Events", value: events.length },
  { label: "Organizations", value: organizations.length },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            MVP overview for projects, applications, volunteer activity, and
            upcoming events.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border bg-card p-5">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </section>

        <section id="analytics" className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Analytics</h2>
            <p className="text-sm text-muted-foreground">
              Recharts is wired in for volunteer activity, events, and
              applications.
            </p>
          </div>
          <AnalyticsChart />
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <div className="border bg-card p-4">
            <h2 className="mb-3 text-base font-semibold">Latest events</h2>
            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.location}
                    </p>
                  </div>
                  <Badge variant="outline">Scheduled</Badge>
                </div>
              ))}
            </div>
          </div>
          <div className="border bg-card p-4">
            <h2 className="mb-3 text-base font-semibold">Recent activity</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>New volunteer application submitted.</p>
              <p>Admin approved a mentorship event application.</p>
              <p>Community Supply Hub project updated.</p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
