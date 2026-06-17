"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  Building,
  ShieldCheck,
  Mail,
  MessageSquare,
  CreditCard,
  Users,
  Loader2,
  Check,
  Plus,
  Trash,
  Settings2,
  Key,
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Zod schemas for forms
const profileSchema = z.object({
  name: z.string().min(5, { message: "Institute name must be at least 5 characters." }),
  regNo: z.string().min(4, { message: "Registration number must be at least 4 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(8, { message: "Contact number must be at least 8 characters." }),
  address: z.string().min(10, { message: "Address must be at least 10 characters." }),
})

const gatewaySchema = z.object({
  keyId: z.string().min(6, { message: "API Key ID must be at least 6 characters." }),
  keySecret: z.string().min(8, { message: "API Secret Key must be at least 8 characters." }),
})

const userSchema = z.object({
  fullname: z.string().min(4, { message: "Full name must be at least 4 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  role: z.string().min(2, { message: "Role must be specified." }),
})

export default function SettingsPage() {
  const [profileSaving, setProfileSaving] = React.useState(false)
  const [smtpConnected, setSmtpConnected] = React.useState(true)
  const [whatsappConnected, setWhatsappConnected] = React.useState(false)
  
  // Payment credentials state
  const [razorpayKeys, setRazorpayKeys] = React.useState({ keyId: "rzp_live_8321a", keySecret: "••••••••••••••••" })
  const [stripeKeys, setStripeKeys] = React.useState({ keyId: "", keySecret: "" })
  const [activeGateway, setActiveGateway] = React.useState<"razorpay" | "stripe">("razorpay")
  const [isGatewayDialogOpen, setIsGatewayDialogOpen] = React.useState(false)
  
  // RBAC roles state
  const [rolesList, setRolesList] = React.useState([
    { role: "Branch Admin", desc: "Full access to specific branch data.", level: "High" },
    { role: "Counselor", desc: "Access to Lead/CRM and Admissions only.", level: "Medium" },
    { role: "Accountant", desc: "Access to Finance, Fees, and Ledger.", level: "Medium" },
    { role: "Faculty", desc: "Access to Timetable, Attendance, and Exams.", level: "Medium" },
  ])

  // Admins state
  const [adminsList, setAdminsList] = React.useState([
    { fullname: "Suresh Pillai", email: "suresh@educore.edu", role: "Super Admin" },
    { fullname: "Rajesh Sharma", email: "rajesh.accts@educore.edu", role: "Accountant" },
    { fullname: "Meenakshi Iyer", email: "meenakshi@educore.edu", role: "Branch Admin" },
  ])
  const [isAdminDialogOpen, setIsAdminDialogOpen] = React.useState(false)
  const [isAdminSubmitting, setIsAdminSubmitting] = React.useState(false)

  // Forms
  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "EduCore Institute of Technology",
      regNo: "REG-2023-99812",
      email: "admin@educore.edu",
      phone: "+91 1800-123-4567",
      address: "123 Tech Park, Silicon Avenue, Bangalore, 560001",
    },
  })

  const gatewayForm = useForm<z.infer<typeof gatewaySchema>>({
    resolver: zodResolver(gatewaySchema),
    defaultValues: {
      keyId: "",
      keySecret: "",
    },
  })

  const userForm = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      fullname: "",
      email: "",
      role: "Branch Admin",
    },
  })

  // Save profile info
  function onProfileSubmit(values: z.infer<typeof profileSchema>) {
    setProfileSaving(true)
    setTimeout(() => {
      setProfileSaving(false)
      toast.success("Institute profile details updated successfully!")
    }, 1000)
  }

  // Configure payment gateway
  function onGatewaySubmit(values: z.infer<typeof gatewaySchema>) {
    if (activeGateway === "razorpay") {
      setRazorpayKeys({ keyId: values.keyId, keySecret: "••••••••••••••••" })
    } else {
      setStripeKeys({ keyId: values.keyId, keySecret: "••••••••••••••••" })
    }
    setIsGatewayDialogOpen(false)
    gatewayForm.reset()
    toast.success(`${activeGateway === "razorpay" ? "Razorpay" : "Stripe"} keys connected.`)
  }

  // Create admin user
  function onAdminSubmit(values: z.infer<typeof userSchema>) {
    setIsAdminSubmitting(true)
    setTimeout(() => {
      setAdminsList([...adminsList, values])
      setIsAdminSubmitting(false)
      setIsAdminDialogOpen(false)
      userForm.reset({
        fullname: "",
        email: "",
        role: "Branch Admin",
      })
      toast.success(`Admin user ${values.fullname} registered successfully.`)
    }, 1000)
  }

  // Remove admin user
  const deleteAdmin = (email: string) => {
    setAdminsList((prev) => prev.filter((a) => a.email !== email))
    toast.success("Admin access revoked.")
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Institute Settings</h2>
        <p className="text-muted-foreground">
          Manage your institute's global preferences, API integrations, payment credentials, and security roles.
        </p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto bg-muted/50 p-1 mb-6 border h-auto flex gap-1 rounded-lg">
          <TabsTrigger value="general" className="py-2.5 px-4 rounded-md text-xs font-semibold">
            <Building className="mr-2 h-4 w-4" /> General Profile
          </TabsTrigger>
          <TabsTrigger value="roles" className="py-2.5 px-4 rounded-md text-xs font-semibold">
            <ShieldCheck className="mr-2 h-4 w-4" /> Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="communications" className="py-2.5 px-4 rounded-md text-xs font-semibold">
            <Mail className="mr-2 h-4 w-4" /> SMTP & APIs
          </TabsTrigger>
          <TabsTrigger value="payment" className="py-2.5 px-4 rounded-md text-xs font-semibold">
            <CreditCard className="mr-2 h-4 w-4" /> Payment Gateways
          </TabsTrigger>
          <TabsTrigger value="users" className="py-2.5 px-4 rounded-md text-xs font-semibold">
            <Users className="mr-2 h-4 w-4" /> Admin Management
          </TabsTrigger>
        </TabsList>

        {/* General Profile Tab */}
        <TabsContent value="general">
          <Card className="shadow-xs border bg-card">
            <CardHeader>
              <CardTitle className="text-base font-bold">Institute Profile Details</CardTitle>
              <CardDescription className="text-xs">Update your global business identifiers and contacts.</CardDescription>
            </CardHeader>
            <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)}>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={profileForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-semibold">Institute Name</FormLabel>
                          <FormControl>
                            <Input disabled={profileSaving} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={profileForm.control}
                      name="regNo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-semibold">Registration Number</FormLabel>
                          <FormControl>
                            <Input disabled={profileSaving} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={profileForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-semibold">Primary Support Email</FormLabel>
                          <FormControl>
                            <Input disabled={profileSaving} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={profileForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-semibold">Contact Helpdesk</FormLabel>
                          <FormControl>
                            <Input disabled={profileSaving} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={profileForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-xs font-semibold">Physical Address</FormLabel>
                          <FormControl>
                            <Input disabled={profileSaving} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button type="submit" disabled={profileSaving}>
                    {profileSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Profile Settings
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
        </TabsContent>

        {/* Roles and Permissions Tab */}
        <TabsContent value="roles">
          <Card className="shadow-xs border bg-card">
            <CardHeader>
              <CardTitle className="text-base font-bold">Role-Based Access Control (RBAC)</CardTitle>
              <CardDescription className="text-xs">Configure access matrix rules for institute employees.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {rolesList.map((r, i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm text-foreground">{r.role}</p>
                        <Badge variant="secondary" className="text-[9px] px-1.5 py-0">Security Level: {r.level}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{r.desc}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      onClick={() => {
                        toast.success(`Permission matrix opened for role: ${r.role}`)
                      }}
                    >
                      Configure Matrix
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SMTP and APIs Tab */}
        <TabsContent value="communications">
          <Card className="shadow-xs border bg-card">
            <CardHeader>
              <CardTitle className="text-base font-bold">API & Integrations</CardTitle>
              <CardDescription className="text-xs">Manage SMTP servers, WhatsApp reminders, and biometric sync configurations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-4">
                  <Mail className="h-8 w-8 text-sky-500 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">SMTP Email Server</h4>
                    <p className="text-xs text-muted-foreground">For sending transactional student fee receipts and reports.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-semibold ${smtpConnected ? "text-emerald-600" : "text-muted-foreground"}`}>
                    {smtpConnected ? "Connected" : "Disabled"}
                  </span>
                  <Switch checked={smtpConnected} onCheckedChange={(val) => {
                    setSmtpConnected(val)
                    toast.success(`SMTP Email Integration ${val ? "Enabled" : "Disabled"}.`)
                  }} />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-4">
                  <MessageSquare className="h-8 w-8 text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">WhatsApp Cloud API</h4>
                    <p className="text-xs text-muted-foreground">For automated biometric entry notification logs and fee reminders.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-semibold ${whatsappConnected ? "text-emerald-600" : "text-muted-foreground"}`}>
                    {whatsappConnected ? "Connected" : "Disabled"}
                  </span>
                  <Switch checked={whatsappConnected} onCheckedChange={(val) => {
                    setWhatsappConnected(val)
                    toast.success(`WhatsApp API ${val ? "Enabled" : "Disabled"}.`)
                  }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Gateways Tab */}
        <TabsContent value="payment">
          <Card className="shadow-xs border bg-card">
            <CardHeader>
              <CardTitle className="text-base font-bold">Payment Gateway Credentials</CardTitle>
              <CardDescription className="text-xs">Setup API parameters to enable real-time student collections.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg flex justify-between items-center bg-muted/20 hover:bg-muted/30 transition-colors">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">Razorpay Checkout API</h4>
                  <p className="text-xs text-muted-foreground">Active ID: <code className="bg-muted px-1 py-0.5 rounded">{razorpayKeys.keyId || "Not Connected"}</code></p>
                </div>
                <Button
                  variant="outline"
                  className="text-xs"
                  onClick={() => {
                    setActiveGateway("razorpay")
                    setIsGatewayDialogOpen(true)
                  }}
                >
                  Configure API Keys
                </Button>
              </div>

              <div className="p-4 border rounded-lg flex justify-between items-center bg-muted/20 hover:bg-muted/30 transition-colors">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">Stripe Payments API</h4>
                  <p className="text-xs text-muted-foreground">Active ID: <code className="bg-muted px-1 py-0.5 rounded">{stripeKeys.keyId || "Not Connected"}</code></p>
                </div>
                <Button
                  variant="outline"
                  className="text-xs"
                  onClick={() => {
                    setActiveGateway("stripe")
                    setIsGatewayDialogOpen(true)
                  }}
                >
                  Configure API Keys
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payment gateway Dialog configuration */}
          <Dialog open={isGatewayDialogOpen} onOpenChange={setIsGatewayDialogOpen}>
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Configure {activeGateway === "razorpay" ? "Razorpay" : "Stripe"} API Keys</DialogTitle>
                <DialogDescription>
                  Enter live production credentials to allow student card processing.
                </DialogDescription>
              </DialogHeader>
              <Form {...gatewayForm}>
                <form onSubmit={gatewayForm.handleSubmit(onGatewaySubmit)} className="space-y-4 py-2">
                  <FormField
                    control={gatewayForm.control}
                    name="keyId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client API Key ID</FormLabel>
                        <FormControl>
                          <Input placeholder="rzp_live_..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={gatewayForm.control}
                    name="keySecret"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>API Secret Key Token</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter className="pt-2">
                    <Button type="submit">Verify & Save</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users">
          <Card className="shadow-xs border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b">
              <div>
                <CardTitle className="text-base font-bold">Administrators & Staff Ledger</CardTitle>
                <CardDescription className="text-xs">Manage active administrative access accounts.</CardDescription>
              </div>
              <Dialog open={isAdminDialogOpen} onOpenChange={setIsAdminDialogOpen}>
                <DialogTrigger render={
                  <Button size="sm" className="text-xs">
                    <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Admin
                  </Button>
                } />
                <DialogContent className="sm:max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle>Create Administrator Account</DialogTitle>
                    <DialogDescription>
                      Assign security roles to institute operators or advisors.
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...userForm}>
                    <form onSubmit={userForm.handleSubmit(onAdminSubmit)} className="space-y-4 py-2">
                      <FormField
                        control={userForm.control}
                        name="fullname"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Suresh Pillai" disabled={isAdminSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={userForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="suresh@educore.edu" disabled={isAdminSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={userForm.control}
                        name="role"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assigned Security Role</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isAdminSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Super Admin">Super Admin</SelectItem>
                                <SelectItem value="Branch Admin">Branch Admin</SelectItem>
                                <SelectItem value="Accountant">Accountant</SelectItem>
                                <SelectItem value="Counselor">Counselor Advisor</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <DialogFooter className="pt-2">
                        <Button type="submit" disabled={isAdminSubmitting}>
                          {isAdminSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Register Account
                        </Button>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Administrator Name</TableHead>
                    <TableHead>Email Ledger</TableHead>
                    <TableHead>Assigned Role</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminsList.map((admin) => (
                    <TableRow key={admin.email}>
                      <TableCell className="font-semibold text-xs">{admin.fullname}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{admin.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] px-2 py-0">
                          {admin.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          className="text-muted-foreground hover:text-rose-500"
                          onClick={() => deleteAdmin(admin.email)}
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
