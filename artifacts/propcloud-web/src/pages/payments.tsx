import { useState } from "react";
import {
  useListPayments, useRecordPayment, useListProperties, useListTenants,
  getListPaymentsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Search, Plus, Filter } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

function RecordPaymentDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const record = useRecordPayment();
  const { data: properties } = useListProperties();
  const { data: tenants } = useListTenants();
  const { toast } = useToast();
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    propertyId: "", tenantId: "", amount: "", type: "rent",
    paymentDate: today, status: "completed", notes: "",
  });

  const reset = () => setForm({ propertyId: "", tenantId: "", amount: "", type: "rent", paymentDate: today, status: "completed", notes: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId || !form.tenantId || !form.amount) return;
    record.mutate({
      data: {
        propertyId: parseInt(form.propertyId),
        tenantId: parseInt(form.tenantId),
        amount: parseFloat(form.amount),
        type: form.type,
        paymentDate: form.paymentDate,
        status: form.status,
        notes: form.notes || undefined,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListPaymentsQueryKey() });
        toast({ title: "Payment recorded", description: `$${parseFloat(form.amount).toLocaleString()} has been recorded.` });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to record payment.", variant: "destructive" });
      },
    });
  };

  const propertyTenants = tenants;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Record Payment</DialogTitle></DialogHeader>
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
              <Label>Payment Type</Label>
              <Select value={form.type} onValueChange={v => setForm(p => ({ ...p, type: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="deposit">Deposit</SelectItem>
                  <SelectItem value="late_fee">Late Fee</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="amount">Amount ($)</Label>
              <Input id="amount" type="number" placeholder="1500" value={form.amount}
                onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="paymentDate">Payment Date</Label>
              <Input id="paymentDate" type="date" value={form.paymentDate}
                onChange={e => setForm(p => ({ ...p, paymentDate: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Input id="notes" placeholder="e.g. Paid by check #1234" value={form.notes}
              onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={record.isPending || !form.propertyId || !form.tenantId || !form.amount}>
              {record.isPending ? "Recording..." : "Record Payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Payments() {
  const { data: payments, isLoading } = useListPayments();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = payments?.filter(p => {
    const matchesSearch = !search ||
      p.tenantName?.toLowerCase().includes(search.toLowerCase()) ||
      p.propertyName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalCollected = payments?.filter(p => p.status === "completed").reduce((s, p) => s + p.amount, 0) ?? 0;
  const totalPending = payments?.filter(p => p.status === "pending").reduce((s, p) => s + p.amount, 0) ?? 0;
  const totalOverdue = payments?.filter(p => p.status === "overdue").reduce((s, p) => s + p.amount, 0) ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Track rent collection and outstanding balances.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Record Payment
        </Button>
      </div>

      <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search tenant or property..." className="pl-9"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-primary mb-1">Total Collected (MTD)</p>
            <p className="text-2xl font-bold">${totalCollected.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-1">Pending Balance</p>
            <p className="text-2xl font-bold">${totalPending.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-1">Overdue Balance</p>
            <p className="text-2xl font-bold text-destructive">${totalOverdue.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No payments recorded</h3>
          <p className="text-muted-foreground mb-6">Record your first payment when rent is collected.</p>
          <Button onClick={() => setDialogOpen(true)}>Record Payment</Button>
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-medium">Tenant</th>
                  <th className="px-6 py-4 font-medium">Property</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered?.map(payment => (
                  <tr key={payment.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{payment.tenantName}</td>
                    <td className="px-6 py-4 text-muted-foreground">{payment.propertyName}</td>
                    <td className="px-6 py-4"><span className="capitalize">{payment.type}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap">{new Date(payment.paymentDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <Badge variant={
                        payment.status === "completed" ? "secondary" :
                        payment.status === "overdue" ? "destructive" : "outline"
                      } className="capitalize">
                        {payment.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right font-bold">${payment.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <RecordPaymentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
