
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Dumbbell, 
  TrendingUp, 
  Sparkles, 
  BookOpen, 
  UserCircle,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Дашборд", icon: LayoutDashboard },
  { href: "/workouts", label: "Журнал", icon: Dumbbell },
  { href: "/progress", label: "Прогрес", icon: TrendingUp },
  { href: "/ai-planner", label: "ШІ Планувальник", icon: Sparkles },
  { href: "/library", label: "Бібліотека", icon: BookOpen },
  { href: "/profile", label: "Профіль", icon: UserCircle },
  { href: "/admin", label: "Адмін-панель", icon: ShieldCheck },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full border-t border-white/5 bg-background/80 backdrop-blur-lg p-2 md:relative md:h-screen md:w-64 md:flex-col md:border-r md:border-t-0 md:p-6">
      <div className="mb-10 hidden items-center gap-3 px-2 md:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-[0_0_15px_rgba(0,255,255,0.5)]">
          <Dumbbell className="h-6 w-6 text-background" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-white">ФІТНЕС<span className="text-primary">ТРЕК</span></span>
      </div>

      <div className="flex w-full justify-around gap-2 md:flex-col md:justify-start overflow-x-auto md:overflow-x-visible">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest transition-all md:flex-row md:gap-4 md:text-sm whitespace-nowrap",
                isActive 
                  ? "bg-primary/10 text-primary shadow-[inset_0_0_10px_rgba(0,255,255,0.1)] border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-primary drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]" : "")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
