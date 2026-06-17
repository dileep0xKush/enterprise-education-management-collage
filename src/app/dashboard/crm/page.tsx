"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Users,
  PhoneCall,
  TrendingUp,
  Sparkles,
  Plus,
  Play,
  Pause,
  Phone,
  Check,
  Calendar,
  Layers,
  Percent,
  Search,
  DollarSign,
  Loader2,
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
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

// Campaign validation schema
const campaignSchema = z.object({
  name: z.string().min(3, { message: "Campaign name must be at least 3 characters." }),
  channel: z.string().min(1, { message: "Please enter a channel." }),
  budget: z.string().min(1, { message: "Please enter budget." }),
  leads: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num >= 0;
  }, { message: "Leads must be a positive number." }),
})

const initialCounselors = [
  { id: 1, name: "Sarah K.", assigned: 150, converted: 34, conversionRate: 22.6, status: "Active" },
  { id: 2, name: "John D.", assigned: 120, converted: 20, conversionRate: 16.7, status: "Active" },
  { id: 3, name: "Maria L.", assigned: 90, converted: 18, conversionRate: 20.0, status: "On Leave" },
  { id: 4, name: "Alex M.", assigned: 110, converted: 15, conversionRate: 13.6, status: "Active" },
]

const initialCampaigns = [
  { id: 1, name: "Summer Admission Drive", channel: "Google Search Ads", budget: "$1,500", leads: 420, active: true },
  { id: 2, name: "Social Media Bootcamp Campaign", channel: "Instagram / Facebook", budget: "$1,200", leads: 310, active: true },
  { id: 3, name: "Local Newspaper & Flyer Promotion", channel: "Offline Print", budget: "$600", leads: 95, active: false },
  { id: 4, name: "WhatsApp Broadcast - Free Seminar", channel: "WhatsApp Direct", budget: "$200", leads: 220, active: true },
]

const initialFollowUps = [
  { id: 1, name: "Rahul Deshmukh", source: "Website Inquiry", counselor: "Sarah K.", status: "Urgent", phone: "+91 91122 33445" },
  { id: 2, name: "Sneha Reddy", source: "Walk-In Info Desk", counselor: "Sarah K.", status: "Medium", phone: "+91 88877 66554" },
  { id: 3, name: "Amit Trivedi", source: "WhatsApp Broadcast", counselor: "John D.", status: "Low", phone: "+91 77766 55443" },
  { id: 4, name: "Priya Sharma", source: "Instagram DM", counselor: "Alex M.", status: "Urgent", phone: "+91 99900 11223" },
]

