import React from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, PenTool, GraduationCap, BrainCircuit, BookOpen } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/essay", label: "Essay Grader", icon: PenTool },
    { href: "/scholarships", label: "Scholarships", icon: GraduationCap },
    { href: "/questions", label: "Practice", icon: BrainCircuit },
    { href: "/vocabulary", label: "Vocabulary", icon: BookOpen },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row bg-background">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border shadow-lg z-10 shrink-0">
        <div className="p-6 pb-4">
          <Link href="/" className="flex items-center gap-3 no-underline group outline-none">
            <div className="w-8 h-8 rounded-lg bg-accent text-accent-foreground flex items-center justify-center font-serif font-bold text-xl group-hover:scale-105 transition-transform">
              G
            </div>
            <span className="font-serif font-bold text-xl tracking-wide">
              GlobalPrep <span className="text-accent italic font-normal">AI</span>
            </span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 ${
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium shadow-sm" 
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-accent" : "opacity-70"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-6 text-xs text-sidebar-foreground/50 font-medium tracking-wider uppercase">
          Student Edition
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
