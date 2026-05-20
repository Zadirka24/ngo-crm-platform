"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn } from "lucide-react";

import { navigationItems } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card px-4 py-5 lg:block">
        <Link href="/" className="block px-2 text-lg font-semibold">
          NGO CRM
        </Link>
        <nav className="mt-8 space-y-1">
          {navigationItems.map((item) => {
            const active =
              item.href === pathname ||
              (item.href !== "/dashboard#analytics" &&
                pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
          <Link href="/" className="font-semibold lg:hidden">
            NGO CRM
          </Link>
          <div className="hidden text-sm text-muted-foreground lg:block">
            Volunteer operations platform
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/login">
              <LogIn className="size-4" />
              Login
            </Link>
          </Button>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
