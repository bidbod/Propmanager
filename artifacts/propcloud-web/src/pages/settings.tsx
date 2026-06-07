import { useGetCurrentUser, useGetSubscription } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon, CreditCard, Shield, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  const { data: user, isLoading: isUserLoading } = useGetCurrentUser({
    query: { queryKey: ['current-user'] }
  });
  const { data: subscription, isLoading: isSubLoading } = useGetSubscription({
    query: { queryKey: ['subscription'] }
  });

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account, billing, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Sidebar (virtual) */}
        <div className="space-y-2">
          <Button variant="secondary" className="w-full justify-start text-left">
            <User className="w-4 h-4 mr-2" /> Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start text-left">
            <CreditCard className="w-4 h-4 mr-2" /> Billing & Plan
          </Button>
          <Button variant="ghost" className="w-full justify-start text-left">
            <Shield className="w-4 h-4 mr-2" /> Security
          </Button>
          <Button variant="ghost" className="w-full justify-start text-left">
            <SettingsIcon className="w-4 h-4 mr-2" /> Preferences
          </Button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue={user?.firstName || ''} placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue={user?.lastName || ''} placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue={user?.email || ''} disabled />
                <p className="text-xs text-muted-foreground">Email is managed by your authentication provider.</p>
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subscription Plan</CardTitle>
              <CardDescription>Manage your current subscription tier.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border rounded-lg bg-muted/30 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">{subscription?.planName || 'Free Plan'}</h3>
                    <Badge variant={subscription?.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                      {subscription?.status || 'Active'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {subscription?.monthlyPrice ? `$${subscription.monthlyPrice}/month` : 'No monthly charge'}
                  </p>
                </div>
                <Button variant="outline" className="mt-4 sm:mt-0">Change Plan</Button>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Usage</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>AI Receipt Scans</span>
                    <span className="font-medium">{user?.scanCreditsUsed || 0} / {user?.tier === 'free' ? '20' : 'Unlimited'}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: user?.tier === 'free' ? `${Math.min(100, ((user?.scanCreditsUsed || 0) / 20) * 100)}%` : '100%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}