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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Download, Filter, Plus, Search, BookOpen } from "lucide-react"

const mockFaculty = [
  { id: "FAC001", name: "Dr. Arvind Sharma", department: "Computer Science", courses: 3, batches: 4, status: "Active" },
  { id: "FAC002", name: "Prof. Neha Gupta", department: "Business Administration", courses: 2, batches: 2, status: "On Leave" },
  { id: "FAC003", name: "Mr. Rajat Verma", department: "Information Technology", courses: 4, batches: 5, status: "Active" },
  { id: "FAC004", name: "Dr. Ananya Singh", department: "Data Science", courses: 1, batches: 1, status: "Active" },
  { id: "FAC005", name: "Mr. Kunal Patel", department: "Mathematics", courses: 2, batches: 3, status: "Active" },
]

export default function FacultyPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Faculty Management</h2>
          <p className="text-muted-foreground">
            Manage teaching staff, their assignments, and schedules.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Faculty
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search faculty..."
            className="pl-8"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Faculty ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Courses Assigned</TableHead>
              <TableHead>Batches Assigned</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockFaculty.map((faculty) => (
              <TableRow key={faculty.id}>
                <TableCell className="font-medium text-muted-foreground">{faculty.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{faculty.name.split(' ').map(n => n[0]).join('').substring(0,2)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{faculty.name}</span>
                  </div>
                </TableCell>
                <TableCell>{faculty.department}</TableCell>
                <TableCell>
                   <div className="flex items-center gap-1">
                     <BookOpen className="h-3 w-3 text-muted-foreground" />
                     {faculty.courses}
                   </div>
                </TableCell>
                <TableCell>{faculty.batches}</TableCell>
                <TableCell>
                  <Badge variant={faculty.status === "Active" ? "default" : "secondary"}>
                    {faculty.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View Profile</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
