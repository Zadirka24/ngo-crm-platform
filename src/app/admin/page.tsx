import { ShieldCheck } from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";

const roles = ["volunteer", "admin", "super_admin"];

export default function AdminPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Admin panel</h1>
          <p className="text-sm text-muted-foreground">
            Role management, moderation, and protected operations.
          </p>
        </div>
        <div className="border bg-card p-5">
          <ShieldCheck className="mb-4 size-6" />
          <h2 className="font-semibold">Role model</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {roles.map((role) => (
              <Badge key={role}>{role}</Badge>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            Enforce these roles with Supabase Row Level Security policies before
            enabling production writes from the client.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
