"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Download,
  Plus,
  Search,
  FileSignature,
  Calendar,
  Users,
  GraduationCap,
  Award,
  X,
  Loader2,
  Trash,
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

// Schema for creating an exam
const examSchema = z.object({
  name: z.string().min(4, { message: "Exam name must be at least 4 characters." }),
  course: z.string().min(1, { message: "Please select target course." }),
  date: z.string().min(1, { message: "Please select exam date." }),
  registered: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num >= 0;
  }, { message: "Registered students count must be a positive number." }),
  status: z.string().min(1, { message: "Please select status." }),
})

const initialExams = [
  {
    id: "EXM-001",
    name: "Mid-Term Sem 3 Evaluation",
    course: "B.Tech CS",
    date: "2026-10-15",
    status: "Upcoming",
    registered: 110,
    instructions: "Strictly offline mode. Bring structural graph templates.",
  },
  {
    id: "EXM-002",
    name: "Final Sem 1 Examination",
    course: "MBA",
    date: "2026-09-10",
    status: "Completed",
    registered: 58,
    instructions: "Open book case analysis format. Laptops permitted.",
  },
  {
    id: "EXM-003",
    name: "Internal Assessment 1",
    course: "BCA",
    date: "2026-10-20",
    status: "Draft",
    registered: 95,
    instructions: "Mock laboratory submissions check for grading.",
  },
  {
    id: "EXM-004",
    name: "Bootcamp Evaluation Block",
    course: "Data Science & AI",
    date: "2026-08-01",
    status: "Results Published",
    registered: 40,
    instructions: "Kaggle workbook upload validation completes.",
  },
]

type ExamType = typeof initialExams[0];

