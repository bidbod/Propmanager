import { useParams, Link } from "wouter";
import { useGetTenant, useListPayments, useListMessageThreads } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, Mail, Phone, Home, CreditCard, MessageSquare, Edit } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TenantDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  const { data: tenant, isLoading } = useGetTenant(id);
  const { data: payments } = useListPayments({ tenantId: id });
  const { data: threads } = useListMessageThreads();
  
  const tenantThreads = threads?.filter(t => t.participantNames.includes(tenant?.firstName || ''));

  if (isLoading) return <div className="p-6 space-y-4">
    <div className="h-8 bg-muted rounded w-32 animate-pulse"></div>
    <div className="h-64 bg-muted rounded-xl animate-pulse"></div>
  </div>;
  
  if (!tenant) return <div className="p-6">Tenant not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/tenants">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{tenant.firstName} {tenant.lastName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={tenant.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                {tenant.status}
              </Badge>
              <span className="text-sm text-muted-foreground">Tenant ID: {tenant.id}</span>
            </div>
          </div>
        </div>
        <Button variant="outline" className="gap-2">
          <Edit className="w-4 h-4" />
          Edit Tenant
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-t-4 border-t-primary shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Contact Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="break-all">{tenant.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
              <span>{tenant.phone || 'No phone provided'}</span>
            </div>
            <div className="flex items-center gap-3 text-sm pt-4 border-t">
              <Home className="w-4 h-4 text-muted-foreground shrink-0" />
              <div>
                <p className="font-medium">{tenant.propertyName || 'Unassigned'}</p>
                {tenant.leaseStartDate && tenant.leaseEndDate && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Lease: {new Date(tenant.leaseStartDate).toLocaleDateString()} - {new Date(tenant.leaseEndDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2">
          <Tabs defaultValue="payments">
            <TabsList className="mb-4">
              <TabsTrigger value="payments">Payment History</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
            </TabsList>
            
            <TabsContent value="payments">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg">Payments</CardTitle>
                  <Button size="sm" variant="outline">Record Payment</Button>
                </CardHeader>
                <CardContent>
                  {!payments || payments.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CreditCard className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p>No payment history found.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {payments.map(payment => (
                        <div key={payment.id} className="flex justify-between items-center border-b last:border-0 pb-3 last:pb-0">
                          <div>
                            <p className="font-medium capitalize">{payment.type} Payment</p>
                            <p className="text-xs text-muted-foreground">{new Date(payment.paymentDate).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${payment.amount.toLocaleString()}</p>
                            <Badge variant={payment.status === 'completed' ? 'secondary' : 'outline'} className="text-[10px] mt-1 capitalize">
                              {payment.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="messages">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg">Conversations</CardTitle>
                  <Link href="/messages">
                    <Button size="sm" variant="outline">Go to Messages</Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {!tenantThreads || tenantThreads.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p>No messages found.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {tenantThreads.map(thread => (
                        <div key={thread.id} className="p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                          <div className="flex justify-between items-baseline mb-1">
                            <h4 className="font-medium">{thread.subject}</h4>
                            <span className="text-xs text-muted-foreground">
                              {new Date(thread.lastMessageAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-1">{thread.lastMessage}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}