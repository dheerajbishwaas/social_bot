"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Sparkles,
  Calendar,
  TrendingUp,
  Settings,
  BotMessageSquare,
  Link2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { NavItem } from "@/lib/types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function SidebarNav({ isCollapsed = false }: { isCollapsed?: boolean }) {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    {
      href: "/dashboard/overview",
      label: "Overview",
      icon: LayoutGrid,
    },
    {
      href: "/dashboard/create",
      label: "Create Content",
      icon: Sparkles,
    },
    {
      href: "/dashboard/schedule",
      label: "Schedule",
      icon: Calendar,
    },
    {
      href: "/dashboard/trends",
      label: "Trends",
      icon: TrendingUp,
    },
    {
      href: "/dashboard/settings",
      label: "AI Settings",
      icon: Settings,
    },
     {
      href: "/dashboard/settings/integrations",
      label: "Integrations",
      icon: Link2,
    },
  ];

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex h-full max-h-screen flex-col gap-2",
          isCollapsed && "items-center"
        )}
      >
        <div className="flex h-16 items-center border-b px-4 lg:h-16 lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <BotMessageSquare className="h-6 w-6 text-primary" />
            {!isCollapsed && <span className="font-headline text-lg">Social Spark</span>}
          </Link>
        </div>
        <nav
          className={cn(
            "grid items-start gap-1 px-2 text-sm font-medium lg:px-4 flex-1 overflow-auto",
            isCollapsed && "px-2"
          )}
        >
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            if (isCollapsed) {
              return (
                <Tooltip key={item.href} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                        isActive && "bg-accent text-accent-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="sr-only">{item.label}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-accent text-primary"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
                {item.href === "/dashboard/schedule" && (
                  <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">3</Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </TooltipProvider>
  );
}