export default function ExamsPage() {
  const [exams, setExams] = React.useState<ExamType[]>(initialExams)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedExam, setSelectedExam] = React.useState<ExamType | null>(initialExams[0])
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof examSchema>>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      name: "",
      course: "B.Tech CS",
      date: "2026-10-15",
      registered: "60",
      status: "Upcoming",
    },
  })

  // Filtered exams
  const filteredExams = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return exams.filter(
      (e) =>
        e.name.toLowerCase().includes(query) ||
        e.course.toLowerCase().includes(query) ||
        e.id.toLowerCase().includes(query)
    )
  }, [exams, searchQuery])

  // Aggregate stats
  const stats = React.useMemo(() => {
    const totalExams = exams.length
    const upcoming = exams.filter((e) => e.status === "Upcoming").length
    const completed = exams.filter((e) => e.status === "Completed" || e.status === "Results Published").length
    return { totalExams, upcoming, completed }
  }, [exams])

  // Submit callback
  function onSubmit(values: z.infer<typeof examSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newExam: ExamType = {
        id: `EXM-00${exams.length + 1}`,
        name: values.name,
        course: values.course,
        date: values.date,
        registered: Number(values.registered),
        status: values.status,
        instructions: "Offline mode. Bring standard writing gear.",
      }

      setExams([newExam, ...exams])
      setSelectedExam(newExam)
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        name: "",
        course: "B.Tech CS",
        date: "2026-10-15",
        registered: "60",
        status: "Upcoming",
      })
      toast.success("New exam schedule successfully launched!")
    }, 1000)
  }

  // Remove exam
  const deleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id))
    if (selectedExam?.id === id) {
      setSelectedExam(null)
    }
    toast.success("Exam schedule removed.")
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Exams List Table */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Examination Management</h2>
            <p className="text-muted-foreground">
              Create exams, track student registrations, and release results.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>

            {/* Create Exam Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Create Exam
                </Button>
              } />
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Configure Examination</DialogTitle>
                  <DialogDescription>
                    Schedule a new test block, allocate registered seats, and set status.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Examination Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Mid-Term Sem 3 Evaluation" disabled={isSubmitting} {...field} />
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
                            <FormLabel>Target Course</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select course" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="B.Tech CS">B.Tech CS</SelectItem>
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
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Exam</FormLabel>
                            <FormControl>
                              <Input type="date" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="registered"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Registered Students</FormLabel>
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
                                <SelectItem value="Upcoming">Upcoming</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                                <SelectItem value="Results Published">Results Published</SelectItem>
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
                        Configure Exam
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Aggregate Stats cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Exams Scheduled
              </CardTitle>
              <FileSignature className="h-4 w-4 text-sky-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalExams}</div>
              <p className="text-xs text-muted-foreground">Across all programs and branches</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Upcoming Sessions
              </CardTitle>
              <Calendar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.upcoming}</div>
              <p className="text-xs text-muted-foreground">Awaiting paper allocations</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Completed & Evaluated
              </CardTitle>
              <Award className="h-4 w-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
              <p className="text-xs text-muted-foreground">Grades updated in ledger</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search exams by name, course..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Table list */}
        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam ID</TableHead>
                <TableHead>Exam Name</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExams.length > 0 ? (
                filteredExams.map((exam) => (
                  <TableRow
                    key={exam.id}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedExam?.id === exam.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedExam(exam)}
                  >
                    <TableCell className="font-semibold text-muted-foreground">{exam.id}</TableCell>
                    <TableCell className="font-semibold">
                      <div className="flex items-center gap-2">
                        <FileSignature className="h-4 w-4 text-sky-500 shrink-0" />
                        <span>{exam.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{exam.course}</TableCell>
                    <TableCell>{exam.date}</TableCell>
                    <TableCell>{exam.registered} seats</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          exam.status === "Results Published"
                            ? "default"
                            : exam.status === "Upcoming"
                            ? "secondary"
                            : exam.status === "Completed"
                            ? "outline"
                            : "destructive"
                        }
                      >
                        {exam.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedExam(exam)
                        }}
                      >
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center h-24 text-muted-foreground">
                    No examinations found matching search criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Side Exam Details Card Inspector */}
      {selectedExam && (
        <Card className="w-full lg:w-96 shrink-0 border/80 shadow-xs self-start lg:sticky lg:top-6">
          <CardHeader className="relative pb-4">
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-4 right-4"
              onClick={() => setSelectedExam(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 px-2 py-0.5 rounded-full border border-sky-100 dark:border-sky-950/30">
                {selectedExam.id}
              </span>
              <CardTitle className="text-lg font-bold mt-3 leading-tight">{selectedExam.name}</CardTitle>
              <CardDescription className="text-xs mt-1">
                Program: {selectedExam.course}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm pt-0">
            {/* Date Slot details */}
            <div className="border-t border-border/40 pt-4 space-y-2 text-xs">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Exam Details
              </h4>
              <div className="flex items-center gap-2 text-foreground">
                <Calendar className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="font-semibold">{selectedExam.date}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4 text-muted-foreground shrink-0" />
                <span>Seats Registered: <strong className="text-foreground">{selectedExam.registered} seats</strong></span>
              </div>
            </div>

            {/* Roster & syllabus details */}
            <div className="border-t border-border/40 pt-4">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Special Instructions</span>
              </h4>
              <div className="p-3 rounded-lg border bg-muted/20 text-xs text-foreground leading-normal">
                {selectedExam.instructions}
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="border-t border-border/40 pt-4 flex gap-2">
              {selectedExam.status === "Upcoming" && (
                <Button
                  variant="outline"
                  className="w-full text-xs"
                  onClick={() => {
                    setExams((prev) =>
                      prev.map((e) =>
                        e.id === selectedExam.id ? { ...e, status: "Results Published" } : e
                      )
                    )
                    setSelectedExam({ ...selectedExam, status: "Results Published" })
                    toast.success("Results compiled and published to Student Ledger.")
                  }}
                >
                  <Award className="mr-1.5 h-3.5 w-3.5" /> Publish Results
                </Button>
              )}
              <Button
                variant="destructive"
                className="w-full text-xs"
                onClick={() => deleteExam(selectedExam.id)}
              >
                <Trash className="mr-1.5 h-3.5 w-3.5" /> Cancel Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
