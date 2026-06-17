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
  CalendarDays,
  Clock,
  User,
  Users,
  CheckCircle,
  XCircle,
  Loader2,
  X,
  BookOpen,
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

// Validation schema for creating a batch
const batchSchema = z.object({
  name: z.string().min(4, { message: "Batch name must be at least 4 characters." }),
  course: z.string().min(1, { message: "Please select a course." }),
  faculty: z.string().min(1, { message: "Please select a faculty." }),
  timing: z.string().min(1, { message: "Please enter timings." }),
  capacity: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num > 0;
  }, { message: "Capacity must be a positive number." }),
  status: z.string().min(1, { message: "Please select status." }),
})

const initialBatches = [
  {
    id: "B001",
    name: "CS-2025-Morning",
    course: "B.Tech Computer Science",
    faculty: "Dr. Arvind Sharma",
    timing: "09:00 AM - 12:00 PM",
    enrolled: 45,
    capacity: 50,
    status: "Active",
    students: ["Arjun Mehta", "Alexander Pierce", "Karan Johar", "Riya Sharma", "Priya Das"],
  },
  {
    id: "B002",
    name: "MBA-2025-Evening",
    course: "MBA",
    faculty: "Prof. Neha Gupta",
    timing: "04:00 PM - 07:00 PM",
    enrolled: 30,
    capacity: 30,
    status: "Full",
    students: ["Sneha Patel", "Rahul Deshmukh", "Pooja Das", "Amit Trivedi"],
  },
  {
    id: "B003",
    name: "BCA-2025-Weekend",
    course: "BCA",
    faculty: "Mr. Rajat Verma",
    timing: "10:00 AM - 04:00 PM",
    enrolled: 15,
    capacity: 40,
    status: "Enrolling",
    students: ["Vikram Singh", "Sneha Reddy", "Amit Patel"],
  },
  {
    id: "B004",
    name: "DS-AI-Bootcamp-1",
    course: "Data Science & AI",
    faculty: "Dr. Ananya Singh",
    timing: "06:00 PM - 08:00 PM",
    enrolled: 25,
    capacity: 25,
    status: "Full",
    students: ["Priya Sharma", "Rajesh Kumar", "Neha Verma"],
  },
]

type BatchType = typeof initialBatches[0];

