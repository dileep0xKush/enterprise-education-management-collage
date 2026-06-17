"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Download,
  IndianRupee,
  TrendingUp,
  AlertCircle,
  Plus,
  Loader2,
  Trash,
  X,
  CreditCard,
  Building,
  DollarSign,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RevenueChart } from "@/components/dashboard/revenue-chart"

// Validation schema for recording a transaction
const paymentSchema = z.object({
  student: z.string().min(3, { message: "Student name must be at least 3 characters." }),
  amount: z.string().refine((val) => {
    const num = Number(val.replace(/[^0-9]/g, ""));
    return !isNaN(num) && num > 0;
  }, { message: "Amount must be a positive number." }),
  method: z.string().min(1, { message: "Please select payment method." }),
  status: z.string().min(1, { message: "Please select status." }),
})

const initialTransactions = [
  { student: "Anjali Mehta", amount: 45000, method: "UPI", status: "Success", date: "2026-10-14" },
  { student: "Rohan Kumar", amount: 20000, method: "Card", status: "Success", date: "2026-10-14" },
  { student: "Priya Sharma", amount: 65000, method: "Bank", status: "Pending", date: "2026-10-13" },
  { student: "Amit Trivedi", amount: 15000, method: "Cash", status: "Success", date: "2026-10-12" },
  { student: "Neha Patel", amount: 45000, method: "UPI", status: "Failed", date: "2026-10-11" },
]

type TransactionType = typeof initialTransactions[0];

export default function FinanceDashboard() {
  const [transactions, setTransactions] = React.useState<TransactionType[]>(initialTransactions)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  // Filtered transactions
  const filteredTransactions = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return transactions.filter(
      (t) =>
        t.student.toLowerCase().includes(query) ||
        t.method.toLowerCase().includes(query)
    )
  }, [transactions, searchQuery])

  // Aggregate stats
  const stats = React.useMemo(() => {
    const totalYTD = 85000000 + transactions.reduce((acc, t) => (t.status === "Success" ? acc + t.amount : acc), 0)
    const totalMonth = 4250000 + transactions.reduce((acc, t) => (t.status === "Success" ? acc + t.amount : acc), 0)
    return {
      ytd: totalYTD.toLocaleString("en-IN"),
      month: totalMonth.toLocaleString("en-IN"),
    }
  }, [transactions])

  // Submit callback
  function onSubmit(values: z.infer<typeof paymentSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const numAmount = Number(values.amount.replace(/[^0-9]/g, ""))
      const newTxn: TransactionType = {
        student: values.student,
        amount: numAmount,
        method: values.method,
        status: values.status,
        date: new Date().toISOString().split("T")[0],
      }

      setTransactions([newTxn, ...transactions])
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        student: "",
        amount: "",
        method: "UPI",
        status: "Success",
      })
      toast.success("Payment recorded successfully!")
    }, 1000)
  }

  // Remove transaction
  const deleteTransaction = (index: number) => {
    setTransactions((prev) => prev.filter((_, i) => i !== index))
    toast.success("Transaction entry removed.")
  }

  const form = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      student: "",
      amount: "",
      method: "UPI",
      status: "Success",
    },
  })

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Finance & Fee Management</h2>
          <p className="text-muted-foreground">
            Manage fee collections, track outstanding dues, and monitor institution revenue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>

          {/* Record Payment Dialog */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Record Payment
              </Button>
            } />
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>Record Student Payment</DialogTitle>
                <DialogDescription>
                  Manually register a transaction in the financial ledger.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <FormField
                    control={form.control}
                    name="student"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Anjali Mehta" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Amount (INR)</FormLabel>
                          <FormControl>
                            <Input placeholder="45000" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="method"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Method</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select method" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="UPI">UPI (GooglePay/PhonePe)</SelectItem>
                              <SelectItem value="Card">Debit/Credit Card</SelectItem>
                              <SelectItem value="Bank">Direct Bank Transfer</SelectItem>
                              <SelectItem value="Cash">Cash Submission</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Transaction Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Success">Success</SelectItem>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Failed">Failed</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter className="pt-4">
                    <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                      {isSubmitting && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Register Transaction
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Total Revenue (YTD)
            </CardTitle>
            <IndianRupee className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.ytd}</div>
            <p className="text-xs text-muted-foreground">+14% from last academic session</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Collected This Month
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.month}</div>
            <p className="text-xs text-muted-foreground">85% of monthly billing target</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Outstanding Dues
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">₹1.2 Cr</div>
            <p className="text-xs text-muted-foreground">Across 450 student cohorts</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Overdue (Critical)
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-600">₹35 L</div>
            <p className="text-xs text-muted-foreground">Overdue beyond 30 days limit</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Trends & Recent Transactions Split */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Trend Chart */}
        <Card className="lg:col-span-2 shadow-xs border bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Collection Trend</CardTitle>
            <CardDescription className="text-xs">Monthly fee collections vs targets.</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <RevenueChart />
          </CardContent>
        </Card>

        {/* Transactions ledger list */}
        <Card className="shadow-xs border bg-card">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-lg font-bold">Recent Transactions Ledger</CardTitle>
            <CardDescription className="text-xs">Real-time status updates</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {/* Search filter */}
            <div className="p-3 border-b">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search ledger..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 text-xs h-8"
                />
              </div>
            </div>

            <div className="divide-y max-h-96 overflow-y-auto">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((txn, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 hover:bg-muted/40 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-foreground">{txn.student}</p>
                      <span className="text-[10px] text-muted-foreground block">
                        {txn.method} • {txn.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right space-y-0.5">
                        <p className="text-xs font-extrabold text-foreground">
                          ₹{txn.amount.toLocaleString("en-IN")}
                        </p>
                        <Badge
                          variant={
                            txn.status === "Success"
                              ? "default"
                              : txn.status === "Pending"
                              ? "secondary"
                              : "destructive"
                          }
                          className="text-[9px] px-1.5 py-0"
                        >
                          {txn.status}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground hover:text-rose-500"
                        onClick={() => deleteTransaction(idx)}
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-xs text-muted-foreground">
                  No matching transaction entries.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
