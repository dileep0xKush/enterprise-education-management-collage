"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Plus,
  MoreHorizontal,
  Calendar,
  Phone,
  Mail,
  User,
  Search,
  Filter,
  DollarSign,
  Tag,
  Loader2,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  course: z.string().min(1, {
    message: "Please select a course.",
  }),
  stage: z.string().min(1, {
    message: "Please select a stage.",
  }),
  temp: z.string().min(1, {
    message: "Please select a lead temperature.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  source: z.string().min(1, {
    message: "Please select a source.",
  }),
  value: z.string().min(1, {
    message: "Please enter lead estimated value.",
  }),
})

const stages = [
  { id: "new", title: "New Inquiry", color: "border-sky-200 dark:border-sky-950/40 bg-sky-50/30 dark:bg-sky-950/10 text-sky-700 dark:text-sky-400" },
  { id: "contacted", title: "Contacted", color: "border-amber-200 dark:border-amber-950/40 bg-amber-50/30 dark:bg-amber-950/10 text-amber-700 dark:text-amber-400" },
  { id: "demo", title: "Demo Scheduled", color: "border-indigo-200 dark:border-indigo-950/40 bg-indigo-50/30 dark:bg-indigo-950/10 text-indigo-700 dark:text-indigo-400" },
  { id: "pending", title: "Admission Pending", color: "border-emerald-200 dark:border-emerald-950/40 bg-emerald-50/30 dark:bg-emerald-950/10 text-emerald-700 dark:text-emerald-400" },
]

const initialLeads = [
  {
    id: "1",
    name: "Arjun Mehta",
    course: "B.Tech CS",
    date: "Today",
    stage: "new",
    temp: "Hot",
    phone: "+91 98765 43210",
    email: "arjun@example.com",
    source: "Website",
    value: "$1,500",
  },
  {
    id: "2",
    name: "Sneha Patel",
    course: "MBA",
    date: "Yesterday",
    stage: "new",
    temp: "Warm",
    phone: "+91 87654 32109",
    email: "sneha@example.com",
    source: "Social Media",
    value: "$2,200",
  },
  {
    id: "3",
    name: "Vikram Singh",
    course: "BCA",
    date: "2 days ago",
    stage: "contacted",
    temp: "Hot",
    phone: "+91 76543 21098",
    email: "vikram@example.com",
    source: "Referral",
    value: "$1,200",
  },
  {
    id: "4",
    name: "Pooja Das",
    course: "BBA",
    date: "Today",
    stage: "demo",
    temp: "Warm",
    phone: "+91 65432 10987",
    email: "pooja@example.com",
    source: "Walk-in",
    value: "$1,100",
  },
  {
    id: "5",
    name: "Karan Johar",
    course: "B.Tech CS",
    date: "3 days ago",
    stage: "pending",
    temp: "Cold",
    phone: "+91 54321 09876",
    email: "karan@example.com",
    source: "Website",
    value: "$1,500",
  },
  {
    id: "6",
    name: "Riya Sharma",
    course: "MBA",
    date: "4 days ago",
    stage: "contacted",
    temp: "Warm",
    phone: "+91 99887 76655",
    email: "riya@example.com",
    source: "Social Media",
    value: "$2,200",
  },
]

