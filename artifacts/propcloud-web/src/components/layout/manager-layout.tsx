import { useLocation, Link } from "wouter";
import { UserButton, useUser } from "@clerk/react";
import {
  LayoutDashboard, Home, Users, Receipt, CreditCard, Wrench,
  Megaphone, Inbox, FileText, MessageSquare, PieChart, Settings,
  Bell, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar, SidebarContent, SidebarHeader, SidebarFooter,
  SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuItem, SidebarMenuButton,
  SidebarProvider, SidebarTrigger, SidebarInset,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Properties", href: "/properties", icon: Home },
      { title: "Tenants", href: "/tenants", icon: Users },
    ],
  },
  {
    label: "Financial",
    items: [
      { title: "Payments", href: "/payments", icon: CreditCard },
      { title: "Receipts", href: "/receipts", icon: Receipt },
      { title: "Reports", href: "/reports", icon: PieChart },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Maintenance", href: "/maintenance", icon: Wrench },
      { title: "Leases", href: "/leases", icon: FileText },
      { title: "Messages", href: "/messages", icon: MessageSquare },
    ],
  },
  {
    label: "Growth",
    items: [
      { title: "Listings", href: "/listings", icon: Megaphone },
      { title: "Applications", href: "/applications", icon: Inbox },
    ],
  },
];

export function ManagerLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user } = useUser();

  const pageTitle = NAV_GROUPS
    .flatMap(g => g.items)
    .find(item => item.href === location)?.title ?? "Propcloud";

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <Sidebar>
          <SidebarHeader className="h-14 flex items-center px-4 border-b border-sidebar-border">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold text-sm shadow-sm">
                P
              </div>
              <span className="font-bold text-base text-sidebar-foreground tracking-tight">Propcloud</span>
            </Link>
          </SidebarHeader>

          <SidebarContent className="py-3">
            {NAV_GROUPS.map((group) => (
              <SidebarGroup key={group.label} className="mb-1">
                <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40 px-3 mb-1">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => {
                      const isActive = location === item.href;
                      return (
                        <SidebarMenuItem key={item.href}>
                          <SidebarMenuButton asChild isActive={isActive}>
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all",
                                isActive
                                  ? "bg-sidebar-primary/15 text-sidebar-primary"
                                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                              )}
                            >
                              <item.icon className={cn("w-4 h-4 shrink-0", isActive ? "text-sidebar-primary" : "")} />
                              <span>{item.title}</span>
                              {isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-60" />}
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border p-3 space-y-1">
            <Link href="/settings">
              <button className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all",
                location === "/settings"
                  ? "bg-sidebar-primary/15 text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
              )}>
                <Settings className="w-4 h-4 shrink-0" />
                <span>Settings</span>
              </button>
            </Link>
            <div className="flex items-center gap-3 px-3 py-2">
              <UserButton />
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium text-sidebar-foreground truncate">
                  {user?.firstName ? `${user.firstName} ${user.lastName ?? ""}`.trim() : "Manager"}
                </span>
                <span className="text-[10px] text-sidebar-foreground/50 truncate">{user?.primaryEmailAddress?.emailAddress ?? ""}</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="h-14 flex items-center justify-between px-6 border-b bg-card sticky top-0 z-10 shadow-sm">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <div className="h-4 w-px bg-border" />
              <h1 className="font-semibold text-sm text-foreground">{pageTitle}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative h-8 w-8 text-muted-foreground hover:text-foreground">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-destructive rounded-full ring-1 ring-background" />
              </Button>
            </div>
          </header>
          <main className="p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
