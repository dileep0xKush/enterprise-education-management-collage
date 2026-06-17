import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, Plus, Search, FileSignature } from "lucide-react"

const mockExams = [
  { id: "EXM-001", name: "Mid-Term Sem 3", course: "B.Tech CS", date: "2026-10-15", status: "Upcoming", registered: 110 },
  { id: "EXM-002", name: "Final Sem 1", course: "MBA", date: "2026-09-10", status: "Completed", registered: 58 },
  { id: "EXM-003", name: "Internal Assessment 1", course: "BCA", date: "2026-10-20", status: "Draft", registered: 0 },
  { id: "EXM-004", name: "Bootcamp Evaluation", course: "Data Science & AI", date: "2026-08-01", status: "Results Published", registered: 40 },
]

export default function ExamsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Examination Management</h2>
          <p className="text-muted-foreground">
            Create exams, manage registrations, and publish results.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Exam
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search exams..."
            className="pl-8"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exam ID</TableHead>
              <TableHead>Exam Name</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockExams.map((exam) => (
              <TableRow key={exam.id}>
                <TableCell className="font-medium text-muted-foreground">{exam.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 font-medium">
                    <FileSignature className="h-4 w-4 text-primary" />
                    {exam.name}
                  </div>
                </TableCell>
                <TableCell>{exam.course}</TableCell>
                <TableCell>{exam.date}</TableCell>
                <TableCell>{exam.registered}</TableCell>
                <TableCell>
                  <Badge variant={
                    exam.status === "Results Published" ? "default" : 
                    exam.status === "Upcoming" ? "secondary" : 
                    exam.status === "Completed" ? "outline" : "destructive"
                  }>
                    {exam.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Manage</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
