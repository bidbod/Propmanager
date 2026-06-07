import { useParams, Link } from "wouter";
import { useGetProperty, useGetPropertyFinancials, getGetPropertyFinancialsQueryKey, useListTenants, useListMaintenanceRequests } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Building2, MapPin, Bed, Bath, Square, Edit, Users, Wrench, DollarSign } from "lucide-react";

export default function PropertyDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  const currentYear = new Date().getFullYear();
  
  const { data: property, isLoading } = useGetProperty(id);
  const { data: financials } = useGetPropertyFinancials(id, currentYear, { query: { enabled: !!id, queryKey: getGetPropertyFinancialsQueryKey(id, currentYear) } });
  const { data: tenants } = useListTenants();
  const { data: maintenance } = useListMaintenanceRequests({ propertyId: id });
  
  const propertyTenants = tenants?.filter(t => t.propertyId === id);

  if (isLoading) return <div className="p-6 space-y-4">
    <div className="h-8 bg-muted rounded w-1/3 animate-pulse"></div>
    <div className="h-64 bg-muted rounded-xl animate-pulse"></div>
  </div>;
  
  if (!property) return <div className="p-6">Property not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/properties">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{property.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span>{property.address}, {property.city}, {property.state} {property.zip}</span>
            </div>
          </div>
        </div>
        <Button variant="outline" className="gap-2">
          <Edit className="w-4 h-4" />
          Edit Property
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="md:col-span-1 border-t-4 border-t-primary shadow-sm overflow-hidden flex flex-col">
          {property.imageUrl ? (
            <div className="h-40 w-full bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${property.imageUrl})` }} />
          ) : (
            <div className="h-40 w-full bg-muted flex items-center justify-center shrink-0">
              <Building2 className="w-12 h-12 text-muted-foreground/30" />
            </div>
          )}
          <CardContent className="p-5 flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <Badge variant={property.status === 'occupied' ? 'default' : 'secondary'} className="capitalize">
                {property.status}
              </Badge>
              <span className="font-bold text-lg">${property.rentAmount?.toLocaleString()}/mo</span>
            </div>
            
            <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm mt-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bed className="w-4 h-4 shrink-0" />
                <span>{property.bedrooms || '-'} Beds</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bath className="w-4 h-4 shrink-0" />
                <span>{property.bathrooms || '-'} Baths</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Square className="w-4 h-4 shrink-0" />
                <span>{property.squareFeet ? `${property.squareFeet} sqft` : '-'}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-4 h-4 shrink-0" />
                <span className="capitalize">{property.type}</span>
              </div>
            </div>
            
            {property.description && (
              <div className="mt-6 pt-4 border-t text-sm text-muted-foreground">
                <p>{property.description}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="md:col-span-3">
          <Tabs defaultValue="overview">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="financials">Financials</TabsTrigger>
              <TabsTrigger value="tenants">Tenants</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Net Income ({currentYear})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">${financials?.netIncome.toLocaleString() || '0'}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Open Maintenance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{maintenance?.filter(m => m.status !== 'resolved').length || 0}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Current Tenants</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{propertyTenants?.length || 0}</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="financials">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Financial Overview ({currentYear})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Income</p>
                      <p className="text-3xl font-bold text-green-600">${financials?.totalIncome.toLocaleString() || '0'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
                      <p className="text-3xl font-bold text-destructive">${financials?.totalExpenses.toLocaleString() || '0'}</p>
                    </div>
                  </div>
                  
                  {financials?.expensesByCategory && financials.expensesByCategory.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3">Expenses by Category</h4>
                      <div className="space-y-3">
                        {financials.expensesByCategory.map(cat => (
                          <div key={cat.category} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                            <span className="capitalize">{cat.category.replace('_', ' ')}</span>
                            <span className="font-medium">${cat.total.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="tenants">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg">Current Tenants</CardTitle>
                  <Button size="sm" variant="outline">Add Tenant</Button>
                </CardHeader>
                <CardContent>
                  {!propertyTenants || propertyTenants.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Users className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p>No tenants assigned to this property.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {propertyTenants.map(tenant => (
                        <div key={tenant.id} className="py-3 flex justify-between items-center">
                          <div>
                            <p className="font-medium">{tenant.firstName} {tenant.lastName}</p>
                            <p className="text-xs text-muted-foreground">{tenant.email}</p>
                          </div>
                          <Link href={`/tenants/${tenant.id}`}>
                            <Button variant="ghost" size="sm">View Profile</Button>
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="maintenance">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg">Maintenance Requests</CardTitle>
                  <Button size="sm" variant="outline">New Request</Button>
                </CardHeader>
                <CardContent>
                  {!maintenance || maintenance.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Wrench className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p>No maintenance requests.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {maintenance.map(req => (
                        <div key={req.id} className="py-3 flex justify-between items-center">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium">{req.title}</p>
                              <Badge variant={req.status === 'resolved' ? 'secondary' : 'default'} className="text-[10px] capitalize">
                                {req.status.replace('_', ' ')}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</p>
                          </div>
                          <Button variant="ghost" size="sm">Update</Button>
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