import { useListPayments, useListMaintenanceRequests } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Wrench, AlertCircle, FileText } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

export default function TenantDashboard() {
  const { data: payments, isLoading: isPaymentsLoading } = useListPayments();
  const { data: maintenance, isLoading: isMaintenanceLoading } = useListMaintenanceRequests();

  const nextPayment = payments?.find(p => p.status === 'pending');
  const recentPayments = payments?.filter(p => p.status === 'completed').slice(0, 3);
  const openRequests = maintenance?.filter(m => m.status !== 'resolved');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome Home</h1>
        <p className="text-muted-foreground">Manage your rental, pay rent, and submit requests.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-primary/20 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Rent Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPaymentsLoading ? (
              <div className="h-16 bg-muted animate-pulse rounded"></div>
            ) : nextPayment ? (
              <div>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl font-bold text-foreground">${nextPayment.amount.toLocaleString()}</span>
                  <span className="text-muted-foreground mb-1">due {new Date(nextPayment.paymentDate).toLocaleDateString()}</span>
                </div>
                <Link href="/tenant/pay">
                  <Button className="w-full mt-4">Pay Now</Button>
                </Link>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-green-600 mb-4">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">You're all caught up!</span>
                </div>
                <p className="text-sm text-muted-foreground">Your rent is paid for this month.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Wrench className="w-5 h-5 text-muted-foreground" />
              Active Maintenance
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isMaintenanceLoading ? (
              <div className="h-16 bg-muted animate-pulse rounded"></div>
            ) : openRequests && openRequests.length > 0 ? (
              <div className="space-y-3">
                {openRequests.slice(0, 2).map(req => (
                  <div key={req.id} className="flex justify-between items-start border-b last:border-0 pb-2 last:pb-0">
                    <div>
                      <p className="font-medium text-sm">{req.title}</p>
                      <p className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="outline" className="capitalize text-[10px]">{req.status}</Badge>
                  </div>
                ))}
                <Link href="/tenant/maintenance">
                  <Button variant="outline" className="w-full text-xs h-8">View All Requests</Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground mb-3">No active maintenance requests.</p>
                <Link href="/tenant/maintenance">
                  <Button variant="outline" size="sm">New Request</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            {isPaymentsLoading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-muted animate-pulse rounded"></div>)}
              </div>
            ) : recentPayments && recentPayments.length > 0 ? (
              <div className="space-y-4">
                {recentPayments.map(payment => (
                  <div key={payment.id} className="flex justify-between items-center border-b last:border-0 pb-3 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-sm capitalize">{payment.type} Payment</p>
                        <p className="text-xs text-muted-foreground">{new Date(payment.paymentDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className="font-semibold">${payment.amount.toLocaleString()}</span>
                  </div>
                ))}
                <Link href="/tenant/pay">
                  <Button variant="ghost" className="w-full text-sm">View Payment History</Button>
                </Link>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground py-4 text-center">No payment history found.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/tenant/documents">
                <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <span>My Lease</span>
                </Button>
              </Link>
              <Link href="/tenant/messages">
                <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2">
                  <AlertCircle className="w-5 h-5 text-muted-foreground" />
                  <span>Contact Manager</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}