export type Role = "volunteer" | "admin" | "super_admin";

export type ProjectStatus = "active" | "paused" | "completed";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export type Profile = {
  id: string;
  full_name: string | null;
  role: Role;
  city: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
};

export type Organization = {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
};

export type Project = {
  id: number;
  organization_id: number | null;
  title: string;
  description: string | null;
  status: ProjectStatus;
  created_at: string;
};

export type Event = {
  id: number;
  project_id: number | null;
  title: string;
  description: string | null;
  location: string | null;
  event_date: string | null;
};

export type VolunteerApplication = {
  id: number;
  user_id: string | null;
  event_id: number | null;
  status: ApplicationStatus;
  created_at: string;
};
