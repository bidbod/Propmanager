import { useState } from "react";
import { useListProperties, useCreateProperty, getListPropertiesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Search, Plus, MapPin } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

function AddPropertyDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const queryClient = useQueryClient();
  const createProperty = useCreateProperty();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "", address: "", city: "", state: "", zip: "",
    type: "single_family", status: "vacant",
    bedrooms: "", bathrooms: "", squareFeet: "", rentAmount: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProperty.mutate({
      data: {
        name: form.name,
        address: form.address,
        city: form.city,
        state: form.state,
        zip: form.zip,
        type: form.type,
        bedrooms: form.bedrooms ? parseInt(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? parseFloat(form.bathrooms) : undefined,
        squareFeet: form.squareFeet ? parseInt(form.squareFeet) : undefined,
        rentAmount: form.rentAmount ? parseFloat(form.rentAmount) : undefined,
      },
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPropertiesQueryKey() });
        toast({ title: "Property added", description: `${form.name} has been added to your portfolio.` });
        onOpenChange(false);
        setForm({ name: "", address: "", city: "", state: "", zip: "", type: "single_family", status: "vacant", bedrooms: "", bathrooms: "", squareFeet: "", rentAmount: "" });
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to add property.", variant: "destructive" });
      },
    });
  };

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Property</DialogTitle>
        </DialogHeader>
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
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={createProperty.isPending || !form.name || !form.address || !form.city || !form.state || !form.zip}>
              {createProperty.isPending ? "Adding..." : "Add Property"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Properties() {
  const { data: properties, isLoading } = useListProperties();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = properties?.filter(p =>
    !search || p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.city?.toLowerCase().includes(search.toLowerCase()) ||
    p.address?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">Manage your rental properties and units.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Property
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search properties..."
            className="pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-48 bg-muted animate-pulse"></div>
              <CardContent className="p-4 space-y-3">
                <div className="h-5 bg-muted rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">{search ? "No matching properties" : "No properties yet"}</h3>
          <p className="text-muted-foreground mb-6">
            {search ? "Try a different search term." : "Add your first property to start managing it."}
          </p>
          {!search && <Button onClick={() => setDialogOpen(true)}>Add Property</Button>}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered?.map(property => (
            <Link key={property.id} href={`/properties/${property.id}`}>
              <Card className="overflow-hidden hover:border-primary/50 transition-colors cursor-pointer h-full flex flex-col">
                {property.imageUrl ? (
                  <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: `url(${property.imageUrl})` }} />
                ) : (
                  <div className="h-48 w-full bg-muted flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-muted-foreground/30" />
                  </div>
                )}
                <CardContent className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg leading-tight line-clamp-1" title={property.name}>{property.name}</h3>
                    <Badge variant={property.status === "occupied" ? "default" : "secondary"} className="capitalize shrink-0">
                      {property.status}
                    </Badge>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin className="w-3 h-3 mr-1 shrink-0" />
                    <span className="truncate">{property.address}, {property.city}</span>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-4 border-t pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Rent</p>
                      <p className="font-semibold">{property.rentAmount ? `$${Number(property.rentAmount).toLocaleString()}` : "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Type</p>
                      <p className="font-medium capitalize">{property.type?.replace("_", " ")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <AddPropertyDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
