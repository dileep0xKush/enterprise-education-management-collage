import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Download, FileSpreadsheet, CheckCircle2, XCircle } from "lucide-react"

const mockStudents = [
  { id: "STU001", name: "Ravi Kumar", rollNo: "CS-01", status: "Present" },
  { id: "STU002", name: "Priya Sharma", rollNo: "CS-02", status: "Absent" },
  { id: "STU003", name: "Amit Patel", rollNo: "CS-03", status: "Present" },
  { id: "STU004", name: "Neha Singh", rollNo: "CS-04", status: "Late" },
  { id: "STU005", name: "Arjun Reddy", rollNo: "CS-05", status: "Present" },
]

export default function AttendancePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Attendance Management</h2>
          <p className="text-muted-foreground">
            Mark daily attendance for students and track faculty presence.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <FileSpreadsheet className="mr-2 h-4 w-4" /> Import Biometrics
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Register
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Filter Criteria</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Select defaultValue="student">
              <SelectTrigger><SelectValue placeholder="User Type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student Attendance</SelectItem>
                <SelectItem value="faculty">Faculty Attendance</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="course">
              <SelectTrigger><SelectValue placeholder="Course/Department" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="course">B.Tech Computer Science</SelectItem>
                <SelectItem value="mba">MBA</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="batch">
              <SelectTrigger><SelectValue placeholder="Batch" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="batch">Sem 3 - Morning</SelectItem>
                <SelectItem value="b2">Sem 3 - Evening</SelectItem>
              </SelectContent>
            </Select>
            <Input type="date" defaultValue="2026-10-14" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3 mb-2">
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Strength</p>
            <p className="text-2xl font-bold">50</p>
          </div>
          <div className="h-10 w-10 bg-primary/10 flex items-center justify-center rounded-md text-primary font-bold">
            All
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Present Today</p>
            <p className="text-2xl font-bold">42</p>
          </div>
          <div className="h-10 w-10 bg-green-500/10 flex items-center justify-center rounded-md text-green-500">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Absent</p>
            <p className="text-2xl font-bold text-red-500">8</p>
          </div>
          <div className="h-10 w-10 bg-red-500/10 flex items-center justify-center rounded-md text-red-500">
            <XCircle className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or ID..."
            className="pl-8"
          />
        </div>
        <Button>Mark All Present</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Roll No</TableHead>
              <TableHead>Student ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Current Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium text-muted-foreground">{student.rollNo}</TableCell>
                <TableCell>{student.id}</TableCell>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>
                  <Badge variant={
                    student.status === "Present" ? "default" :
                    student.status === "Absent" ? "destructive" : "secondary"
                  }>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm" className="h-8 text-green-600 border-green-600 hover:bg-green-50">Present</Button>
                  <Button variant="outline" size="sm" className="h-8 text-red-600 border-red-600 hover:bg-red-50">Absent</Button>
                  <Button variant="outline" size="sm" className="h-8">Late</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex justify-end">
        <Button size="lg">Save Attendance Record</Button>
      </div>
    </div>
  )
}
