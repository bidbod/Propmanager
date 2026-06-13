import { useState } from "react";
import {
  useListLeases, useCreateLease, useListProperties, useListTenants,
  getListLeasesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { FileText, Search, Plus, Download, PenTool } from "lucide-react";
import { Link } from "wouter";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

function CreateLeaseDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const create = useCreateLease();
  const { data: properties } = useListProperties();
  const { data: tenants } = useListTenants();
  const { toast } = useToast();
  const [form, setForm] = useState({
    propertyId: "", tenantId: "", startDate: "", endDate: "",
    rentAmount: "", depositAmount: "",
  });

  const reset = () => setForm({ propertyId: "", tenantId: "", startDate: "", endDate: "", rentAmount: "", depositAmount: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId || !form.tenantId || !form.startDate || !form.endDate || !form.rentAmount) return;
    create.mutate({
      data: {
        propertyId: parseInt(form.propertyId),
        tenantId: parseInt(form.tenantId),
        startDate: form.startDate,
        endDate: form.endDate,
        rentAmount: parseFloat(form.rentAmount),
        depositAmount: form.depositAmount ? parseFloat(form.depositAmount) : undefined,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListLeasesQueryKey() });
        toast({ title: "Lease created", description: "The lease agreement has been created as a draft." });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to create lease.", variant: "destructive" });
      },
    });
  };

  const propertyTenants = tenants;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Create Lease</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Property</Label>
            <Select value={form.propertyId} onValueChange={v => setForm(p => ({ ...p, propertyId: v, tenantId: "" }))}>
              <SelectTrigger><SelectValue placeholder="Select a property" /></SelectTrigger>
              <SelectContent>
                {properties?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Tenant</Label>
            <Select value={form.tenantId} onValueChange={v => setForm(p => ({ ...p, tenantId: v }))}>
              <SelectTrigger><SelectValue placeholder="Select a tenant" /></SelectTrigger>
              <SelectContent>
                {(propertyTenants ?? tenants)?.map(t => (
                  <SelectItem key={t.id} value={t.id.toString()}>{t.firstName} {t.lastName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="startDate">Start Date</Label>
              <Input id="startDate" type="date" value={form.startDate}
                onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="endDate">End Date</Label>
              <Input id="endDate" type="date" value={form.endDate}
                onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="rentAmount">Monthly Rent ($)</Label>
              <Input id="rentAmount" type="number" placeholder="1500" value={form.rentAmount}
                onChange={e => setForm(p => ({ ...p, rentAmount: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="depositAmount">Security Deposit ($)</Label>
              <Input id="depositAmount" type="number" placeholder="1500" value={form.depositAmount}
                onChange={e => setForm(p => ({ ...p, depositAmount: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit"
              disabled={create.isPending || !form.propertyId || !form.tenantId || !form.startDate || !form.endDate || !form.rentAmount}>
              {create.isPending ? "Creating..." : "Create Lease"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Leases() {
  const { data: leases, isLoading } = useListLeases();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = leases?.filter(l =>
    !search ||
    l.propertyName?.toLowerCase().includes(search.toLowerCase()) ||
    l.tenantName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leases</h1>
          <p className="text-muted-foreground">Manage active leases and upcoming renewals.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Lease
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search leases..." className="pl-9" value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">{search ? "No matching leases" : "No leases found"}</h3>
          <p className="text-muted-foreground mb-6">
            {search ? "Try a different search." : "Create a lease agreement to start managing tenancies."}
          </p>
          {!search && <Button onClick={() => setDialogOpen(true)}>Create Lease</Button>}
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase">
                <tr>
                  <th className="px-6 py-4 font-medium">Property &amp; Tenant</th>
                  <th className="px-6 py-4 font-medium">Duration</th>
                  <th className="px-6 py-4 font-medium">Rent</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered?.map(lease => (
                  <tr key={lease.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{lease.propertyName}</div>
                      <div className="text-muted-foreground mt-0.5">{lease.tenantName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>{new Date(lease.startDate).toLocaleDateString()}</div>
                      <div className="text-muted-foreground mt-0.5">to {new Date(lease.endDate).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">${lease.rentAmount.toLocaleString()}</div>
                      <div className="text-muted-foreground mt-0.5 text-xs">/month</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={
                        lease.status === "active" ? "default" :
                        lease.status === "draft" ? "secondary" : "outline"
                      } className="capitalize">
                        {lease.status}
                      </Badge>
                      {lease.status === "draft" && (
                        <div className="flex gap-1 mt-2 text-xs">
                          <span className={lease.signedByManager ? "text-primary" : "text-muted-foreground"}>Mgr</span>
                          <span>&bull;</span>
                          <span className={lease.signedByTenant ? "text-primary" : "text-muted-foreground"}>Tnt</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {lease.status === "draft" ? (
                          <Button variant="outline" size="sm" className="h-8">
                            <PenTool className="w-3.5 h-3.5 mr-2" />
                            Sign
                          </Button>
                        ) : (
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-8">View</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <CreateLeaseDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
