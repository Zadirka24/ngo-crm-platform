import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Profile</h1>
          <p className="text-sm text-muted-foreground">
            Profile fields match the Supabase profiles table.
          </p>
        </div>
        <form className="space-y-4 border bg-card p-4">
          <Input placeholder="Full name" />
          <Input placeholder="City" />
          <Textarea placeholder="Bio" />
          <Input type="file" accept="image/*" />
          <Button type="button">Save profile</Button>
        </form>
      </div>
    </AppShell>
  );
}