export default function CRMDashboard() {
  const [counselors, setCounselors] = React.useState(initialCounselors)
  const [campaigns, setCampaigns] = React.useState(initialCampaigns)
  const [followUps, setFollowUps] = React.useState(initialFollowUps)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof campaignSchema>>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: "",
      channel: "SEO Search",
      budget: "$500",
      leads: "0",
    },
  })

  // Toggle Campaign State
  const toggleCampaign = (id: number) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    )
    toast.success("Campaign status updated!")
  }

  // Handle Follow Up complete
  const completeFollowUp = (id: number, name: string) => {
    setFollowUps((prev) => prev.filter((item) => item.id !== id))
    toast.success(`Follow up logged and closed for ${name}!`)
  }

  // Handle Add Campaign Submit
  function onSubmit(values: z.infer<typeof campaignSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newCamp = {
        id: campaigns.length + 1,
        name: values.name,
        channel: values.channel,
        budget: values.budget.startsWith("$") ? values.budget : `$${values.budget}`,
        leads: Number(values.leads),
        active: true,
      }
      setCampaigns([...campaigns, newCamp])
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        name: "",
        channel: "SEO Search",
        budget: "$500",
        leads: "0",
      })
      toast.success("Marketing campaign added successfully!")
    }, 1000)
  }

  // Filter campaigns or counselors based on Search Query
  const filteredCampaigns = React.useMemo(() => {
    const query = searchQuery.toLowerCase()
    return campaigns.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.channel.toLowerCase().includes(query)
    )
  }, [campaigns, searchQuery])

  // Aggregate stats
  const totalLeads = React.useMemo(() => {
    return campaigns.reduce((acc, c) => acc + c.leads, 0)
  }, [campaigns])

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">CRM & Lead Analytics</h2>
          <p className="text-muted-foreground">
            Manage marketing campaigns, track counselor performance, and dispatch lead follow-ups.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add Campaign
              </Button>
            } />
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Add Marketing Campaign</DialogTitle>
                <DialogDescription>
                  Start tracking analytics for a new inbound lead drive.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Campaign Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Autumn Intake Kickoff" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="channel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Channel Platform</FormLabel>
                        <FormControl>
                          <Input placeholder="LinkedIn Ads / SEO Search" disabled={isSubmitting} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget ($)</FormLabel>
                          <FormControl>
                            <Input placeholder="$800" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="leads"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Initial Leads Count</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="0" disabled={isSubmitting} {...field} />
                          </FormControl>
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
                      Launch Campaign
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Leads Inbound</CardTitle>
            <Users className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+14.2% from last quarter</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Admission Conv. Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.6%</div>
            <p className="text-xs text-muted-foreground">Standard SaaS top-tier benchmark</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Follow Ups</CardTitle>
            <PhoneCall className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{followUps.length} Leads</div>
            <p className="text-xs text-muted-foreground">Awaiting dispatcher connection</p>
          </CardContent>
        </Card>
        <Card className="border border-sky-100 dark:border-sky-950/40 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cost Per Lead (CPL)</CardTitle>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$3.45</div>
            <p className="text-xs text-muted-foreground">Average across all platforms</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Marketing & Follow-Ups */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Campaign List with toggles */}
        <Card className="shadow-xs border/80">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Inbound Campaigns</CardTitle>
              <CardDescription>Track advertising performance and budgets</CardDescription>
            </div>
            <div className="relative w-full sm:w-48 shrink-0">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Search ads..."
                className="pl-8 h-8 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredCampaigns.length > 0 ? (
              filteredCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/20"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm leading-none">{camp.name}</span>
                      <Badge variant={camp.active ? "default" : "secondary"} className="text-[10px] px-1.5 py-0">
                        {camp.active ? "Active" : "Paused"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {camp.channel} • Budget: <span className="font-medium text-foreground">{camp.budget}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold block">{camp.leads}</span>
                      <span className="text-[10px] text-muted-foreground">leads</span>
                    </div>
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() => toggleCampaign(camp.id)}
                      title={camp.active ? "Pause campaign" : "Resume campaign"}
                    >
                      {camp.active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 text-sky-500" />}
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-muted-foreground text-sm">
                No campaigns found matching filter.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dynamic Follow-Ups list */}
        <Card className="shadow-xs border/80">
          <CardHeader>
            <CardTitle>Counseling Dispatch Follow-Ups</CardTitle>
            <CardDescription>Direct action line to handle prospective enrollments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {followUps.length > 0 ? (
              followUps.map((lead) => (
                <div
                  key={lead.id}
                  className="flex justify-between items-center border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm">{lead.name}</h4>
                      <Badge
                        variant={
                          lead.status === "Urgent"
                            ? "destructive"
                            : lead.status === "Medium"
                            ? "default"
                            : "secondary"
                        }
                        className="text-[9px] px-1.5 py-0"
                      >
                        {lead.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Source: {lead.source} • Counselor: <span className="font-medium text-foreground">{lead.counselor}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon-sm"
                      render={<a href={`tel:${lead.phone}`} title={`Call ${lead.name}`} />}
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => completeFollowUp(lead.id, lead.name)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white border-0"
                      title="Mark follow-up completed"
                    >
                      <Check className="mr-1 h-3 w-3" /> Log Call
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 flex flex-col items-center justify-center gap-2">
                <Check className="h-8 w-8 text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 p-1.5 rounded-full" />
                <span className="text-sm font-semibold">All follow-ups cleared!</span>
                <span className="text-xs text-muted-foreground">Check back later for newly dispatched inquiries.</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Counselor Performance Leaderboard */}
      <Card className="shadow-xs border/80">
        <CardHeader>
          <CardTitle>Counselor Conversion Leaderboard</CardTitle>
          <CardDescription>Performance tracking and enrollment success rate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Counselor Name</TableHead>
                  <TableHead>Assigned Leads</TableHead>
                  <TableHead>Converted Admissions</TableHead>
                  <TableHead>Conversion Rate</TableHead>
                  <TableHead>Conversion Trend</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {counselors.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-semibold">{c.name}</TableCell>
                    <TableCell>{c.assigned}</TableCell>
                    <TableCell>{c.converted}</TableCell>
                    <TableCell>
                      <span className="font-bold text-sky-600 dark:text-sky-400">{c.conversionRate}%</span>
                    </TableCell>
                    <TableCell className="w-48">
                      <div className="flex items-center gap-2">
                        <Progress value={c.conversionRate * 3.5} className="h-2 flex-1" />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={c.status === "Active" ? "default" : "secondary"}>
                        {c.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
