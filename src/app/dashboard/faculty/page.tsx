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
  Mail,
  Phone,
  Calendar,
  Award,
  Layers,
  CheckCircle,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

// Schema for adding new faculty member
const facultySchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  department: z.string().min(1, { message: "Please select a department." }),
  courses: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num >= 0;
  }, { message: "Courses must be a positive number." }),
  batches: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num >= 0;
  }, { message: "Batches must be a positive number." }),
  status: z.string().min(1, { message: "Please select status." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  phone: z.string().min(10, { message: "Please enter phone number." }),
})

const initialFaculty = [
  {
    id: "FAC001",
    name: "Dr. Arvind Sharma",
    department: "Computer Science",
    courses: 3,
    batches: 4,
    status: "Active",
    email: "arvind.sharma@educore.edu",
    phone: "+91 98765 11223",
    joiningDate: "12-Jan-2021",
    qualification: "Ph.D. in Computer Science",
  },
  {
    id: "FAC002",
    name: "Prof. Neha Gupta",
    department: "Business Administration",
    courses: 2,
    batches: 2,
    status: "On Leave",
    email: "neha.gupta@educore.edu",
    phone: "+91 87654 22334",
    joiningDate: "18-Aug-2022",
    qualification: "MBA (Finance), UGC-NET",
  },
  {
    id: "FAC003",
    name: "Mr. Rajat Verma",
    department: "Information Technology",
    courses: 4,
    batches: 5,
    status: "Active",
    email: "rajat.verma@educore.edu",
    phone: "+91 76543 33445",
    joiningDate: "05-Jun-2020",
    qualification: "M.Tech in Software Engineering",
  },
  {
    id: "FAC004",
    name: "Dr. Ananya Singh",
    department: "Data Science",
    courses: 1,
    batches: 1,
    status: "Active",
    email: "ananya.singh@educore.edu",
    phone: "+91 65432 44556",
    joiningDate: "10-Nov-2023",
    qualification: "Ph.D. in Statistics & Data Mining",
  },
  {
    id: "FAC005",
    name: "Mr. Kunal Patel",
    department: "Mathematics",
    courses: 2,
    batches: 3,
    status: "Active",
    email: "kunal.patel@educore.edu",
    phone: "+91 54321 55667",
    joiningDate: "01-Feb-2022",
    qualification: "M.Sc. in Applied Mathematics",
  },
]

type FacultyType = typeof initialFaculty[0];

