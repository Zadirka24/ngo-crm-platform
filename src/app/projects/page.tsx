import { AppShell } from "@/components/layout/app-shell";
import { ProjectManager } from "@/components/projects/project-manager";
import { projects } from "@/services/mock-data";

export default function ProjectsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Admins can create and remove projects here. Volunteers get the same
            list as view-only once roles are connected.
          </p>
        </div>
        <ProjectManager initialProjects={projects} />
      </div>
    </AppShell>
  );
}
