import { HandCoins } from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";

export default function DonationsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Donations</h1>
          <p className="text-sm text-muted-foreground">
            Planned second-stage module for donations, receipts, and campaign
            analytics.
          </p>
        </div>
        <div className="border bg-card p-6">
          <HandCoins className="mb-4 size-6" />
          <h2 className="font-semibold">Ready for phase two</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Add tables for donations, donors, campaigns, payment providers, and
            reporting after the Auth, Projects, Applications, and Admin panel
            MVP is stable.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
