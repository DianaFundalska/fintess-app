"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Activity, Dumbbell, Utensils, User, PieChart } from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: Activity },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/meals", label: "Meals", icon: Utensils },
  { href: "/analytics", label: "Analytics", icon: PieChart },
  { href: "/profile", label: "Profile", icon: User },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel pb-safe border-t md:hidden">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors relative",
                isActive ? "text-accent" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "stroke-[2.5px]")} />
              <span className="text-[10px] font-medium tracking-wide">
                {link.label}
              </span>
              {isActive && (
                <span className="absolute -top-3 w-1.5 h-1.5 rounded-full bg-accent animate-in zoom-in" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-50 glass-panel border-r px-4 py-8">
      <div className="flex items-center gap-2 px-2 mb-10">
        <Activity className="h-6 w-6 text-accent" />
        <span className="text-xl font-bold tracking-tight">GainsTrack</span>
      </div>
      
      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                isActive 
                  ? "bg-accent/10 text-accent font-medium border border-accent/20" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "stroke-[2.5px]")} />
              <span className="text-sm">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2">
         <p className="text-xs text-muted-foreground text-center">v1.2.0 Desktop</p>
      </div>
    </aside>
  );
}
