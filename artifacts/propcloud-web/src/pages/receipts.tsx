import { useState } from "react";
import {
  useListReceipts, useCreateReceipt, useScanReceipt, useListProperties,
  getListReceiptsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Receipt as ReceiptIcon, Search, Upload, Filter, Camera, Sparkles } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const CATEGORIES = ["maintenance", "utilities", "insurance", "taxes", "repairs", "supplies", "other"];

function ManualReceiptDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const create = useCreateReceipt();
  const { data: properties } = useListProperties();
  const { toast } = useToast();
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    propertyId: "", vendor: "", amount: "", category: "maintenance",
    date: today, description: "",
  });

  const reset = () => setForm({ propertyId: "", vendor: "", amount: "", category: "maintenance", date: today, description: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId || !form.vendor || !form.amount) return;
    create.mutate({
      data: {
        propertyId: parseInt(form.propertyId),
        vendor: form.vendor,
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date,
        description: form.description || undefined,
        aiScanned: false,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListReceiptsQueryKey() });
        toast({ title: "Receipt saved", description: `${form.vendor} — $${parseFloat(form.amount).toLocaleString()}` });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to save receipt.", variant: "destructive" });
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
        <DialogHeader><DialogTitle>Upload Receipt</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Property</Label>
            <Select value={form.propertyId} onValueChange={v => setForm(p => ({ ...p, propertyId: v }))}>
              <SelectTrigger><SelectValue placeholder="Select a property" /></SelectTrigger>
              <SelectContent>
                {properties?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          {f("Vendor / Payee", "vendor", "e.g. Home Depot")}
          {f("Amount ($)", "amount", "250.00", "number")}
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          {f("Date", "date", "", "date")}
          {f("Description (optional)", "description", "e.g. Faucet repair")}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={create.isPending || !form.propertyId || !form.vendor || !form.amount}>
              {create.isPending ? "Saving..." : "Save Receipt"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AiScanDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const scanReceipt = useScanReceipt();
  const create = useCreateReceipt();
  const { data: properties } = useListProperties();
  const { toast } = useToast();
  const [propertyId, setPropertyId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [scanResult, setScanResult] = useState<{ vendor: string; amount: number; date: string; category: string; description?: string | null } | null>(null);
  const [step, setStep] = useState<"input" | "review">("input");

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) return;
    scanReceipt.mutate({ data: { imageBase64: "", imageUrl } }, {
      onSuccess: (result) => {
        setScanResult(result);
        setStep("review");
      },
      onError: (err: any) => {
        toast({ title: "Scan failed", description: err?.data?.error ?? "Could not scan the image.", variant: "destructive" });
      },
    });
  };

  const handleSave = () => {
    if (!scanResult || !propertyId) return;
    create.mutate({
      data: {
        propertyId: parseInt(propertyId),
        vendor: scanResult.vendor,
        amount: scanResult.amount,
        category: scanResult.category,
        date: scanResult.date,
        description: scanResult.description ?? undefined,
        aiScanned: true,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListReceiptsQueryKey() });
        toast({ title: "Receipt saved", description: `AI scan: ${scanResult.vendor} — $${scanResult.amount}` });
        onOpenChange(false);
        setStep("input");
        setScanResult(null);
        setPropertyId("");
        setImageUrl("");
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={v => { onOpenChange(v); if (!v) { setStep("input"); setScanResult(null); } }}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Scan Receipt
          </DialogTitle>
        </DialogHeader>

        {step === "input" ? (
          <form onSubmit={handleScan} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Property</Label>
              <Select value={propertyId} onValueChange={setPropertyId}>
                <SelectTrigger><SelectValue placeholder="Select a property" /></SelectTrigger>
                <SelectContent>
                  {properties?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="imageUrl">Receipt Image URL</Label>
              <Input id="imageUrl" placeholder="https://example.com/receipt.jpg" value={imageUrl}
                onChange={e => setImageUrl(e.target.value)} />
              <p className="text-xs text-muted-foreground">Paste a publicly accessible URL to your receipt image.</p>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit" disabled={scanReceipt.isPending || !imageUrl || !propertyId} className="gap-2">
                <Sparkles className="w-4 h-4" />
                {scanReceipt.isPending ? "Scanning..." : "Scan Receipt"}
              </Button>
            </DialogFooter>
          </form>
        ) : scanResult ? (
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-3 border">
              <p className="text-sm font-medium text-muted-foreground mb-2">AI extracted the following:</p>
              {[
                ["Vendor", scanResult.vendor],
                ["Amount", `$${scanResult.amount}`],
                ["Date", scanResult.date],
                ["Category", scanResult.category],
                ...(scanResult.description ? [["Description", scanResult.description]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium capitalize">{value}</span>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setStep("input")}>Re-scan</Button>
              <Button onClick={handleSave} disabled={create.isPending}>
                {create.isPending ? "Saving..." : "Save Receipt"}
              </Button>
            </DialogFooter>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export default function Receipts() {
  const { data: receipts, isLoading } = useListReceipts();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [manualOpen, setManualOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  const filtered = receipts?.filter(r => {
    const matchesSearch = !search ||
      r.vendor?.toLowerCase().includes(search.toLowerCase()) ||
      r.description?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || r.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Receipts</h1>
          <p className="text-muted-foreground">Track expenses and manage scanned receipts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-primary/5 text-primary border-primary/20 hover:bg-primary/10"
            onClick={() => setAiOpen(true)}>
            <Camera className="w-4 h-4" />
            AI Scan Receipt
          </Button>
          <Button className="gap-2" onClick={() => setManualOpen(true)}>
            <Upload className="w-4 h-4" />
            Upload Manual
          </Button>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search vendors or descriptions..." className="pl-9"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <ReceiptIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">{search || categoryFilter !== "all" ? "No matching receipts" : "No receipts yet"}</h3>
          <p className="text-muted-foreground mb-6">
            {search || categoryFilter !== "all" ? "Try a different search or filter." : "Upload your first receipt to start tracking expenses."}
          </p>
          {!search && categoryFilter === "all" && (
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => setAiOpen(true)} className="gap-2">
                <Camera className="w-4 h-4" /> AI Scan
              </Button>
              <Button onClick={() => setManualOpen(true)} className="gap-2">
                <Upload className="w-4 h-4" /> Upload Manual
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Vendor</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Property</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered?.map(receipt => (
                  <tr key={receipt.id} className="hover:bg-muted/30 transition-colors cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                      {new Date(receipt.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{receipt.vendor}</div>
                      {receipt.description && <div className="text-xs text-muted-foreground mt-0.5 truncate max-w-[200px]">{receipt.description}</div>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize text-xs">{receipt.category}</Badge>
                        {receipt.aiScanned && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 gap-1">
                            <Sparkles className="w-2.5 h-2.5" /> AI
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{receipt.propertyName || "—"}</td>
                    <td className="px-6 py-4 text-right font-bold">${Number(receipt.amount).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ManualReceiptDialog open={manualOpen} onOpenChange={setManualOpen} />
      <AiScanDialog open={aiOpen} onOpenChange={setAiOpen} />
    </div>
  );
}
