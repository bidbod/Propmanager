import { Link } from "wouter";
import { UserButton } from "@clerk/react";
import { LayoutDashboard, CreditCard, Wrench, MessageSquare, FileText, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const TENANT_NAV_ITEMS = [
  { title: "Overview", href: "/tenant", icon: LayoutDashboard },
  { title: "Pay Rent", href: "/tenant/pay", icon: CreditCard },
  { title: "Maintenance", href: "/tenant/maintenance", icon: Wrench },
  { title: "Messages", href: "/tenant/messages", icon: MessageSquare },
  { title: "Documents", href: "/tenant/documents", icon: FileText },
];

export function TenantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="h-16 flex items-center justify-between px-6 border-b bg-background sticky top-0 z-10">
        <div className="flex items-center gap-8">
          <Link href="/tenant" className="font-bold text-lg text-primary flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center">P</div>
            Propcloud
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {TENANT_NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant="ghost" className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  {item.title}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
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