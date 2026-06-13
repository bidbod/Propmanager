import { useState } from "react";
import { useListApplications, useUpdateApplication, getListApplicationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Inbox, Search, FileText, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Applications() {
  const { data: applications, isLoading } = useListApplications();
  const updateApp = useUpdateApplication();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState<number | null>(null);

  const filtered = applications?.filter(a =>
    !search ||
    a.applicantName?.toLowerCase().includes(search.toLowerCase()) ||
    a.propertyName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatus = (id: number, name: string, status: "approved" | "rejected") => {
    setUpdating(id);
    updateApp.mutate({ id, data: { status } }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListApplicationsQueryKey() });
        toast({
          title: status === "approved" ? "Application approved" : "Application declined",
          description: `${name}'s application has been ${status}.`,
        });
      },
      onError: (err: any) => {
        toast({ title: "Error", description: err?.data?.error ?? "Failed to update application.", variant: "destructive" });
      },
      onSettled: () => setUpdating(null),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
          <p className="text-muted-foreground">Review and process rental applications.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search applications..." className="pl-9" value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-24 bg-card border rounded-xl shadow-sm">
          <Inbox className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No applications yet</h3>
          <p className="text-muted-foreground">When prospective tenants apply, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered?.map(app => (
            <Card key={app.id} className="hover-elevate">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-lg truncate">{app.applicantName}</h3>
                      <Badge variant={
                        app.status === "approved" ? "default" :
                        app.status === "rejected" ? "destructive" : "secondary"
                      } className="capitalize">
                        {app.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 truncate">
                      Applying for: <span className="font-medium text-foreground">{app.propertyName}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Income:</span>
                        <span className="font-medium">${app.monthlyIncome?.toLocaleString() || "N/A"}/mo</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Employer:</span>
                        <span className="font-medium truncate max-w-[150px]">{app.employer || "N/A"}</span>
                      </div>
                      {app.hasPets && (
                        <Badge variant="outline" className="text-xs">Has Pets</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0">
                    <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                      <FileText className="w-4 h-4 mr-2" />
                      View Full
                    </Button>
                    {app.status === "pending" && (
                      <>
                        <Button
                          variant="default" size="sm"
                          className="bg-green-600 hover:bg-green-700 flex-1 md:flex-none"
                          disabled={updating === app.id}
                          onClick={() => handleStatus(app.id, app.applicantName, "approved")}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          variant="destructive" size="sm"
                          className="flex-1 md:flex-none"
                          disabled={updating === app.id}
                          onClick={() => handleStatus(app.id, app.applicantName, "rejected")}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Decline
                        </Button>
                      </>
                    )}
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
