"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Download,
  Filter,
  Plus,
  Search,
  BookOpen,
  Clock,
  Users,
  Briefcase,
  Layers,
  ChevronRight,
  TrendingUp,
  Award,
  Loader2,
  X,
} from "lucide-react"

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
import { Progress } from "@/components/ui/progress"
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Validation schema for creating a course
const courseSchema = z.object({
  id: z.string().min(3, { message: "Course code must be at least 3 characters." }),
  name: z.string().min(4, { message: "Course name must be at least 4 characters." }),
  duration: z.string().min(1, { message: "Please specify duration." }),
  fees: z.string().min(1, { message: "Please specify course fees." }),
  capacity: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num > 0;
  }, { message: "Capacity must be a positive number." }),
  status: z.string().min(1, { message: "Please select status." }),
})

const initialCourses = [
  {
    id: "C001",
    name: "B.Tech Computer Science",
    duration: "4 Years",
    fees: "₹4,00,000",
    capacity: 120,
    enrolled: 115,
    status: "Active",
    syllabus: ["Data Structures & Algorithms", "Operating Systems", "Database Management Systems", "Artificial Intelligence"],
  },
  {
    id: "C002",
    name: "Master of Business Administration (MBA)",
    duration: "2 Years",
    fees: "₹6,00,000",
    capacity: 60,
    enrolled: 58,
    status: "Active",
    syllabus: ["Strategic Management", "Organizational Behavior", "Financial Accounting", "Marketing Analytics"],
  },
  {
    id: "C003",
    name: "Bachelor of Computer Applications (BCA)",
    duration: "3 Years",
    fees: "₹2,50,000",
    capacity: 100,
    enrolled: 95,
    status: "Active",
    syllabus: ["Programming in C++", "Web Technologies", "Software Engineering", "Cloud Computing"],
  },
  {
    id: "C004",
    name: "Data Science & AI Certification",
    duration: "6 Months",
    fees: "₹45,000",
    capacity: 40,
    enrolled: 40,
    status: "Waitlisted",
    syllabus: ["Python for Data Science", "Machine Learning Basics", "Data Visualization with Tableau", "Deep Learning"],
  },
  {
    id: "C005",
    name: "Full Stack Web Development",
    duration: "6 Months",
    fees: "₹35,000",
    capacity: 50,
    enrolled: 12,
    status: "Draft",
    syllabus: ["HTML, CSS & JavaScript", "React.js & Next.js Frameworks", "Node.js & Express Backends", "MongoDB Databases"],
  },
]

type CourseType = typeof initialCourses[0];

