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
import { Download, Filter, Plus, Search, BookOpen, Clock, Users } from "lucide-react"

const mockCourses = [
  { id: "C001", name: "B.Tech Computer Science", duration: "4 Years", fees: "₹4,00,000", capacity: 120, enrolled: 115, status: "Active" },
  { id: "C002", name: "Master of Business Administration (MBA)", duration: "2 Years", fees: "₹6,00,000", capacity: 60, enrolled: 58, status: "Active" },
  { id: "C003", name: "Bachelor of Computer Applications (BCA)", duration: "3 Years", fees: "₹2,50,000", capacity: 100, enrolled: 95, status: "Active" },
  { id: "C004", name: "Data Science & AI Certification", duration: "6 Months", fees: "₹45,000", capacity: 40, enrolled: 40, status: "Waitlisted" },
  { id: "C005", name: "Full Stack Web Development", duration: "6 Months", fees: "₹35,000", capacity: 50, enrolled: 12, status: "Draft" },
]

export default function CoursesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Course Management</h2>
          <p className="text-muted-foreground">
            Create and manage academic programs, certifications, and their curriculums.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Course
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-2">
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center gap-4">
          <div className="h-10 w-10 bg-primary/10 flex items-center justify-center rounded-md text-primary">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Courses</p>
            <p className="text-2xl font-bold">24</p>
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center gap-4">
          <div className="h-10 w-10 bg-blue-500/10 flex items-center justify-center rounded-md text-blue-500">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Enrollments</p>
            <p className="text-2xl font-bold">1,840</p>
          </div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg border flex items-center gap-4">
          <div className="h-10 w-10 bg-green-500/10 flex items-center justify-center rounded-md text-green-500">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Upcoming Batches</p>
            <p className="text-2xl font-bold">12</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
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
              <TableHead>Course Code</TableHead>
              <TableHead>Course Name</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Fees</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCourses.map((course) => (
              <TableRow key={course.id}>
                <TableCell className="font-medium text-muted-foreground">{course.id}</TableCell>
                <TableCell className="font-medium">{course.name}</TableCell>
                <TableCell>{course.duration}</TableCell>
                <TableCell>{course.fees}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden max-w-[80px]">
                      <div 
                        className="bg-primary h-full" 
                        style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{course.enrolled}/{course.capacity}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={course.status === "Active" ? "default" : course.status === "Waitlisted" ? "secondary" : "outline"}>
                    {course.status}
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
