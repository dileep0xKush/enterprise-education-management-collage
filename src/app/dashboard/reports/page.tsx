import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart, PieChart, LineChart, FileText, Download, Users, Banknote, CalendarCheck } from "lucide-react"

const reports = [
  {
    category: "Academic & Students",
    items: [
      { title: "Student Attendance Report", icon: CalendarCheck, desc: "Daily, weekly, and monthly attendance analytics across all batches." },
      { title: "Admission Conversion", icon: Users, desc: "Lead to admission ratio and demographic data of enrolled students." },
      { title: "Examination Results", icon: FileText, desc: "Pass/fail ratios, top performers, and detailed batch-wise mark sheets." },
    ]
  },
  {
    category: "Finance & Accounting",
    items: [
      { title: "Fee Collection Report", icon: Banknote, desc: "Detailed breakdown of collected vs pending fees by branch and course." },
      { title: "Revenue Analytics", icon: BarChart, desc: "Month-over-month revenue growth, segmented by fee types." },
      { title: "Expense Ledger", icon: LineChart, desc: "Detailed expense tracking including salaries, rent, and operational costs." },
    ]
  },
  {
    category: "Operations & HR",
    items: [
      { title: "Faculty Workload", icon: PieChart, desc: "Hours logged, classes taken, and efficiency metrics for teaching staff." },
      { title: "Branch Performance", icon: BarChart, desc: "Comparative analysis of admissions and revenue across all institute branches." },
    ]
  }
]

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Reports Center</h2>
          <p className="text-muted-foreground">
            Generate, view, and export comprehensive institutional reports.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" /> Custom Report Builder
          </Button>
        </div>
      </div>

      <div className="grid gap-8">
        {reports.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">{section.category}</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.items.map((report, i) => (
                <Card key={i} className="hover:border-primary/50 transition-colors group cursor-pointer">
                  <CardHeader className="pb-3 flex flex-row items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md text-primary mt-1">
                      <report.icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base group-hover:text-primary transition-colors">{report.title}</CardTitle>
                      <CardDescription className="text-xs line-clamp-2 leading-relaxed">
                        {report.desc}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" size="sm" className="w-full text-xs h-8">
                      <Download className="mr-2 h-3 w-3" /> Generate PDF / Excel
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
