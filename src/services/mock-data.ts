import type {
  Event,
  Organization,
  Project,
  VolunteerApplication,
} from "@/types/crm";

export const organizations: Organization[] = [
  {
    id: 1,
    name: "City Aid Network",
    description: "Coordinates local humanitarian response teams.",
    created_at: "2026-05-01T09:00:00.000Z",
  },
  {
    id: 2,
    name: "Education Without Barriers",
    description: "Runs mentoring and learning programs.",
    created_at: "2026-05-04T12:00:00.000Z",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    organization_id: 1,
    title: "Community Supply Hub",
    description: "Manage warehouse shifts and delivery volunteers.",
    status: "active",
    created_at: "2026-05-06T10:00:00.000Z",
  },
  {
    id: 2,
    organization_id: 2,
    title: "Youth Mentorship Sprint",
    description: "Match mentors with students for weekly sessions.",
    status: "active",
    created_at: "2026-05-07T10:00:00.000Z",
  },
  {
    id: 3,
    organization_id: 1,
    title: "Medical Equipment Drive",
    description: "Collect, verify, and distribute requested equipment.",
    status: "paused",
    created_at: "2026-05-10T10:00:00.000Z",
  },
];

export const events: Event[] = [
  {
    id: 1,
    project_id: 1,
    title: "Warehouse evening shift",
    description: "Sort and prepare delivery packages.",
    location: "Kyiv",
    event_date: "2026-05-23T17:00:00.000Z",
  },
  {
    id: 2,
    project_id: 2,
    title: "Mentor onboarding",
    description: "Training for new mentors.",
    location: "Online",
    event_date: "2026-05-25T15:00:00.000Z",
  },
  {
    id: 3,
    project_id: 1,
    title: "Delivery route support",
    description: "Support drivers with recipient calls.",
    location: "Lviv",
    event_date: "2026-05-28T08:00:00.000Z",
  },
];

export const applications: VolunteerApplication[] = [
  {
    id: 1,
    user_id: "demo-volunteer-1",
    event_id: 1,
    status: "pending",
    created_at: "2026-05-18T08:30:00.000Z",
  },
  {
    id: 2,
    user_id: "demo-volunteer-2",
    event_id: 2,
    status: "approved",
    created_at: "2026-05-19T11:10:00.000Z",
  },
  {
    id: 3,
    user_id: "demo-volunteer-3",
    event_id: 3,
    status: "rejected",
    created_at: "2026-05-20T13:45:00.000Z",
  },
];

export const analytics = [
  { month: "Jan", volunteers: 24, events: 6, applications: 18 },
  { month: "Feb", volunteers: 31, events: 8, applications: 24 },
  { month: "Mar", volunteers: 42, events: 11, applications: 35 },
  { month: "Apr", volunteers: 56, events: 14, applications: 43 },
  { month: "May", volunteers: 68, events: 17, applications: 52 },
];
