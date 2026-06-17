"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Download,
  Search,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Loader2,
  Trash,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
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

const ledgerSchema = z.object({
  desc: z.string().min(4, { message: "Description must be at least 4 characters." }),
  type: z.string().min(1, { message: "Please select credit or debit." }),
  amount: z.string().refine((val) => {
    const num = Number(val.replace(/[^0-9]/g, ""));
    return !isNaN(num) && num > 0;
  }, { message: "Amount must be a positive number." }),
  date: z.string().min(1, { message: "Please select date." }),
})

const initialLedger = [
  { date: "2026-08-01", desc: "1st Semester Fee (Tuition)", type: "Debit", amount: 65000 },
  { date: "2026-08-05", desc: "Payment Received (UPI)", type: "Credit", amount: 65000 },
  { date: "2026-09-01", desc: "Hostel Fee (Q1)", type: "Debit", amount: 25000 },
  { date: "2026-09-10", desc: "Payment Received (Bank)", type: "Credit", amount: 15000 },
  { date: "2026-10-01", desc: "Library Fine", type: "Debit", amount: 500 },
]

type LedgerItem = typeof initialLedger[0];

export default function StudentLedgerPage() {
  const [ledgerItems, setLedgerItems] = React.useState<LedgerItem[]>(initialLedger)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  // Calculate Running Balances and stats
  const calculatedLedger = React.useMemo(() => {
    let balance = 0
    const items = [...ledgerItems].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    
    const formatted = items.map((item) => {
      if (item.type === "Debit") {
        balance -= item.amount
      } else {
        balance += item.amount
      }
      return {
        ...item,
        balance,
      }
    })

    // Sort descending for display
    return formatted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [ledgerItems])

  // Filtered ledger list
  const filteredLedger = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return calculatedLedger.filter(
      (item) =>
        item.desc.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
    )
  }, [calculatedLedger, searchQuery])

  // Stats summaries
  const stats = React.useMemo(() => {
    const totalDebit = ledgerItems.reduce((acc, item) => (item.type === "Debit" ? acc + item.amount : acc), 0)
    const totalCredit = ledgerItems.reduce((acc, item) => (item.type === "Credit" ? acc + item.amount : acc), 0)
    const balanceDue = totalDebit - totalCredit
    return {
      totalDebit,
      totalCredit,
      balanceDue,
    }
  }, [ledgerItems])

  const form = useForm<z.infer<typeof ledgerSchema>>({
    resolver: zodResolver(ledgerSchema),
    defaultValues: {
      desc: "",
      type: "Credit",
      amount: "",
      date: "2026-10-15",
    },
  })

  // Submit handler
  function onSubmit(values: z.infer<typeof ledgerSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const numAmount = Number(values.amount.replace(/[^0-9]/g, ""))
      const newItem: LedgerItem = {
        date: values.date,
        desc: values.desc,
        type: values.type,
        amount: numAmount,
      }

      setLedgerItems([...ledgerItems, newItem])
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        desc: "",
        type: "Credit",
        amount: "",
        date: "2026-10-15",
      })
      toast.success("Ledger entry posted successfully!")
    }, 1000)
  }

  // Remove ledger entry
  const deleteEntry = (date: string, desc: string, amount: number) => {
    setLedgerItems((prev) => prev.filter((item) => !(item.date === date && item.desc === desc && item.amount === amount)))
    toast.success("Entry removed from ledger.")
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Student Finance Ledger</h2>
          <p className="text-muted-foreground">
            View detailed financial history, debits, and credits for individual students.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export PDF
          </Button>

          {/* Record Payment Dialog */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Record Entry
              </Button>
            } />
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>Post Ledger Entry</DialogTitle>
                <DialogDescription>
                  Record a debit (charge) or credit (payment) to this student account.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <FormField
                    control={form.control}
                    name="desc"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Transaction Description</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 2nd Semester Tuition Fee" disabled={isSubmitting} {...field} />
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
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Transaction Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Credit">Credit (Payment)</SelectItem>
                              <SelectItem value="Debit">Debit (Charge)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Transaction Date</FormLabel>
                        <FormControl>
                          <Input type="date" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter className="pt-4">
                    <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                      {isSubmitting && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Post Entry
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Account Info Header Panel */}
      <Card className="bg-muted/30 border shadow-xs">
        <CardContent className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full border bg-primary/5 flex items-center justify-center text-primary font-bold text-base">
              RA
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Rahul Agarwal</h3>
              <p className="text-xs text-muted-foreground">ID: STU-2026-104 • B.Tech Computer Science</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Total Debited Charges</p>
              <p className="font-bold text-foreground">₹{stats.totalDebit.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Total Credits Paid</p>
              <p className="font-bold text-emerald-600">₹{stats.totalCredit.toLocaleString("en-IN")}</p>
            </div>
            <div className="bg-rose-500/10 dark:bg-rose-950/20 p-2.5 rounded-lg border border-rose-200 dark:border-rose-950/40">
              <p className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold uppercase tracking-wider">Current Balance Due</p>
              <p className="text-xl font-black text-rose-600 dark:text-rose-400">₹{stats.balanceDue.toLocaleString("en-IN")}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ledger Table controls */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search ledger by description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 text-xs"
          />
        </div>
      </div>

      {/* Ledger Entries Table */}
      <Card className="shadow-xs border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Transaction History Ledger</CardTitle>
          <CardDescription className="text-xs">All active billing activities, tuition charges, and payments.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount (₹)</TableHead>
                <TableHead className="text-right">Running Balance (₹)</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLedger.length > 0 ? (
                filteredLedger.map((txn, idx) => (
                  <TableRow key={idx} className="hover:bg-muted/40 transition-colors">
                    <TableCell className="text-muted-foreground text-xs">{txn.date}</TableCell>
                    <TableCell className="font-semibold text-xs">{txn.desc}</TableCell>
                    <TableCell>
                      {txn.type === "Credit" ? (
                        <Badge variant="outline" className="text-emerald-600 border-emerald-500/35 bg-emerald-50 dark:bg-emerald-950/20 text-[10px] px-1.5 py-0">
                          <ArrowDownLeft className="mr-1 h-3 w-3 shrink-0" /> Credit (Payment)
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-rose-600 border-rose-500/35 bg-rose-50 dark:bg-rose-950/20 text-[10px] px-1.5 py-0">
                          <ArrowUpRight className="mr-1 h-3 w-3 shrink-0" /> Debit (Charge)
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-bold text-xs text-foreground">
                      {txn.type === "Credit" ? "+" : "-"}{txn.amount.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className={`text-right font-extrabold text-xs ${txn.balance < 0 ? "text-rose-600" : "text-emerald-600"}`}>
                      {txn.balance.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground hover:text-rose-500"
                        onClick={() => deleteEntry(txn.date, txn.desc, txn.amount)}
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24 text-muted-foreground text-xs">
                    No transactions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
