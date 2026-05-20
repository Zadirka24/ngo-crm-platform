"use client";

import { useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { applications as initialApplications, events } from "@/services/mock-data";
import type { ApplicationStatus } from "@/types/crm";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState(initialApplications);

  function updateStatus(id: number, status: ApplicationStatus) {
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    toast.success(`Application ${status}`);
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold">Applications</h1>
            <p className="text-sm text-muted-foreground">
              Volunteers submit requests. Admins approve or reject them.
            </p>
          </div>
          <Button onClick={() => toast.success("Demo application submitted")}>
            Submit application
          </Button>
        </div>

        <div className="border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Admin action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((application) => {
                const event = events.find(
                  (item) => item.id === application.event_id,
                );
                return (
                  <TableRow key={application.id}>
                    <TableCell>{application.id}</TableCell>
                    <TableCell>{event?.title ?? "Unknown event"}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{application.status}</Badge>
                    </TableCell>
                    <TableCell className="space-x-2 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(application.id, "approved")}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(application.id, "rejected")}
                      >
                        Reject
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
