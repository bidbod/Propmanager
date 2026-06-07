import { useListMaintenanceRequests } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Wrench, Search, Plus, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Maintenance() {
  const { data: requests, isLoading } = useListMaintenanceRequests();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground">Manage and track repair requests across all properties.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Work Order
        </Button>
      </div>

      <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search issues, properties, or tenants..." className="pl-9" />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select defaultValue="open">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open & In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : requests?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Wrench className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No maintenance requests</h3>
          <p className="text-muted-foreground mb-6">All properties are currently well maintained.</p>
          <Button>Create Work Order</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {requests?.map(req => (
            <Card key={req.id} className="hover-elevate cursor-pointer border-l-4" style={{
              borderLeftColor: req.priority === 'emergency' ? 'var(--destructive)' : 
                               req.priority === 'high' ? 'orange' : 
                               req.priority === 'low' ? 'gray' : 'var(--primary)'
            }}>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant={
                    req.status === 'resolved' ? 'secondary' : 
                    req.status === 'in_progress' ? 'default' : 'outline'
                  } className="capitalize">
                    {req.status.replace('_', ' ')}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</span>
                </div>
                
                <h3 className="font-bold text-lg mb-1 truncate">{req.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[40px]">
                  {req.description}
                </p>
                
                <div className="pt-4 border-t text-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-muted-foreground">Property:</span>
                    <span className="font-medium truncate max-w-[150px]">{req.propertyName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Tenant:</span>
                    <span className="truncate max-w-[150px]">{req.tenantName}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}