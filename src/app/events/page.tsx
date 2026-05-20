import { format } from "date-fns";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { events } from "@/services/mock-data";

export default function EventsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Events</h1>
          <p className="text-sm text-muted-foreground">
            Upcoming volunteer activities grouped by project.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <article key={event.id} className="border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold">{event.title}</h2>
                <Badge variant="outline">{event.location}</Badge>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {event.description}
              </p>
              <p className="mt-4 text-sm font-medium">
                {event.event_date
                  ? format(new Date(event.event_date), "MMM d, yyyy HH:mm")
                  : "Date pending"}
              </p>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
