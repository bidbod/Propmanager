import { useState } from "react";
import {
  useListMaintenanceRequests, useCreateMaintenanceRequest,
  useListProperties, useListTenants,
  getListMaintenanceRequestsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Wrench, Search, Plus, Filter } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

function CreateWorkOrderDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const create = useCreateMaintenanceRequest();
  const { data: properties } = useListProperties();
  const { data: tenants } = useListTenants();
  const { toast } = useToast();
  const [form, setForm] = useState({
    propertyId: "", tenantId: "__none__", title: "", description: "", priority: "normal",
  });

  const reset = () => setForm({ propertyId: "", tenantId: "__none__", title: "", description: "", priority: "normal" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId) return;
    create.mutate({
      data: {
        propertyId: parseInt(form.propertyId),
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

  const propertyTenants = form.propertyId
    ? tenants?.filter(t => t.propertyId === parseInt(form.propertyId))
    : tenants;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Create Work Order</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Property</Label>
            <Select value={form.propertyId} onValueChange={v => setForm(p => ({ ...p, propertyId: v, tenantId: "__none__" }))}>
              <SelectTrigger><SelectValue placeholder="Select a property" /></SelectTrigger>
              <SelectContent>
                {properties?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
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
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe the issue in detail..." rows={3}
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={create.isPending || !form.propertyId || !form.title || !form.description}>
              {create.isPending ? "Creating..." : "Create Work Order"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Maintenance() {
  const { data: requests, isLoading } = useListMaintenanceRequests();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");

  const filtered = requests?.filter(r => {
    const matchesSearch = !search ||
      r.title?.toLowerCase().includes(search.toLowerCase()) ||
      r.propertyName?.toLowerCase().includes(search.toLowerCase()) ||
      r.tenantName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "open" && r.status !== "resolved") ||
      (statusFilter === "resolved" && r.status === "resolved");
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground">Manage and track repair requests across all properties.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Work Order
        </Button>
      </div>

      <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search issues, properties, or tenants..." className="pl-9"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open &amp; In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Wrench className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No maintenance requests</h3>
          <p className="text-muted-foreground mb-6">All properties are currently well maintained.</p>
          <Button onClick={() => setDialogOpen(true)}>Create Work Order</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered?.map(req => (
            <Card key={req.id} className="cursor-pointer border-l-4" style={{
              borderLeftColor:
                req.priority === "emergency" ? "var(--destructive)" :
                req.priority === "high" ? "orange" :
                req.priority === "low" ? "gray" : "var(--primary)",
            }}>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant={
                    req.status === "resolved" ? "secondary" :
                    req.status === "in_progress" ? "default" : "outline"
                  } className="capitalize">
                    {req.status.replace("_", " ")}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-lg mb-1 truncate">{req.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[40px]">{req.description}</p>
                <div className="pt-4 border-t text-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-muted-foreground">Property:</span>
                    <span className="font-medium truncate max-w-[150px]">{req.propertyName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Tenant:</span>
                    <span className="truncate max-w-[150px]">{req.tenantName || "—"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CreateWorkOrderDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
