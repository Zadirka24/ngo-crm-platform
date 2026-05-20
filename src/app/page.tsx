import Link from "next/link";
import { ArrowRight, HandHeart, ShieldCheck, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";

const highlights = [
  {
    icon: UsersRound,
    title: "Volunteer CRM",
    text: "Profiles, roles, applications, and activity in one operating view.",
  },
  {
    icon: HandHeart,
    title: "Project delivery",
    text: "Track organizations, projects, events, and volunteer applications.",
  },
  {
    icon: ShieldCheck,
    title: "Supabase ready",
    text: "Auth, PostgreSQL, Storage, and RLS are prepared for the MVP path.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="border-b bg-muted/30">
        <div className="mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center gap-10 px-6 py-16">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              NGO CRM Platform
            </p>
            <h1 className="text-4xl font-semibold tracking-normal text-foreground sm:text-6xl">
              Operations hub for volunteer organizations
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              A production-minded Next.js starter for managing organizations,
              projects, events, applications, roles, and analytics with
              Supabase.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Open dashboard
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/register">Create account</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="border bg-card p-5 text-card-foreground"
              >
                <item.icon className="mb-4 size-5 text-primary" />
                <h2 className="text-base font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
