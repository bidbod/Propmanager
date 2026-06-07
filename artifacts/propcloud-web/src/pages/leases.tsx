import { useListLeases } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FileText, Search, Plus, Download, PenTool } from "lucide-react";
import { Link } from "wouter";

export default function Leases() {
  const { data: leases, isLoading } = useListLeases();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leases</h1>
          <p className="text-muted-foreground">Manage active leases and upcoming renewals.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Lease
        </Button>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search leases..." className="pl-9" />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 bg-muted rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : leases?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No leases found</h3>
          <p className="text-muted-foreground mb-6">Create a lease agreement to start managing tenancies.</p>
          <Button>Create Lease</Button>
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground uppercase">
                <tr>
                  <th className="px-6 py-4 font-medium">Property & Tenant</th>
                  <th className="px-6 py-4 font-medium">Duration</th>
                  <th className="px-6 py-4 font-medium">Rent</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leases?.map(lease => (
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
                        lease.status === 'active' ? 'default' : 
                        lease.status === 'draft' ? 'secondary' : 'outline'
                      } className="capitalize">
                        {lease.status}
                      </Badge>
                      {lease.status === 'draft' && (
                        <div className="flex gap-1 mt-2 text-xs">
                          <span className={lease.signedByManager ? "text-primary" : "text-muted-foreground"}>Mgr</span>
                          <span>&bull;</span>
                          <span className={lease.signedByTenant ? "text-primary" : "text-muted-foreground"}>Tnt</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {lease.status === 'draft' ? (
                          <Button variant="outline" size="sm" className="h-8">
                            <PenTool className="w-3.5 h-3.5 mr-2" />
                            Sign
                          </Button>
                        ) : (
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-8">
                          View
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}