export default function FacultyPage() {
  const [facultyList, setFacultyList] = React.useState<FacultyType[]>(initialFaculty)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [selectedFaculty, setSelectedFaculty] = React.useState<FacultyType | null>(initialFaculty[0])

  const form = useForm<z.infer<typeof facultySchema>>({
    resolver: zodResolver(facultySchema),
    defaultValues: {
      name: "",
      department: "Computer Science",
      courses: "2",
      batches: "2",
      status: "Active",
      email: "",
      phone: "",
    },
  })

  // Filtered list
  const filteredFaculty = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return facultyList.filter(
      (fac) =>
        fac.name.toLowerCase().includes(query) ||
        fac.department.toLowerCase().includes(query) ||
        fac.id.toLowerCase().includes(query)
    )
  }, [facultyList, searchQuery])

  function onSubmit(values: z.infer<typeof facultySchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newFaculty: FacultyType = {
        id: `FAC00${facultyList.length + 1}`,
        name: values.name,
        department: values.department,
        courses: Number(values.courses),
        batches: Number(values.batches),
        status: values.status,
        email: values.email,
        phone: values.phone,
        joiningDate: "Today",
        qualification: "M.Tech / Post Graduate",
      }

      setFacultyList([newFaculty, ...facultyList])
      setSelectedFaculty(newFaculty)
      setIsSubmitting(false)
      setIsAddOpen(false)
      form.reset({
        name: "",
        department: "Computer Science",
        courses: "2",
        batches: "2",
        status: "Active",
        email: "",
        phone: "",
      })
      toast.success("Faculty added successfully!")
    }, 1000)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Faculty List Section */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Faculty Management</h2>
            <p className="text-muted-foreground">
              Manage teaching staff, departments, work assignments, and qualification profiles.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>

            {/* Add Faculty Dialog */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Add Faculty
                </Button>
              } />
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Add Faculty Member</DialogTitle>
                  <DialogDescription>
                    Create a new profile for a lecturer or course director.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Prof. Jane Doe" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="department"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Department</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Computer Science">Computer Science</SelectItem>
                              <SelectItem value="Business Administration">Business Administration</SelectItem>
                              <SelectItem value="Information Technology">Information Technology</SelectItem>
                              <SelectItem value="Data Science">Data Science</SelectItem>
                              <SelectItem value="Mathematics">Mathematics</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="courses"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assigned Courses</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="2" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="batches"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assigned Batches</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="2" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="jane.doe@educore.edu" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 99999 88888" disabled={isSubmitting} {...field} />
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
                              <SelectItem value="On Leave">On Leave</SelectItem>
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
                        Register Faculty
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 mb-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search faculty by name, department..."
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
                <TableHead>Faculty ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Workload</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFaculty.length > 0 ? (
                filteredFaculty.map((faculty) => (
                  <TableRow
                    key={faculty.id}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedFaculty?.id === faculty.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedFaculty(faculty)}
                  >
                    <TableCell className="font-medium text-muted-foreground">{faculty.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-8 w-8 border bg-primary/5">
                          <AvatarFallback className="text-[10px] font-bold text-primary">
                            {faculty.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .substring(0, 2)
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{faculty.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{faculty.department}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-muted-foreground">
                          {faculty.courses} Courses • {faculty.batches} Batches
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={faculty.status === "Active" ? "default" : "secondary"}>
                        {faculty.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedFaculty(faculty)
                        }}
                      >
                        View Info
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                    No faculty found matching search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Side Detail Card View */}
      {selectedFaculty && (
        <Card className="w-full lg:w-96 shrink-0 border/80 shadow-xs self-start lg:sticky lg:top-6">
          <CardHeader className="relative pb-4">
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-4 right-4"
              onClick={() => setSelectedFaculty(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="flex flex-col items-center text-center pt-2">
              <Avatar className="h-16 w-16 mb-3 border bg-primary/5">
                <AvatarFallback className="text-lg font-bold text-primary">
                  {selectedFaculty.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-lg font-bold">{selectedFaculty.name}</CardTitle>
              <CardDescription className="text-xs mt-1 text-sky-600 dark:text-sky-400 font-semibold uppercase tracking-wider">
                {selectedFaculty.department}
              </CardDescription>
              <Badge variant={selectedFaculty.status === "Active" ? "default" : "secondary"} className="mt-2.5">
                {selectedFaculty.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm pt-0">
            <div className="border-t border-border/40 pt-4 space-y-3">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                Workload Overview
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/30 p-2.5 rounded-lg border border-border/50 text-center">
                  <span className="block text-xl font-bold text-sky-600 dark:text-sky-400">
                    {selectedFaculty.courses}
                  </span>
                  <span className="text-[10px] text-muted-foreground">Courses Assigned</span>
                </div>
                <div className="bg-muted/30 p-2.5 rounded-lg border border-border/50 text-center">
                  <span className="block text-xl font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedFaculty.batches}
                  </span>
                  <span className="text-[10px] text-muted-foreground">Active Batches</span>
                </div>
              </div>
            </div>

            <div className="border-t border-border/40 pt-4 space-y-2.5">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                Personal Profile
              </h4>
              <div className="flex items-center gap-2 text-xs">
                <Award className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-foreground font-medium">{selectedFaculty.qualification}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">Joined: {selectedFaculty.joiningDate}</span>
              </div>
            </div>

            <div className="border-t border-border/40 pt-4 space-y-2.5">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                Contact Details
              </h4>
              <div className="flex items-center gap-2 text-xs">
                <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-foreground">{selectedFaculty.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-foreground">{selectedFaculty.phone}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
