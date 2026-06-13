import { useState } from "react";
import {
  useListTenants, useCreateTenant, useListProperties,
  getListTenantsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Plus, Mail, Phone } from "lucide-react";
import { Link } from "wouter";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

function AddTenantDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const createTenant = useCreateTenant();
  const { data: properties } = useListProperties();
  const { toast } = useToast();
  const NONE = "__none__";
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    propertyId: NONE, rentAmount: "", leaseStartDate: "", leaseEndDate: "",
  });

  const reset = () => setForm({ firstName: "", lastName: "", email: "", phone: "", propertyId: NONE, rentAmount: "", leaseStartDate: "", leaseEndDate: "" });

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

  const f = (label: string, key: keyof typeof form, placeholder?: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={key}>{label}</Label>
      <Input id={key} type={type} placeholder={placeholder} value={form[key]}
        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
    </div>
  );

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
          <div className="space-y-1.5">
            <Label>Assign to Property (optional)</Label>
            <Select value={form.propertyId} onValueChange={v => setForm(p => ({ ...p, propertyId: v }))}>
              <SelectTrigger><SelectValue placeholder="None" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">None</SelectItem>
                {properties?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          {form.propertyId && form.propertyId !== NONE && (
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

export default function Tenants() {
  const { data: tenants, isLoading } = useListTenants();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = tenants?.filter(t =>
    !search ||
    `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    t.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
          <p className="text-muted-foreground">Manage your tenants and their contact information.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Tenant
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search tenants..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">{search ? "No matching tenants" : "No tenants found"}</h3>
          <p className="text-muted-foreground mb-6">{search ? "Try a different search." : "Add a tenant to start managing them here."}</p>
          {!search && <Button onClick={() => setDialogOpen(true)}>Add Tenant</Button>}
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Contact</th>
                  <th className="px-6 py-4 font-medium">Property</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered?.map(tenant => (
                  <tr key={tenant.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-base">{tenant.firstName} {tenant.lastName}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Mail className="w-3.5 h-3.5" />
                        <span>{tenant.email}</span>
                      </div>
                      {tenant.phone && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="w-3.5 h-3.5" />
                          <span>{tenant.phone}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{tenant.propertyName || "Unassigned"}</div>
                      {tenant.rentAmount && <div className="text-xs text-muted-foreground mt-0.5">${tenant.rentAmount.toLocaleString()}/mo</div>}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={tenant.status === "active" ? "default" : "secondary"} className="capitalize">
                        {tenant.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/tenants/${tenant.id}`}>
                        <Button variant="ghost" size="sm">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AddTenantDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
