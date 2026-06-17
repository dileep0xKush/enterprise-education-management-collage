import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, IndianRupee, TrendingUp, AlertCircle, Plus } from "lucide-react"
import { RevenueChart } from "@/components/dashboard/revenue-chart"

export default function FinanceDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Finance & Fee Management</h2>
          <p className="text-muted-foreground">
            Manage fee collections, track outstanding dues, and monitor revenue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Record Payment
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue (YTD)</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹8.5 Cr</div>
            <p className="text-xs text-muted-foreground">+14% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Collected This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹42.5 L</div>
            <p className="text-xs text-muted-foreground">85% of monthly target</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Dues</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">₹1.2 Cr</div>
            <p className="text-xs text-muted-foreground">Across 450 students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overdue (Critical)</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹35 L</div>
            <p className="text-xs text-muted-foreground">Past 30 days due</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Collection Trend</CardTitle>
            <CardDescription>Monthly fee collections vs targets.</CardDescription>
          </CardHeader>
          <CardContent>
             <RevenueChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest fee payments received.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {[
                 { student: "Anjali M.", amount: "₹45,000", method: "UPI", status: "Success" },
                 { student: "Rohan K.", amount: "₹20,000", method: "Card", status: "Success" },
                 { student: "Priya S.", amount: "₹65,000", method: "Bank", status: "Pending" },
                 { student: "Amit T.", amount: "₹15,000", method: "Cash", status: "Success" },
                 { student: "Neha P.", amount: "₹45,000", method: "UPI", status: "Failed" },
               ].map((txn, i) => (
                 <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{txn.student}</p>
                      <p className="text-xs text-muted-foreground">{txn.method}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{txn.amount}</p>
                      <Badge variant={txn.status === 'Success' ? 'default' : txn.status === 'Pending' ? 'secondary' : 'destructive'} className="text-[10px]">
                        {txn.status}
                      </Badge>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