export default function BatchesPage() {
  const [batches, setBatches] = React.useState<BatchType[]>(initialBatches)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedBatch, setSelectedBatch] = React.useState<BatchType | null>(initialBatches[0])
  const [isCreateOpen, setIsCreateOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof batchSchema>>({
    resolver: zodResolver(batchSchema),
    defaultValues: {
      name: "",
      course: "B.Tech Computer Science",
      faculty: "Dr. Arvind Sharma",
      timing: "09:00 AM - 12:00 PM",
      capacity: "40",
      status: "Active",
    },
  })

  // Filtered batches
  const filteredBatches = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return batches.filter(
      (b) =>
        b.name.toLowerCase().includes(query) ||
        b.course.toLowerCase().includes(query) ||
        b.faculty.toLowerCase().includes(query)
    )
  }, [batches, searchQuery])

  // Handle Add batch submit
  function onSubmit(values: z.infer<typeof batchSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newBatch: BatchType = {
        id: `B00${batches.length + 1}`,
        name: values.name,
        course: values.course,
        faculty: values.faculty,
        timing: values.timing,
        enrolled: 0,
        capacity: Number(values.capacity),
        status: values.status,
        students: ["New Student A", "New Student B"],
      }
      setBatches([newBatch, ...batches])
      setSelectedBatch(newBatch)
      setIsSubmitting(false)
      setIsCreateOpen(false)
      form.reset({
        name: "",
        course: "B.Tech Computer Science",
        faculty: "Dr. Arvind Sharma",
        timing: "09:00 AM - 12:00 PM",
        capacity: "40",
        status: "Active",
      })
      toast.success("New student batch configured successfully!")
    }, 1000)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Batch List & Metrics Table */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Batch Management</h2>
            <p className="text-muted-foreground">
              Manage student cohorts, assign primary faculty advisors, and schedule timings.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>

            {/* Create Batch Dialog */}
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Create Batch
                </Button>
              } />
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Configure Student Batch</DialogTitle>
                  <DialogDescription>
                    Create a new cohort scheduling and workload block.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Batch Identifier Name</FormLabel>
                          <FormControl>
                            <Input placeholder="CS-2025-Morning" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="course"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Select Program Course</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select course" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="B.Tech Computer Science">B.Tech CS</SelectItem>
                                <SelectItem value="MBA">MBA</SelectItem>
                                <SelectItem value="BCA">BCA</SelectItem>
                                <SelectItem value="Data Science & AI">Data Science & AI</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="faculty"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Faculty Advisor</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select faculty" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Dr. Arvind Sharma">Dr. Arvind Sharma</SelectItem>
                                <SelectItem value="Prof. Neha Gupta">Prof. Neha Gupta</SelectItem>
                                <SelectItem value="Mr. Rajat Verma">Mr. Rajat Verma</SelectItem>
                                <SelectItem value="Dr. Ananya Singh">Dr. Ananya Singh</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="timing"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Timing Slot</FormLabel>
                            <FormControl>
                              <Input placeholder="09:00 AM - 12:00 PM" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Student Capacity</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="40" disabled={isSubmitting} {...field} />
                            </FormControl>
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
                          <FormLabel>Enrollment Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Enrolling">Enrolling</SelectItem>
                              <SelectItem value="Full">Full</SelectItem>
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
                        Configure Batch
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search batches by name, course, advisor..."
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
                <TableHead>Batch ID</TableHead>
                <TableHead>Batch Name</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Faculty</TableHead>
                <TableHead>Timing</TableHead>
                <TableHead>Occupancy</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBatches.length > 0 ? (
                filteredBatches.map((batch) => (
                  <TableRow
                    key={batch.id}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedBatch?.id === batch.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedBatch(batch)}
                  >
                    <TableCell className="font-semibold text-muted-foreground">{batch.id}</TableCell>
                    <TableCell className="font-semibold">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-sky-500 shrink-0" />
                        <span>{batch.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{batch.course}</TableCell>
                    <TableCell>{batch.faculty}</TableCell>
                    <TableCell>{batch.timing}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden max-w-[80px]">
                          <div
                            className="bg-primary h-full transition-all"
                            style={{ width: `${(batch.enrolled / batch.capacity) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {batch.enrolled}/{batch.capacity}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          batch.status === "Active"
                            ? "default"
                            : batch.status === "Full"
                            ? "destructive"
                            : "secondary"
                        }
                      >
                        {batch.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedBatch(batch)
                        }}
                      >
                        Inspect
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                    No batches found matching criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Side Cohort Inspector */}
      {selectedBatch && (
        <Card className="w-full lg:w-96 shrink-0 border/80 shadow-xs self-start lg:sticky lg:top-6">
          <CardHeader className="relative pb-4">
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-4 right-4"
              onClick={() => setSelectedBatch(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 px-2 py-0.5 rounded-full border border-sky-100 dark:border-sky-950/30">
                {selectedBatch.id}
              </span>
              <CardTitle className="text-lg font-bold mt-3 leading-tight">{selectedBatch.name}</CardTitle>
              <CardDescription className="text-xs mt-1">
                Program: {selectedBatch.course}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm pt-0">
            {/* Occupancy Progress */}
            <div className="border-t border-border/40 pt-4">
              <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                <span className="text-muted-foreground">Batch Occupancy</span>
                <span className="text-foreground">
                  {Math.round((selectedBatch.enrolled / selectedBatch.capacity) * 100)}% ({selectedBatch.enrolled}/{selectedBatch.capacity})
                </span>
              </div>
              <Progress value={(selectedBatch.enrolled / selectedBatch.capacity) * 100} className="h-2" />
            </div>

            {/* Schedule Slot details */}
            <div className="border-t border-border/40 pt-4 space-y-2 text-xs">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Classroom Schedule
              </h4>
              <div className="flex items-center gap-2 text-foreground">
                <Clock className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="font-semibold">{selectedBatch.timing}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4 text-muted-foreground shrink-0" />
                <span>Primary Instructor: <strong className="text-foreground">{selectedBatch.faculty}</strong></span>
              </div>
            </div>

            {/* Cohort student roster */}
            <div className="border-t border-border/40 pt-4">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center justify-between">
                <span>Enrolled Cohort</span>
                <Badge variant="secondary" className="text-[9px] px-1.5 py-0">
                  {selectedBatch.students.length} Listed
                </Badge>
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedBatch.students.map((student, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2 rounded-md border bg-muted/20 text-xs hover:border-primary/25 transition-all"
                  >
                    <div className="h-5 w-5 bg-sky-500/10 rounded-full flex items-center justify-center text-[8px] font-bold text-sky-600">
                      {student.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="font-medium text-foreground">{student}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
