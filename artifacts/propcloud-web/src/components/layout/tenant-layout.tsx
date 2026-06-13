import { useLocation, Link } from "wouter";
import { UserButton } from "@clerk/react";
import { LayoutDashboard, CreditCard, Wrench, MessageSquare, FileText, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TENANT_NAV_ITEMS = [
  { title: "Overview", href: "/tenant", icon: LayoutDashboard },
  { title: "Pay Rent", href: "/tenant/pay", icon: CreditCard },
  { title: "Maintenance", href: "/tenant/maintenance", icon: Wrench },
  { title: "Messages", href: "/tenant/messages", icon: MessageSquare },
  { title: "Documents", href: "/tenant/documents", icon: FileText },
];

export function TenantLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <header className="h-14 flex items-center justify-between px-6 border-b bg-card sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-6">
          <Link href="/tenant" className="font-bold text-base text-foreground flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow-sm">P</div>
            <span className="tracking-tight">Propcloud</span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {TENANT_NAV_ITEMS.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <button
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    {item.title}
                  </button>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 relative text-muted-foreground hover:text-foreground">
            <Bell className="w-4 h-4" />
          </Button>
          <UserButton />
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
}
