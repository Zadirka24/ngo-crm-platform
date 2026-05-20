"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { Project, ProjectStatus } from "@/types/crm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type DraftProject = Pick<Project, "title" | "description" | "status">;

const initialDraft: DraftProject = {
  title: "",
  description: "",
  status: "active",
};

export function ProjectManager({ initialProjects }: { initialProjects: Project[] }) {
  const [items, setItems] = useState(initialProjects);
  const [draft, setDraft] = useState<DraftProject>(initialDraft);

  const activeCount = useMemo(
    () => items.filter((item) => item.status === "active").length,
    [items],
  );

  function createProject() {
    if (!draft.title.trim()) {
      toast.error("Project title is required");
      return;
    }

    setItems((current) => [
      {
        id: Date.now(),
        organization_id: 1,
        title: draft.title,
        description: draft.description,
        status: draft.status,
        created_at: new Date().toISOString(),
      },
      ...current,
    ]);
    setDraft(initialDraft);
    toast.success("Project created locally");
  }

  function deleteProject(id: number) {
    setItems((current) => current.filter((item) => item.id !== id));
    toast.success("Project removed locally");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
      <section className="border bg-card p-4">
        <div className="mb-4">
          <h2 className="text-base font-semibold">Admin project controls</h2>
          <p className="text-sm text-muted-foreground">
            Local CRUD shell. Connect it to Supabase after RLS policies are in
            place.
          </p>
        </div>
        <div className="space-y-3">
          <Input
            value={draft.title}
            onChange={(event) =>
              setDraft((current) => ({ ...current, title: event.target.value }))
            }
            placeholder="Project title"
          />
          <Textarea
            value={draft.description ?? ""}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                description: event.target.value,
              }))
            }
            placeholder="Short description"
          />
          <select
            className="h-10 w-full border bg-background px-3 text-sm"
            value={draft.status}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                status: event.target.value as ProjectStatus,
              }))
            }
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="completed">Completed</option>
          </select>
          <Button className="w-full" onClick={createProject}>
            <Plus className="size-4" />
            Create project
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Projects</h2>
            <p className="text-sm text-muted-foreground">
              {activeCount} active projects
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((project) => (
            <article key={project.id} className="border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <Badge variant="secondary">{project.status}</Badge>
              </div>
              <div className="mt-4 flex justify-end">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Delete project"
                  onClick={() => deleteProject(project.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
