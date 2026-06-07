import { useListLeases } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, PenTool } from "lucide-react";

export default function TenantDocuments() {
  const { data: leases, isLoading } = useListLeases();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
        <p className="text-muted-foreground">Access your lease agreement and other important files.</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Lease Agreements</h2>
        
        {isLoading ? (
          <Card><CardContent className="p-6"><div className="h-24 bg-muted animate-pulse rounded"></div></CardContent></Card>
        ) : leases?.length === 0 ? (
          <Card className="bg-muted/20 border-dashed">
            <CardContent className="p-10 text-center flex flex-col items-center">
              <FileText className="w-10 h-10 text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-medium mb-1">No lease documents</h3>
              <p className="text-muted-foreground text-sm">Your lease documents will appear here once finalized.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {leases?.map(lease => (
              <Card key={lease.id} className="hover-elevate">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{lease.propertyName}</h3>
                          <Badge variant={lease.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                            {lease.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>Lease Term: {new Date(lease.startDate).toLocaleDateString()} - {new Date(lease.endDate).toLocaleDateString()}</p>
                          <p>Rent Amount: ${lease.rentAmount.toLocaleString()}/month</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex w-full sm:w-auto gap-2 border-t sm:border-0 pt-4 sm:pt-0 mt-2 sm:mt-0">
                      {lease.status === 'draft' && !lease.signedByTenant ? (
                        <Button className="flex-1 sm:flex-none">
                          <PenTool className="w-4 h-4 mr-2" />
                          Sign Lease
                        </Button>
                      ) : (
                        <Button variant="outline" className="flex-1 sm:flex-none">
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}