import { useState } from "react";
import { useListListings, useCreateListing, useDeleteListing, useSyndicateListing, useListProperties } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Search, Plus, ExternalLink, MoreVertical } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Listings() {
  const { data: listings, isLoading } = useListListings();
  const { data: properties } = useListProperties();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Listings</h1>
          <p className="text-muted-foreground">Manage and syndicate your property listings.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Listing
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search listings..." className="pl-9" />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-40 bg-muted animate-pulse"></div>
              <CardContent className="p-4 space-y-3">
                <div className="h-5 bg-muted rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : listings?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No active listings</h3>
          <p className="text-muted-foreground mb-6">Create a listing to start marketing your properties.</p>
          <Button>Create Listing</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings?.map(listing => (
            <Card key={listing.id} className="overflow-hidden flex flex-col h-full hover-elevate">
              {listing.imageUrls && listing.imageUrls.length > 0 ? (
                <div className="h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${listing.imageUrls[0]})` }} />
              ) : (
                <div className="h-40 w-full bg-muted flex items-center justify-center">
                  <Megaphone className="w-10 h-10 text-muted-foreground/30" />
                </div>
              )}
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={listing.status === 'active' ? 'default' : 'secondary'} className="capitalize">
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
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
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
                      {listing.availableDate ? new Date(listing.availableDate).toLocaleDateString() : 'Now'}
                    </p>
                  </div>
                </div>
                
                {listing.syndicatedTo && listing.syndicatedTo.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1">
                    {listing.syndicatedTo.map(platform => (
                      <Badge key={platform} variant="outline" className="text-[10px] px-1.5 py-0">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}