export default function AdmissionPipeline() {
  const [leads, setLeads] = React.useState(initialLeads)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [activeStageForCard, setActiveStageForCard] = React.useState("new")

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      course: "B.Tech CS",
      stage: "new",
      temp: "Warm",
      phone: "",
      email: "",
      source: "Website",
      value: "$1,500",
    },
  })

  // Handle HTML5 Drag and Drop
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault()
    const leadId = e.dataTransfer.getData("text/plain")
    if (!leadId) return

    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === leadId ? { ...lead, stage: targetStage, date: "Just now" } : lead
      )
    )
    toast.success("Lead stage updated successfully!")
  }

  // Filter leads based on search query
  const filteredLeads = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return leads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(query) ||
        lead.course.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.source.toLowerCase().includes(query)
    )
  }, [leads, searchQuery])

  // Count leads in each stage
  const stageCounts = React.useMemo(() => {
    const counts: Record<string, number> = { new: 0, contacted: 0, demo: 0, pending: 0 }
    filteredLeads.forEach((lead) => {
      if (counts[lead.stage] !== undefined) {
        counts[lead.stage]++
      }
    })
    return counts
  }, [filteredLeads])

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      const newLead = {
        id: String(leads.length + 1),
        name: values.name,
        course: values.course,
        date: "Just now",
        stage: values.stage,
        temp: values.temp,
        phone: values.phone,
        email: values.email,
        source: values.source,
        value: values.value.startsWith("$") ? values.value : `$${values.value}`,
      }

      setLeads([newLead, ...leads])
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        name: "",
        course: "B.Tech CS",
        stage: "new",
        temp: "Warm",
        phone: "",
        email: "",
        source: "Website",
        value: "$1,500",
      })
      toast.success("New admission lead added!")
    }, 1000)
  }

  const getTempColor = (temp: string) => {
    switch (temp) {
      case "Hot":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20"
      case "Warm":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20"
      default:
        return "bg-sky-500/10 text-sky-500 border-sky-500/20"
    }
  }

  const openAddLeadForStage = (stageId: string) => {
    setActiveStageForCard(stageId)
    form.setValue("stage", stageId)
    setIsDialogOpen(true)
  }

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Admission Pipeline</h2>
          <p className="text-muted-foreground">
            Drag and drop leads between stages to manage institute enrollment tracking.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Lead
              </Button>
            } />
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>Add New Lead</DialogTitle>
                <DialogDescription>
                  Capture interest and contact details of potential student.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Arjun Mehta" disabled={isSubmitting} {...field} />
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
                              <SelectItem value="BBA">BBA</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pipeline Stage</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select stage" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="new">New Inquiry</SelectItem>
                              <SelectItem value="contacted">Contacted</SelectItem>
                              <SelectItem value="demo">Demo Scheduled</SelectItem>
                              <SelectItem value="pending">Admission Pending</SelectItem>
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
                      name="temp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Lead Temperature</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select temperature" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Hot">Hot</SelectItem>
                              <SelectItem value="Warm">Warm</SelectItem>
                              <SelectItem value="Cold">Cold</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="value"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Value</FormLabel>
                          <FormControl>
                            <Input placeholder="$1,500" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 98765 43210" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="name@example.com" type="email" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="source"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Source Channel</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Website">Website</SelectItem>
                            <SelectItem value="Social Media">Social Media</SelectItem>
                            <SelectItem value="Referral">Referral</SelectItem>
                            <SelectItem value="Walk-in">Walk-in</SelectItem>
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
                      Save Lead
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters Area */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search leads by name, course, channel..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Kanban Board Container */}
      <div className="flex-1 overflow-x-auto min-h-0">
        <div className="flex h-full gap-4 min-w-max pb-4">
          {stages.map((stage) => {
            const stageLeads = filteredLeads.filter((lead) => lead.stage === stage.id)

            return (
              <div
                key={stage.id}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
                className="flex flex-col w-80 bg-muted/40 dark:bg-muted/10 border rounded-xl p-3 h-full select-none"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-4 px-1 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-foreground">{stage.title}</span>
                    <Badge variant="secondary" className="rounded-full px-2 py-0.5 text-[11px] font-semibold bg-muted-foreground/10 text-muted-foreground shadow-none">
                      {stageCounts[stage.id]}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md">
                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>

                {/* Cards Container */}
                <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1">
                  {stageLeads.map((lead) => {
                    const initials = lead.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .substring(0, 2)
                      .toUpperCase()

                    return (
                      <Card
                        key={lead.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, lead.id)}
                        className="cursor-grab active:cursor-grabbing hover:border-primary/40 dark:hover:border-primary/30 transition-all shadow-sm group relative overflow-hidden bg-card"
                      >
                        {/* Status bar top */}
                        <div className="absolute top-0 inset-x-0 h-1 bg-primary/20 group-hover:bg-primary/50 transition-colors" />

                        <CardContent className="p-4 pt-5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8 rounded-full border bg-primary/5">
                                <AvatarFallback className="text-[10px] font-bold text-primary">
                                  {initials}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="text-sm font-semibold text-foreground tracking-tight leading-none mb-1">
                                  {lead.name}
                                </h4>
                                <span className="text-xs text-muted-foreground">{lead.course}</span>
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className={`text-[10px] font-semibold px-2 py-0 shadow-none border ${getTempColor(
                                lead.temp
                              )}`}
                            >
                              {lead.temp}
                            </Badge>
                          </div>

                          {/* Contact previews */}
                          <div className="mt-3 flex flex-col gap-1 text-[11px] text-muted-foreground border-t border-border/40 pt-2.5">
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-3 w-3 shrink-0 text-muted-foreground/75" />
                              <span>{lead.phone}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-3 w-3 shrink-0 text-muted-foreground/75" />
                              <span className="truncate">{lead.email}</span>
                            </div>
                          </div>

                          {/* Footer details */}
                          <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground border-t border-border/40 pt-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-muted-foreground/75" />
                              <span>{lead.date}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <Tag className="h-3 w-3 text-muted-foreground/75" />
                                <span className="font-medium text-foreground/80">{lead.source}</span>
                              </div>
                              <div className="flex items-center gap-0.5 text-foreground font-semibold">
                                <DollarSign className="h-3 w-3 text-muted-foreground/75" />
                                <span>{lead.value.replace("$", "")}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}

                  {/* Add Lead card slot button */}
                  <Button
                    variant="ghost"
                    onClick={() => openAddLeadForStage(stage.id)}
                    className="w-full text-xs text-muted-foreground hover:text-foreground justify-center border-dashed border hover:bg-accent/40 rounded-lg py-5 shrink-0"
                  >
                    <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Lead Card
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
