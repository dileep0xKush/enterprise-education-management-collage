"use client"

import * as React from "react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  UserCheck,
} from "lucide-react"

const initialStudents = [
  { id: "STU001", name: "Ravi Kumar", rollNo: "CS-01", status: "Present" },
  { id: "STU002", name: "Priya Sharma", rollNo: "CS-02", status: "Absent" },
  { id: "STU003", name: "Amit Patel", rollNo: "CS-03", status: "Present" },
  { id: "STU004", name: "Neha Singh", rollNo: "CS-04", status: "Late" },
  { id: "STU005", name: "Arjun Reddy", rollNo: "CS-05", status: "Present" },
]

const initialFaculty = [
  { id: "FAC001", name: "Dr. Arvind Sharma", rollNo: "CS Dept", status: "Present" },
  { id: "FAC002", name: "Prof. Neha Gupta", rollNo: "Business Dept", status: "Present" },
  { id: "FAC003", name: "Mr. Rajat Verma", rollNo: "IT Dept", status: "Absent" },
  { id: "FAC004", name: "Dr. Ananya Singh", rollNo: "DS Dept", status: "Present" },
]

export default function AttendancePage() {
  const [userType, setUserType] = React.useState("student")
  const [studentList, setStudentList] = React.useState(initialStudents)
  const [facultyList, setFacultyList] = React.useState(initialFaculty)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCourse, setSelectedCourse] = React.useState("course")
  const [selectedBatch, setSelectedBatch] = React.useState("batch")
  const [attendanceDate, setAttendanceDate] = React.useState("2026-10-14")
  const [isSaving, setIsSaving] = React.useState(false)

  // Get active roster
  const activeList = React.useMemo(() => {
    return userType === "student" ? studentList : facultyList
  }, [userType, studentList, facultyList])

  // Filter roster by search query
  const filteredList = React.useMemo(() => {
    const q = searchQuery.toLowerCase()
    return activeList.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    )
  }, [activeList, searchQuery])

  // Statistics
  const stats = React.useMemo(() => {
    const total = activeList.length
    const present = activeList.filter((item) => item.status === "Present").length
    const absent = activeList.filter((item) => item.status === "Absent").length
    const late = activeList.filter((item) => item.status === "Late").length
    return { total, present, absent, late }
  }, [activeList])

  // Update single student/faculty status
  const updateStatus = (id: string, status: string) => {
    if (userType === "student") {
      setStudentList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      )
    } else {
      setFacultyList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      )
    }
  }

  // Mark all present
  const markAllPresent = () => {
    if (userType === "student") {
      setStudentList((prev) => prev.map((item) => ({ ...item, status: "Present" })))
    } else {
      setFacultyList((prev) => prev.map((item) => ({ ...item, status: "Present" })))
    }
    toast.success(`All ${userType}s marked as Present.`)
  }

  // Save register simulation
  const saveRegister = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast.success("Attendance register saved and locked successfully!")
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Attendance Management</h2>
          <p className="text-muted-foreground">
            Mark daily attendance registers for students or faculty and import biometric sheets.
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

      {/* Roster Filters */}
      <Card className="shadow-xs border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Filter Roster Criteria
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Select onValueChange={(val) => setUserType(val || "student")} defaultValue={userType}>
              <SelectTrigger className="text-xs">
                <SelectValue placeholder="User Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student Attendance</SelectItem>
                <SelectItem value="faculty">Faculty Attendance</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(val) => setSelectedCourse(val || "course")} defaultValue={selectedCourse}>
              <SelectTrigger className="text-xs">
                <SelectValue placeholder="Course/Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="course">B.Tech Computer Science</SelectItem>
                <SelectItem value="mba">MBA</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(val) => setSelectedBatch(val || "batch")} defaultValue={selectedBatch}>
              <SelectTrigger className="text-xs">
                <SelectValue placeholder="Batch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="batch">Sem 3 - Morning</SelectItem>
                <SelectItem value="b2">Sem 3 - Evening</SelectItem>
              </SelectContent>
            </Select>

            <Input
              type="date"
              className="text-xs h-[36px]"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Aggregate Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="p-4 bg-muted/30 rounded-lg border border-sky-100 dark:border-sky-950/20 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Strength</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="h-10 w-10 bg-primary/10 flex items-center justify-center rounded-md text-primary font-bold">
            {stats.total}
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border border-sky-100 dark:border-sky-950/20 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Present Today</p>
            <p className="text-2xl font-bold text-emerald-600">{stats.present}</p>
          </div>
          <div className="h-10 w-10 bg-emerald-500/10 flex items-center justify-center rounded-md text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border border-sky-100 dark:border-sky-950/20 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Absent Today</p>
            <p className="text-2xl font-bold text-rose-500">{stats.absent}</p>
          </div>
          <div className="h-10 w-10 bg-rose-500/10 flex items-center justify-center rounded-md text-rose-500">
            <XCircle className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Register List Search and Mark All Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={`Search ${userType} by name or ID...`}
            className="pl-8 text-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="text-xs" onClick={markAllPresent}>
          <UserCheck className="mr-1.5 h-4 w-4 text-emerald-600" /> Mark All Present
        </Button>
      </div>

      {/* Roster Table */}
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{userType === "student" ? "Roll No" : "Department"}</TableHead>
              <TableHead>{userType === "student" ? "Student ID" : "Faculty ID"}</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Current Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredList.length > 0 ? (
              filteredList.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-muted-foreground">{item.rollNo}</TableCell>
                  <TableCell>{item.id}</TableCell>
                  <TableCell className="font-semibold">{item.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "Present"
                          ? "default"
                          : item.status === "Absent"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-1.5">
                    <Button
                      variant={item.status === "Present" ? "default" : "outline"}
                      size="xs"
                      className="text-xs h-7 px-2.5"
                      onClick={() => updateStatus(item.id, "Present")}
                    >
                      Present
                    </Button>
                    <Button
                      variant={item.status === "Absent" ? "destructive" : "outline"}
                      size="xs"
                      className="text-xs h-7 px-2.5"
                      onClick={() => updateStatus(item.id, "Absent")}
                    >
                      Absent
                    </Button>
                    {userType === "student" && (
                      <Button
                        variant={item.status === "Late" ? "secondary" : "outline"}
                        size="xs"
                        className="text-xs h-7 px-2.5"
                        onClick={() => updateStatus(item.id, "Late")}
                      >
                        Late
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                  No matches found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <Button size="lg" disabled={isSaving} onClick={saveRegister}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Locking Register...
            </>
          ) : (
            "Save Attendance Register"
          )}
        </Button>
      </div>
    </div>
  )
}
