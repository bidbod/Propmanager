import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useGetDashboardSummary, useGetRecentActivity } from "@workspace/api-client-react";
import {
  Building2, DollarSign, Wrench, FileText, Activity,
  ArrowRight, Home, Users, Receipt, CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  { label: "Add Property", href: "/properties", icon: Home, color: "text-blue-600 bg-blue-50" },
  { label: "Record Payment", href: "/payments", icon: CreditCard, color: "text-emerald-600 bg-emerald-50" },
  { label: "Scan Receipt", href: "/receipts", icon: Receipt, color: "text-violet-600 bg-violet-50" },
  { label: "Add Tenant", href: "/tenants", icon: Users, color: "text-amber-600 bg-amber-50" },
];

export default function Dashboard() {
  const { data: summary, isLoading: isSummaryLoading } = useGetDashboardSummary();
  const { data: activity, isLoading: isActivityLoading } = useGetRecentActivity();

  const STAT_CARDS = [
    {
      label: "Properties",
      value: summary?.totalProperties ?? 0,
      sub: summary?.occupancyRate
        ? `${(summary.occupancyRate * 100).toFixed(0)}% occupancy`
        : "No active leases",
      icon: Building2,
      accent: "bg-gradient-to-br from-blue-500 to-blue-600",
      iconBg: "bg-blue-500/20",
    },
    {
      label: "Monthly Income",
      value: `$${((summary?.monthlyIncome ?? 0)).toLocaleString()}`,
      sub: "Collected this month",
      icon: DollarSign,
      accent: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      iconBg: "bg-emerald-500/20",
    },
    {
      label: "Open Maintenance",
      value: summary?.openMaintenanceRequests ?? 0,
      sub: "Pending requests",
      icon: Wrench,
      accent: "bg-gradient-to-br from-amber-500 to-amber-600",
      iconBg: "bg-amber-500/20",
    },
    {
      label: "Pending Applications",
      value: summary?.pendingApplications ?? 0,
      sub: "Awaiting review",
      icon: FileText,
      accent: "bg-gradient-to-br from-violet-500 to-violet-600",
      iconBg: "bg-violet-500/20",
    },
  ];

  if (isSummaryLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted rounded-lg w-1/4 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Overview of your property portfolio.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, i) => (
          <div
            key={i}
            className={cn("rounded-2xl p-5 text-white shadow-md relative overflow-hidden", card.accent)}
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10" />
            <div className="absolute -right-2 -bottom-6 w-20 h-20 rounded-full bg-white/5" />
            <div className="relative">
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center mb-3", card.iconBg)}>
                <card.icon className="w-4.5 h-4.5 text-white" />
              </div>
              <p className="text-sm text-white/75 font-medium">{card.label}</p>
              <p className="text-3xl font-bold mt-1">{card.value}</p>
              <p className="text-xs text-white/60 mt-1">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader className="pb-3 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Activity className="w-4 h-4 text-muted-foreground" />
                Recent Activity
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            {isActivityLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-12 bg-muted rounded-lg animate-pulse" />
                ))}
              </div>
            ) : activity && activity.length > 0 ? (
              <div className="space-y-1">
                {activity.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.description}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                        {item.propertyName && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground/50 inline-block" />
                            <span>{item.propertyName}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Activity className="w-8 h-8 text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">No recent activity yet.</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Actions across your portfolio will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-2">
            {QUICK_ACTIONS.map(({ label, href, icon: Icon, color }) => (
              <Link key={href} href={href}>
                <Button
                  variant="ghost"
                  className="w-full justify-between h-11 px-3 font-medium group hover:bg-muted/70"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", color)}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{label}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
