"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Plus,
  Filter,
  Trash,
  Loader2,
  CheckCircle2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import { Input } from "@/components/ui/input"

// Validation schema for scheduling a class
const timetableSchema = z.object({
  time: z.string().min(1, { message: "Please specify a time slot." }),
  course: z.string().min(1, { message: "Please select a course/cohort." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  faculty: z.string().min(1, { message: "Please select a faculty advisor." }),
  room: z.string().min(1, { message: "Please specify room allocation." }),
})

const initialSchedule = [
  {
    id: "1",
    time: "09:00 AM - 10:30 AM",
    course: "B.Tech CS - Sem 3",
    subject: "Data Structures & Algorithms",
    faculty: "Dr. Arvind Sharma",
    room: "Room 101",
    day: 3, // Wednesday
  },
  {
    id: "2",
    time: "11:00 AM - 12:30 PM",
    course: "MBA - Sem 1",
    subject: "Managerial Economics",
    faculty: "Prof. Neha Gupta",
    room: "Hall A",
    day: 3, // Wednesday
  },
  {
    id: "3",
    time: "01:30 PM - 03:00 PM",
    course: "BCA - Sem 5",
    subject: "Web Technologies & React",
    faculty: "Mr. Rajat Verma",
    room: "Lab 2",
    day: 3, // Wednesday
  },
  {
    id: "4",
    time: "03:30 PM - 05:00 PM",
    course: "Data Science Bootcamp",
    subject: "Machine Learning Foundations",
    faculty: "Dr. Ananya Singh",
    room: "Room 304",
    day: 3, // Wednesday
  },
  {
    id: "5",
    time: "10:00 AM - 11:30 AM",
    course: "B.Tech CS - Sem 3",
    subject: "Operating Systems Lecture",
    faculty: "Dr. Arvind Sharma",
    room: "Room 101",
    day: 4, // Thursday
  },
  {
    id: "6",
    time: "02:00 PM - 03:30 PM",
    course: "MBA - Sem 1",
    subject: "Organizational Leadership",
    faculty: "Prof. Neha Gupta",
    room: "Hall A",
    day: 4, // Thursday
  },
]

type ScheduleType = typeof initialSchedule[0];

export default function TimetablePage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [scheduleList, setScheduleList] = React.useState<ScheduleType[]>(initialSchedule)
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [courseFilter, setCourseFilter] = React.useState("all")
  const [facultyFilter, setFacultyFilter] = React.useState("all")

  const form = useForm<z.infer<typeof timetableSchema>>({
    resolver: zodResolver(timetableSchema),
    defaultValues: {
      time: "09:00 AM - 10:30 AM",
      course: "B.Tech CS - Sem 3",
      subject: "",
      faculty: "Dr. Arvind Sharma",
      room: "Room 101",
    },
  })

  // Selected Day (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const selectedDay = React.useMemo(() => {
    return date ? date.getDay() : 3 // Default to Wednesday if date is undefined
  }, [date])

  // Filtered schedules based on day, course filter, and faculty filter
  const filteredSchedules = React.useMemo(() => {
    return scheduleList.filter((item) => {
      // Match day of week
      if (item.day !== selectedDay) return false

      // Match course filter
      if (courseFilter !== "all" && !item.course.toLowerCase().includes(courseFilter.toLowerCase())) {
        return false
      }

      // Match faculty filter
      if (facultyFilter !== "all" && !item.faculty.toLowerCase().includes(facultyFilter.toLowerCase())) {
        return false
      }

      return true
    })
  }, [scheduleList, selectedDay, courseFilter, facultyFilter])

  // Delete a class slot
  const deleteSlot = (id: string) => {
    setScheduleList((prev) => prev.filter((item) => item.id !== id))
    toast.success("Class schedule removed.")
  }

  // Handle Add class submit
  function onSubmit(values: z.infer<typeof timetableSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newClass: ScheduleType = {
        id: String(scheduleList.length + 1),
        time: values.time,
        course: values.course,
        subject: values.subject,
        faculty: values.faculty,
        room: values.room,
        day: selectedDay, // schedule for the currently selected calendar day
      }

      setScheduleList([...scheduleList, newClass])
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        time: "09:00 AM - 10:30 AM",
        course: "B.Tech CS - Sem 3",
        subject: "",
        faculty: "Dr. Arvind Sharma",
        room: "Room 101",
      })
      toast.success("New class schedule published successfully!")
    }, 1000)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Timetable & Scheduling</h2>
          <p className="text-muted-foreground">
            Manage class schedules, classroom allocations, and faculty timetables.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Add Class Dialog */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Class
              </Button>
            } />
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>Schedule Class Slot</DialogTitle>
                <DialogDescription>
                  Allocate room, advisor, and time block for the selected date.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Introduction to Operating Systems" disabled={isSubmitting} {...field} />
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
                          <FormLabel>Cohort / Course</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select course" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="B.Tech CS - Sem 3">B.Tech CS - Sem 3</SelectItem>
                              <SelectItem value="MBA - Sem 1">MBA - Sem 1</SelectItem>
                              <SelectItem value="BCA - Sem 5">BCA - Sem 5</SelectItem>
                              <SelectItem value="Data Science Bootcamp">Data Science Bootcamp</SelectItem>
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
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time Slot</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select time slot" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="09:00 AM - 10:30 AM">09:00 AM - 10:30 AM</SelectItem>
                              <SelectItem value="11:00 AM - 12:30 PM">11:00 AM - 12:30 PM</SelectItem>
                              <SelectItem value="01:30 PM - 03:00 PM">01:30 PM - 03:00 PM</SelectItem>
                              <SelectItem value="03:30 PM - 05:00 PM">03:30 PM - 05:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="room"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Room Allocation</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select room" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Room 101">Room 101 (CS Lab)</SelectItem>
                              <SelectItem value="Hall A">Hall A (Seminar)</SelectItem>
                              <SelectItem value="Lab 2">Lab 2 (Networking)</SelectItem>
                              <SelectItem value="Room 304">Room 304 (Lecture)</SelectItem>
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
                      Publish Class Slot
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Calendar Picker and Filter Options */}
        <div className="md:col-span-4 lg:col-span-3 space-y-6">
          <Card className="shadow-xs border border-sky-100 dark:border-sky-950/20 bg-card">
            <CardContent className="p-3 flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </CardContent>
          </Card>

          <Card className="shadow-xs border/80 bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5" /> Filter Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <label className="font-semibold text-foreground">By Course / Cohort</label>
                <Select onValueChange={(val) => setCourseFilter(val || "all")} defaultValue={courseFilter}>
                  <SelectTrigger className="text-xs">
                    <SelectValue placeholder="All Courses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="btech">B.Tech CS</SelectItem>
                    <SelectItem value="mba">MBA</SelectItem>
                    <SelectItem value="bca">BCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 text-sm">
                <label className="font-semibold text-foreground">By Instructor</label>
                <Select onValueChange={(val) => setFacultyFilter(val || "all")} defaultValue={facultyFilter}>
                  <SelectTrigger className="text-xs">
                    <SelectValue placeholder="All Faculty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Instructors</SelectItem>
                    <SelectItem value="arvind">Dr. Arvind Sharma</SelectItem>
                    <SelectItem value="neha">Prof. Neha Gupta</SelectItem>
                    <SelectItem value="verma">Mr. Rajat Verma</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timetable List Grid */}
        <div className="md:col-span-8 lg:col-span-9">
          <Card className="h-full shadow-xs border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b">
              <div>
                <CardTitle className="text-lg font-bold">
                  Schedule Details
                </CardTitle>
                <CardDescription className="text-xs">
                  {date ? date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "Today"}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex flex-col divide-y">
                {filteredSchedules.length > 0 ? (
                  filteredSchedules.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row p-4 gap-4 hover:bg-muted/30 transition-colors items-start sm:items-center justify-between"
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-44 shrink-0 flex items-center gap-2 font-semibold text-sky-600 dark:text-sky-400 text-sm">
                          <Clock className="h-4 w-4 text-sky-500 shrink-0" />
                          <span>{item.time}</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm text-foreground leading-snug">
                            {item.subject}
                          </h4>
                          <span className="text-xs text-muted-foreground block">{item.course}</span>
                          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
                            <div className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5 text-muted-foreground/75" />
                              <span>{item.faculty}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-muted-foreground/75" />
                              <span>{item.room}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center pt-2 sm:pt-0">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => deleteSlot(item.id)}
                          className="text-muted-foreground hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                          title="Remove Class Schedule"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 flex flex-col items-center justify-center gap-2">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 p-1.5 rounded-full" />
                    <span className="text-sm font-semibold">No classes scheduled!</span>
                    <span className="text-xs text-muted-foreground">
                      Enjoy your holiday or click 'Add Class' to allocate a lecture slot.
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
