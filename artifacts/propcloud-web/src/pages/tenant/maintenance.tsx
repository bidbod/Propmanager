import { useListMaintenanceRequests, useCreateMaintenanceRequest, getListMaintenanceRequestsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Wrench, Plus, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useUser } from "@clerk/react";

const reqSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Please provide more details"),
  priority: z.string().min(1, "Priority is required"),
});

export default function TenantMaintenance() {
  const { data: requests, isLoading } = useListMaintenanceRequests();
  const createMutation = useCreateMaintenanceRequest();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useUser();

  const form = useForm<z.infer<typeof reqSchema>>({
    resolver: zodResolver(reqSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "normal",
    },
  });

  const onSubmit = (values: z.infer<typeof reqSchema>) => {
    // Note: in a real app we'd get the actual propertyId from the user's tenant record
    // For demo purposes, hardcoding 1 if available
    createMutation.mutate(
      { data: { propertyId: 1, ...values } },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getListMaintenanceRequestsQueryKey() });
          toast({ title: "Request submitted successfully" });
          setIsOpen(false);
          form.reset();
        },
        onError: () => {
          toast({ title: "Failed to submit request", variant: "destructive" });
        }
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground">Request repairs and track progress.</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit Maintenance Request</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issue Summary</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Leaking kitchen sink" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low (Cosmetic/Minor)</SelectItem>
                          <SelectItem value="normal">Normal (Functional but not urgent)</SelectItem>
                          <SelectItem value="high">High (Urgent repair needed)</SelectItem>
                          <SelectItem value="emergency">Emergency (Safety/Property damage risk)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Detailed Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Please describe the issue, location, and any relevant details..." 
                          className="min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="pt-2">
                  <Label className="mb-2 block">Photos (Optional)</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer">
                    <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-sm font-medium">Click to upload photos</span>
                  </div>
                </div>
                
                <Button type="submit" className="w-full" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <Card key={i}><CardContent className="p-6"><div className="h-20 bg-muted animate-pulse rounded"></div></CardContent></Card>
          ))
        ) : requests?.length === 0 ? (
          <Card className="bg-muted/20 border-dashed">
            <CardContent className="p-12 text-center flex flex-col items-center">
              <Wrench className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-medium mb-1">No maintenance requests</h3>
              <p className="text-muted-foreground">You haven't submitted any repair requests yet.</p>
            </CardContent>
          </Card>
        ) : (
          requests?.map(req => (
            <Card key={req.id} className="hover-elevate">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row p-5 gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{req.title}</h3>
                      <Badge variant={
                        req.status === 'resolved' ? 'secondary' : 
                        req.status === 'in_progress' ? 'default' : 'outline'
                      } className="capitalize">
                        {req.status.replace('_', ' ')}
                      </Badge>
                      {req.priority === 'emergency' && <Badge variant="destructive">Emergency</Badge>}
                      {req.priority === 'high' && <Badge className="bg-orange-500 hover:bg-orange-600">High</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{req.description}</p>
                    <div className="text-xs text-muted-foreground">
                      Submitted on {new Date(req.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}