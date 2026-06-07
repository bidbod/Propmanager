import { Link } from "wouter";
import { UserButton } from "@clerk/react";
import { LayoutDashboard, Home, Users, Receipt, CreditCard, Wrench, Megaphone, Inbox, FileText, MessageSquare, PieChart, Settings, Menu, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar";

const MANAGER_NAV_ITEMS = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Properties", href: "/properties", icon: Home },
  { title: "Tenants", href: "/tenants", icon: Users },
  { title: "Receipts", href: "/receipts", icon: Receipt },
  { title: "Payments", href: "/payments", icon: CreditCard },
  { title: "Maintenance", href: "/maintenance", icon: Wrench },
  { title: "Listings", href: "/listings", icon: Megaphone },
  { title: "Applications", href: "/applications", icon: Inbox },
  { title: "Leases", href: "/leases", icon: FileText },
  { title: "Messages", href: "/messages", icon: MessageSquare },
  { title: "Reports", href: "/reports", icon: PieChart },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function ManagerLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <Sidebar>
          <SidebarHeader className="h-16 flex items-center px-4 border-b">
            <Link href="/" className="font-bold text-lg text-primary flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center">P</div>
              Propcloud
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {MANAGER_NAV_ITEMS.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild>
                        <Link href={item.href} className="flex items-center gap-3">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t">
            <div className="flex items-center gap-3">
              <UserButton />
              <div className="flex flex-col">
                <span className="text-sm font-medium">Manager</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="h-16 flex items-center justify-between px-6 border-b bg-background sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="font-semibold text-lg">Propcloud Control Center</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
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