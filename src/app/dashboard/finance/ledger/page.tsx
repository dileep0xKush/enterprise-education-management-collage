import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Download, Search, FileText, ArrowUpRight, ArrowDownLeft } from "lucide-react"

const mockLedger = [
  { date: "2026-08-01", desc: "1st Semester Fee (Tuition)", type: "Debit", amount: 65000, balance: -65000 },
  { date: "2026-08-05", desc: "Payment Received (UPI)", type: "Credit", amount: 65000, balance: 0 },
  { date: "2026-09-01", desc: "Hostel Fee (Q1)", type: "Debit", amount: 25000, balance: -25000 },
  { date: "2026-09-10", desc: "Payment Received (Bank)", type: "Credit", amount: 15000, balance: -10000 },
  { date: "2026-10-01", desc: "Library Fine", type: "Debit", amount: 500, balance: -10500 },
]

export default function StudentLedgerPage() {
  return (
    <div className="flex flex-col gap-6">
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
          <Button>Record Payment</Button>
        </div>
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              RA
            </div>
            <div>
              <h3 className="text-lg font-bold">Rahul Agarwal</h3>
              <p className="text-sm text-muted-foreground">ID: STU-2026-104 • B.Tech Computer Science</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div>
               <p className="text-xs text-muted-foreground">Total Fees (Yr)</p>
               <p className="font-bold">₹1,50,000</p>
            </div>
            <div>
               <p className="text-xs text-muted-foreground">Total Paid</p>
               <p className="font-bold text-green-600">₹80,000</p>
            </div>
            <div className="bg-red-500/10 p-2 rounded border border-red-500/20">
               <p className="text-xs text-red-600 font-medium">Current Balance Due</p>
               <p className="text-xl font-bold text-red-600">₹10,500</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            className="pl-8"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>All financial activity for this account.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount (₹)</TableHead>
                <TableHead className="text-right">Running Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLedger.map((txn, i) => (
                <TableRow key={i}>
                  <TableCell className="text-muted-foreground">{txn.date}</TableCell>
                  <TableCell className="font-medium">{txn.desc}</TableCell>
                  <TableCell>
                    {txn.type === "Credit" ? (
                      <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">
                        <ArrowDownLeft className="mr-1 h-3 w-3" /> Credit (Payment)
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-red-600 border-red-600 bg-red-50">
                        <ArrowUpRight className="mr-1 h-3 w-3" /> Debit (Charge)
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {txn.type === "Credit" ? "+" : "-"}{txn.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className={`text-right font-bold ${txn.balance < 0 ? 'text-red-600' : ''}`}>
                    {txn.balance.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
