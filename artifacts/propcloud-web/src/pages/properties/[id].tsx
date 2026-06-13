import { useState } from "react";
import { useParams, Link } from "wouter";
import {
  useGetProperty, useGetPropertyFinancials, getGetPropertyFinancialsQueryKey,
  useListTenants, useListMaintenanceRequests,
  useUpdateProperty, useCreateTenant, useCreateMaintenanceRequest,
  getListPropertiesQueryKey, getListTenantsQueryKey, getListMaintenanceRequestsQueryKey,
  getGetPropertyQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Building2, MapPin, Bed, Bath, Square, Edit, Users, Wrench, DollarSign } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

function EditPropertyDialog({
  open,
  onOpenChange,
  property,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  property: {
    id: number;
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    type: string;
    status: string;
    bedrooms?: number | null;
    bathrooms?: number | null;
    squareFeet?: number | null;
    rentAmount?: number | null;
    description?: string | null;
  };
}) {
  const qc = useQueryClient();
  const update = useUpdateProperty();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: property.name ?? "",
    address: property.address ?? "",
    city: property.city ?? "",
    state: property.state ?? "",
    zip: property.zip ?? "",
    type: property.type ?? "single_family",
    status: property.status ?? "vacant",
    bedrooms: property.bedrooms != null ? String(property.bedrooms) : "",
    bathrooms: property.bathrooms != null ? String(property.bathrooms) : "",
    squareFeet: property.squareFeet != null ? String(property.squareFeet) : "",
    rentAmount: property.rentAmount != null ? String(property.rentAmount) : "",
    description: property.description ?? "",
  });

  const field = (label: string, key: keyof typeof form, placeholder?: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={key}>{label}</Label>
      <Input
        id={key}
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
      />
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate({
      id: property.id,
      data: {
        name: form.name,
        address: form.address,
        city: form.city,
        state: form.state,
        zip: form.zip,
        type: form.type,
        status: form.status,
        bedrooms: form.bedrooms ? parseInt(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? parseFloat(form.bathrooms) : undefined,
        squareFeet: form.squareFeet ? parseInt(form.squareFeet) : undefined,
        rentAmount: form.rentAmount ? parseFloat(form.rentAmount) : undefined,
        description: form.description || undefined,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListPropertiesQueryKey() });
        qc.invalidateQueries({ queryKey: getGetPropertyQueryKey(property.id) });
        toast({ title: "Property updated", description: `${form.name} has been updated.` });
        onOpenChange(false);
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to update property.", variant: "destructive" });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Edit Property</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {field("Property Name", "name", "e.g. 123 Elm Street")}
          {field("Street Address", "address", "123 Elm Street")}
          <div className="grid grid-cols-3 gap-3">
            {field("City", "city", "Austin")}
            {field("State", "state", "TX")}
            {field("Zip", "zip", "78701")}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="single_family">Single Family</SelectItem>
                  <SelectItem value="multi_family">Multi Family</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vacant">Vacant</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {field("Bedrooms", "bedrooms", "3", "number")}
            {field("Bathrooms", "bathrooms", "2", "number")}
            {field("Sq Ft", "squareFeet", "1200", "number")}
          </div>
          {field("Monthly Rent ($)", "rentAmount", "1500", "number")}
          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the property..."
              rows={3}
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button
              type="submit"
              disabled={update.isPending || !form.name || !form.address || !form.city || !form.state || !form.zip}
            >
              {update.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AddTenantDialog({
  open,
  onOpenChange,
  defaultPropertyId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  defaultPropertyId?: number;
}) {
  const qc = useQueryClient();
  const createTenant = useCreateTenant();
  const { toast } = useToast();
  const NONE = "__none__";
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    propertyId: defaultPropertyId ? String(defaultPropertyId) : NONE,
    rentAmount: "",
    leaseStartDate: "",
    leaseEndDate: "",
  });

  const reset = () => setForm({
    firstName: "", lastName: "", email: "", phone: "",
    propertyId: defaultPropertyId ? String(defaultPropertyId) : NONE,
    rentAmount: "", leaseStartDate: "", leaseEndDate: "",
  });

  const f = (label: string, key: keyof typeof form, placeholder?: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={key}>{label}</Label>
      <Input id={key} type={type} placeholder={placeholder} value={form[key]}
        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTenant.mutate({
      data: {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone || undefined,
        propertyId: (form.propertyId && form.propertyId !== NONE) ? parseInt(form.propertyId) : undefined,
        rentAmount: form.rentAmount ? parseFloat(form.rentAmount) : undefined,
        leaseStartDate: form.leaseStartDate || undefined,
        leaseEndDate: form.leaseEndDate || undefined,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListTenantsQueryKey() });
        toast({ title: "Tenant added", description: `${form.firstName} ${form.lastName} has been added.` });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to add tenant.", variant: "destructive" });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Add Tenant</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {f("First Name", "firstName", "Jane")}
            {f("Last Name", "lastName", "Smith")}
          </div>
          {f("Email", "email", "jane@example.com", "email")}
          {f("Phone", "phone", "+1 (512) 555-0100", "tel")}
          {(form.propertyId && form.propertyId !== NONE) && (
            <>
              {f("Monthly Rent ($)", "rentAmount", "1500", "number")}
              <div className="grid grid-cols-2 gap-3">
                {f("Lease Start", "leaseStartDate", "", "date")}
                {f("Lease End", "leaseEndDate", "", "date")}
              </div>
            </>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={createTenant.isPending || !form.firstName || !form.lastName || !form.email}>
              {createTenant.isPending ? "Adding..." : "Add Tenant"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function NewMaintenanceRequestDialog({
  open,
  onOpenChange,
  defaultPropertyId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  defaultPropertyId?: number;
}) {
  const qc = useQueryClient();
  const create = useCreateMaintenanceRequest();
  const { data: tenants } = useListTenants();
  const { toast } = useToast();
  const [form, setForm] = useState({
    tenantId: "__none__",
    title: "",
    description: "",
    priority: "normal",
  });

  const reset = () => setForm({ tenantId: "__none__", title: "", description: "", priority: "normal" });

  const propertyTenants = defaultPropertyId
    ? tenants?.filter(t => t.propertyId === defaultPropertyId)
    : tenants;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!defaultPropertyId || !form.title || !form.description) return;
    create.mutate({
      data: {
        propertyId: defaultPropertyId,
        tenantId: (form.tenantId && form.tenantId !== "__none__") ? parseInt(form.tenantId) : undefined,
        title: form.title,
        description: form.description,
        priority: form.priority,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListMaintenanceRequestsQueryKey() });
        toast({ title: "Work order created", description: `"${form.title}" has been added.` });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to create work order.", variant: "destructive" });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>New Maintenance Request</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Tenant (optional)</Label>
            <Select value={form.tenantId} onValueChange={v => setForm(p => ({ ...p, tenantId: v }))}>
              <SelectTrigger><SelectValue placeholder="None" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">None</SelectItem>
                {propertyTenants?.map(t => (
                  <SelectItem key={t.id} value={t.id.toString()}>{t.firstName} {t.lastName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="title">Issue Summary</Label>
            <Input id="title" placeholder="e.g. Leaking faucet in bathroom" value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label>Priority</Label>
            <Select value={form.priority} onValueChange={v => setForm(p => ({ ...p, priority: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="maint-description">Description</Label>
            <Textarea id="maint-description" placeholder="Describe the issue in detail..." rows={3}
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={create.isPending || !form.title || !form.description}>
              {create.isPending ? "Creating..." : "Create Work Order"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function PropertyDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  const currentYear = new Date().getFullYear();

  const { data: property, isLoading } = useGetProperty(id);
  const { data: financials } = useGetPropertyFinancials(id, currentYear, { query: { enabled: !!id, queryKey: getGetPropertyFinancialsQueryKey(id, currentYear) } });
  const { data: tenants } = useListTenants();
  const { data: maintenance } = useListMaintenanceRequests({ propertyId: id });

  const [editOpen, setEditOpen] = useState(false);
  const [addTenantOpen, setAddTenantOpen] = useState(false);
  const [newRequestOpen, setNewRequestOpen] = useState(false);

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
        <Button variant="outline" className="gap-2" onClick={() => setEditOpen(true)}>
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
                  <Button size="sm" variant="outline" onClick={() => setAddTenantOpen(true)}>Add Tenant</Button>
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
                  <Button size="sm" variant="outline" onClick={() => setNewRequestOpen(true)}>New Request</Button>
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

      <EditPropertyDialog open={editOpen} onOpenChange={setEditOpen} property={property} />
      <AddTenantDialog open={addTenantOpen} onOpenChange={setAddTenantOpen} defaultPropertyId={id} />
      <NewMaintenanceRequestDialog open={newRequestOpen} onOpenChange={setNewRequestOpen} defaultPropertyId={id} />
    </div>
  );
}
