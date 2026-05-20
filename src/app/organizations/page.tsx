import { AppShell } from "@/components/layout/app-shell";
import { organizations } from "@/services/mock-data";

export default function OrganizationsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Organizations</h1>
          <p className="text-sm text-muted-foreground">
            Partner NGO records that own projects and events.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {organizations.map((organization) => (
            <article key={organization.id} className="border bg-card p-4">
              <h2 className="font-semibold">{organization.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {organization.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