export default function CoursesPage() {
  const [courses, setCourses] = React.useState<CourseType[]>(initialCourses)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCourse, setSelectedCourse] = React.useState<CourseType | null>(initialCourses[0])
  const [isCreateOpen, setIsCreateOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [newSyllabusTopic, setNewSyllabusTopic] = React.useState("")

  const form = useForm<z.infer<typeof courseSchema>>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      id: "",
      name: "",
      duration: "4 Years",
      fees: "₹2,00,000",
      capacity: "60",
      status: "Active",
    },
  })

  // Filtered courses
  const filteredCourses = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return courses.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query)
    )
  }, [courses, searchQuery])

  // Dynamic Metrics
  const metrics = React.useMemo(() => {
    const totalEnrollments = courses.reduce((acc, c) => acc + c.enrolled, 0)
    const activeCourses = courses.filter((c) => c.status === "Active").length
    return {
      totalCourses: courses.length,
      totalEnrollments,
      activeCourses,
    }
  }, [courses])

  // Handle Add course submit
  function onSubmit(values: z.infer<typeof courseSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newCourse: CourseType = {
        id: values.id.toUpperCase(),
        name: values.name,
        duration: values.duration,
        fees: values.fees.startsWith("₹") ? values.fees : `₹${values.fees}`,
        capacity: Number(values.capacity),
        enrolled: 0,
        status: values.status,
        syllabus: ["Introduction to Course", "Foundational Principles"],
      }
      setCourses([newCourse, ...courses])
      setSelectedCourse(newCourse)
      setIsSubmitting(false)
      setIsCreateOpen(false)
      form.reset({
        id: "",
        name: "",
        duration: "4 Years",
        fees: "₹2,00,000",
        capacity: "60",
        status: "Active",
      })
      toast.success("New course created successfully!")
    }, 1000)
  }

  // Handle Adding new syllabus topic to active course inspector
  const addSyllabusTopic = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCourse || !newSyllabusTopic.trim()) return

    const updatedCourses = courses.map((c) => {
      if (c.id === selectedCourse.id) {
        const updatedSyllabus = [...c.syllabus, newSyllabusTopic.trim()]
        setSelectedCourse({ ...c, syllabus: updatedSyllabus })
        return { ...c, syllabus: updatedSyllabus }
      }
      return c
    })

    setCourses(updatedCourses)
    setNewSyllabusTopic("")
    toast.success("Syllabus module added!")
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Course List & Metrics Table */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Course Management</h2>
            <p className="text-muted-foreground">
              Create and manage academic programs, certificates, and curriculums.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>

            {/* Create Course Dialog */}
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Create Course
                </Button>
              } />
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Create Academic Course</DialogTitle>
                  <DialogDescription>
                    Establish a new academic program or professional certification.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                    <div className="grid grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="id"
                        render={({ field }) => (
                          <FormItem className="col-span-1">
                            <FormLabel>Course Code</FormLabel>
                            <FormControl>
                              <Input placeholder="CS101" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="col-span-2">
                            <FormLabel>Course Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Introduction to Programming" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Duration</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="6 Months">6 Months</SelectItem>
                                <SelectItem value="1 Year">1 Year</SelectItem>
                                <SelectItem value="2 Years">2 Years</SelectItem>
                                <SelectItem value="3 Years">3 Years</SelectItem>
                                <SelectItem value="4 Years">4 Years</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fees"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Yearly / Course Fees</FormLabel>
                            <FormControl>
                              <Input placeholder="₹1,50,000" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Student Capacity</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="60" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="Waitlisted">Waitlisted</SelectItem>
                                <SelectItem value="Draft">Draft</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <DialogFooter className="pt-4">
                      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                        {isSubmitting && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Publish Course
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Courses
              </CardTitle>
              <BookOpen className="h-4 w-4 text-sky-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalCourses} Programs</div>
              <p className="text-xs text-muted-foreground">{metrics.activeCourses} active academic tracks</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Enrolled
              </CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalEnrollments} Students</div>
              <p className="text-xs text-muted-foreground">Across all programs and years</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Average Load
              </CardTitle>
              <Clock className="h-4 w-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85% Fill Rate</div>
              <p className="text-xs text-muted-foreground">Ideal workload distribution</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter / Search area */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses by name or code..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {/* Table list */}
        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course Code</TableHead>
                <TableHead>Course Name</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Fees</TableHead>
                <TableHead>Fill Ratio</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <TableRow
                    key={course.id}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedCourse?.id === course.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedCourse(course)}
                  >
                    <TableCell className="font-semibold text-muted-foreground">{course.id}</TableCell>
                    <TableCell className="font-semibold">{course.name}</TableCell>
                    <TableCell>{course.duration}</TableCell>
                    <TableCell>{course.fees}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden max-w-[80px]">
                          <div
                            className="bg-primary h-full transition-all"
                            style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {course.enrolled}/{course.capacity}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          course.status === "Active"
                            ? "default"
                            : course.status === "Waitlisted"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {course.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCourse(course)
                        }}
                      >
                        Syllabus
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                    No courses found matching criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Side Course Curriculum Inspector */}
      {selectedCourse && (
        <Card className="w-full lg:w-96 shrink-0 border/80 shadow-xs self-start lg:sticky lg:top-6">
          <CardHeader className="relative pb-4">
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-4 right-4"
              onClick={() => setSelectedCourse(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 px-2 py-0.5 rounded-full border border-sky-100 dark:border-sky-950/30">
                {selectedCourse.id}
              </span>
              <CardTitle className="text-lg font-bold mt-3 leading-tight">{selectedCourse.name}</CardTitle>
              <CardDescription className="text-xs mt-1">
                Duration: {selectedCourse.duration} • Yearly fees: {selectedCourse.fees}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm pt-0">
            {/* Enrollment occupancy indicator */}
            <div className="border-t border-border/40 pt-4">
              <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                <span className="text-muted-foreground">Onboarded Occupancy</span>
                <span className="text-foreground">
                  {Math.round((selectedCourse.enrolled / selectedCourse.capacity) * 100)}% ({selectedCourse.enrolled}/{selectedCourse.capacity})
                </span>
              </div>
              <Progress value={(selectedCourse.enrolled / selectedCourse.capacity) * 100} className="h-2" />
            </div>

            {/* Syllabus breakdown */}
            <div className="border-t border-border/40 pt-4">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center justify-between">
                <span>Curriculum Modules</span>
                <Badge variant="outline" className="text-[9px] px-1.5 py-0">
                  {selectedCourse.syllabus.length} Topics
                </Badge>
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedCourse.syllabus.map((topic, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 p-2 rounded-md border bg-muted/20 text-xs hover:border-primary/25 transition-all"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-sky-500 shrink-0 mt-0.5" />
                    <span className="font-medium text-foreground/90">{topic}</span>
                  </div>
                ))}
              </div>

              {/* Add Syllabus Topic Form */}
              <form onSubmit={addSyllabusTopic} className="mt-4 flex gap-2 pt-2">
                <Input
                  placeholder="e.g. Distributed Databases"
                  value={newSyllabusTopic}
                  onChange={(e) => setNewSyllabusTopic(e.target.value)}
                  className="h-8 text-xs flex-1"
                />
                <Button type="submit" size="sm" className="h-8 text-xs px-3">
                  Add Topic
                </Button>
              </form>
            </div>

            {/* Program notes */}
            <div className="border-t border-border/40 pt-4 flex gap-2 items-start text-xs text-muted-foreground bg-muted/10 p-2.5 rounded-lg border">
              <Award className="h-4 w-4 text-sky-500 shrink-0 mt-0.5" />
              <p className="leading-normal">
                Successful graduation from this track grants a formal university degree and qualifies graduates for the campus placement cohort.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
