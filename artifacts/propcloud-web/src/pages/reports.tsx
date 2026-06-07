import { useGetYearEndReport, useListProperties } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart as PieChartIcon, Download, FileSpreadsheet, BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

export default function Reports() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number>(currentYear);
  const [propertyId, setPropertyId] = useState<string>("all");
  
  const { data: properties } = useListProperties();
  
  const reportParams = { 
    year, 
    ...(propertyId !== "all" ? { propertyId: parseInt(propertyId) } : {}) 
  };
  
  const { data: report, isLoading } = useGetYearEndReport(reportParams, {
    query: {
      enabled: true,
      queryKey: ['year-end-report', year, propertyId]
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Financial reports and analytics.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV
          </Button>
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-muted-foreground shrink-0">Year:</span>
          <Select value={year.toString()} onValueChange={(v) => setYear(parseInt(v))}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {[currentYear, currentYear - 1, currentYear - 2].map(y => (
                <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-muted-foreground shrink-0">Property:</span>
          <Select value={propertyId} onValueChange={setPropertyId}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="All Properties" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Properties</SelectItem>
              {properties?.map(p => (
                <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : report ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Income</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-green-600">${report.totalIncome.toLocaleString()}</span>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-destructive">${report.totalExpenses.toLocaleString()}</span>
                  <TrendingDown className="w-5 h-5 text-destructive" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-primary">Net Operating Income</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-3xl font-bold text-primary">${report.netIncome.toLocaleString()}</span>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  Expenses by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                {report.expensesByCategory && report.expensesByCategory.length > 0 ? (
                  <div className="space-y-4">
                    {report.expensesByCategory.map(cat => (
                      <div key={cat.category}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize font-medium">{cat.category.replace('_', ' ')}</span>
                          <span className="font-semibold">${cat.total.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${Math.max(2, (cat.total / report.totalExpenses) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No expense data available for this period.</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Property Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground uppercase">
                      <tr>
                        <th className="px-4 py-3 font-medium rounded-tl-lg">Property</th>
                        <th className="px-4 py-3 font-medium text-right">Income</th>
                        <th className="px-4 py-3 font-medium text-right">Expense</th>
                        <th className="px-4 py-3 font-medium text-right rounded-tr-lg">Net</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {report.properties.map(p => {
                        const propName = properties?.find(pr => pr.id === p.propertyId)?.name || `Property #${p.propertyId}`;
                        return (
                          <tr key={p.propertyId}>
                            <td className="px-4 py-3 font-medium truncate max-w-[150px]">{propName}</td>
                            <td className="px-4 py-3 text-right text-green-600">${p.totalIncome.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right text-destructive">${p.totalExpenses.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right font-bold">${p.netIncome.toLocaleString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <div className="text-center py-24 bg-card border rounded-xl">
          <p className="text-muted-foreground">No data available for the selected parameters.</p>
        </div>
      )}
    </div>
  );
}