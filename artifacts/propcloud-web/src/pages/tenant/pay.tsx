import { useListPayments, useCreatePaymentCheckout } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, CheckCircle2, History } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function TenantPay() {
  const { data: payments, isLoading } = useListPayments();
  const checkoutMutation = useCreatePaymentCheckout();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const pendingPayments = payments?.filter(p => p.status === 'pending') || [];
  const completedPayments = payments?.filter(p => p.status === 'completed') || [];

  const handlePay = async (paymentId: number, amount: number) => {
    setIsProcessing(true);
    try {
      // Find property/tenant ID from the payment record
      const payment = payments?.find(p => p.id === paymentId);
      if (!payment) throw new Error("Payment not found");
      
      const result = await checkoutMutation.mutateAsync({
        data: {
          propertyId: payment.propertyId,
          tenantId: payment.tenantId,
          amount: amount,
          description: `${payment.type} Payment`
        }
      });
      
      if (result.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      toast({
        title: "Error starting checkout",
        description: "Please try again later.",
        variant: "destructive"
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
        <p className="text-muted-foreground">View your balance and payment history.</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Current Balance</h2>
        
        {isLoading ? (
          <Card><CardContent className="p-6"><div className="h-20 bg-muted animate-pulse rounded"></div></CardContent></Card>
        ) : pendingPayments.length > 0 ? (
          <div className="grid gap-4">
            {pendingPayments.map(payment => (
              <Card key={payment.id} className="border-primary/20 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold capitalize text-lg">{payment.type}</h3>
                        <Badge variant="outline" className="text-destructive border-destructive/30 bg-destructive/10">Due</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Due by {new Date(payment.paymentDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <span className="text-2xl font-bold">${payment.amount.toLocaleString()}</span>
                      <Button 
                        onClick={() => handlePay(payment.id, payment.amount)} 
                        disabled={isProcessing}
                        className="flex-1 sm:flex-none"
                      >
                        {isProcessing ? "Processing..." : "Pay Now"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-muted/20 border-dashed">
            <CardContent className="p-8 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-medium">No balance due</h3>
              <p className="text-muted-foreground">You're completely caught up on payments.</p>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <History className="w-5 h-5 text-muted-foreground" />
          Payment History
        </h2>
        
        <Card>
          {isLoading ? (
            <CardContent className="p-6"><div className="h-40 bg-muted animate-pulse rounded"></div></CardContent>
          ) : completedPayments.length > 0 ? (
            <div className="divide-y divide-border">
              {completedPayments.map(payment => (
                <div key={payment.id} className="p-4 flex justify-between items-center hover:bg-muted/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hidden sm:flex shrink-0">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium capitalize">{payment.type}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{new Date(payment.paymentDate).toLocaleDateString()}</span>
                        {payment.notes && (
                          <>
                            <span>&bull;</span>
                            <span className="truncate max-w-[150px] sm:max-w-xs">{payment.notes}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-semibold">${payment.amount.toLocaleString()}</p>
                    <Badge variant="secondary" className="text-[10px] mt-1 bg-green-100 text-green-700 hover:bg-green-100">Paid</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <CardContent className="p-8 text-center text-muted-foreground">
              No previous payments found.
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}