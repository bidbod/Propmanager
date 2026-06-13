import { useState } from "react";
import {
  useListListings, useCreateListing, useDeleteListing,
  useListProperties, getListListingsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Search, Plus, MoreVertical } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

function CreateListingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const create = useCreateListing();
  const { data: properties } = useListProperties();
  const { toast } = useToast();
  const [form, setForm] = useState({
    propertyId: "", title: "", description: "", rentAmount: "", availableDate: "",
  });

  const reset = () => setForm({ propertyId: "", title: "", description: "", rentAmount: "", availableDate: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId || !form.rentAmount) return;
    create.mutate({
      data: {
        propertyId: parseInt(form.propertyId),
        title: form.title,
        description: form.description || undefined,
        rentAmount: parseFloat(form.rentAmount),
        availableDate: form.availableDate || undefined,
      },
    }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListListingsQueryKey() });
        toast({ title: "Listing created", description: `"${form.title}" is now live.` });
        onOpenChange(false);
        reset();
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to create listing.", variant: "destructive" });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Create Listing</DialogTitle></DialogHeader>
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
          <div className="space-y-1.5">
            <Label htmlFor="title">Listing Title</Label>
            <Input id="title" placeholder="e.g. Spacious 3BR in Austin" value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe the property..." rows={3}
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="rentAmount">Monthly Rent ($)</Label>
              <Input id="rentAmount" type="number" placeholder="1500" value={form.rentAmount}
                onChange={e => setForm(p => ({ ...p, rentAmount: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="availableDate">Available Date</Label>
              <Input id="availableDate" type="date" value={form.availableDate}
                onChange={e => setForm(p => ({ ...p, availableDate: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={create.isPending || !form.propertyId || !form.title || !form.rentAmount}>
              {create.isPending ? "Creating..." : "Create Listing"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Listings() {
  const { data: listings, isLoading } = useListListings();
  const deleteListing = useDeleteListing();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = listings?.filter(l =>
    !search ||
    l.title?.toLowerCase().includes(search.toLowerCase()) ||
    l.propertyName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number, title: string) => {
    deleteListing.mutate({ id }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListListingsQueryKey() });
        toast({ title: "Listing deleted", description: `"${title}" has been removed.` });
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Listings</h1>
          <p className="text-muted-foreground">Manage and syndicate your property listings.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Listing
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search listings..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-40 bg-muted animate-pulse" />
              <CardContent className="p-4 space-y-3">
                <div className="h-5 bg-muted rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">{search ? "No matching listings" : "No active listings"}</h3>
          <p className="text-muted-foreground mb-6">
            {search ? "Try a different search." : "Create a listing to start marketing your properties."}
          </p>
          {!search && <Button onClick={() => setDialogOpen(true)}>Create Listing</Button>}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered?.map(listing => (
            <Card key={listing.id} className="overflow-hidden flex flex-col h-full">
              {listing.imageUrls && listing.imageUrls.length > 0 ? (
                <div className="h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${listing.imageUrls[0]})` }} />
              ) : (
                <div className="h-40 w-full bg-muted flex items-center justify-center">
                  <Megaphone className="w-10 h-10 text-muted-foreground/30" />
                </div>
              )}
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={listing.status === "active" ? "default" : "secondary"} className="capitalize">
                    {listing.status}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="-mr-2 -mt-2 h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Listing</DropdownMenuItem>
                      <DropdownMenuItem>Syndicate</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(listing.id, listing.title)}>
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <h3 className="font-bold text-lg leading-tight mb-1" title={listing.title}>{listing.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-1">{listing.propertyName}</p>
                <div className="mt-auto grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Rent</p>
                    <p className="font-semibold">${listing.rentAmount.toLocaleString()}/mo</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Available</p>
                    <p className="font-medium text-sm">
                      {listing.availableDate ? new Date(listing.availableDate).toLocaleDateString() : "Now"}
                    </p>
                  </div>
                </div>
                {listing.syndicatedTo && listing.syndicatedTo.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1">
                    {listing.syndicatedTo.map(platform => (
                      <Badge key={platform} variant="outline" className="text-[10px] px-1.5 py-0">{platform}</Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CreateListingDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
