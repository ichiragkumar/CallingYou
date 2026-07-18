"use client";

import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/agents": "AI Agents",
  "/dashboard/agents/create": "Create Agent",
  "/dashboard/campaigns": "Campaigns",
  "/dashboard/campaigns/create": "Create Campaign",
  "/dashboard/calls": "Call Queue",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings/integrations": "Integrations",
  "/dashboard/settings/team": "Team",
  "/dashboard/settings/activity": "Activity Log",
  "/dashboard/onboarding": "Get Started",
};

export function Header() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const title = PAGE_TITLES[pathname] || segments[segments.length - 1] || "Dashboard";

  const breadcrumbs = segments.map((seg, i) => {
    const href = "/" + segments.slice(0, i + 1).join("/");
    const label = PAGE_TITLES[href] || seg.charAt(0).toUpperCase() + seg.slice(1);
    return { label, href, isLast: i === segments.length - 1 };
  });

  return (
    <header className="flex h-14 items-center border-b border-border px-6">
      <nav className="flex items-center gap-1 text-sm">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
            <span
              className={
                crumb.isLast ? "font-medium text-foreground" : "text-muted-foreground"
              }
            >
              {crumb.label}
            </span>
          </span>
        ))}
      </nav>
    </header>
  );
}
