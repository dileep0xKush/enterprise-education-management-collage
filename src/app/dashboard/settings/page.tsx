"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Settings2, Building, ShieldCheck, Mail, MessageSquare, CreditCard, Users } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Institute Settings</h2>
        <p className="text-muted-foreground">
          Manage your institute's global preferences, integrations, and security.
        </p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto bg-muted/50 p-1 mb-4 border h-auto">
          <TabsTrigger value="general" className="py-2"><Building className="mr-2 h-4 w-4" /> General</TabsTrigger>
          <TabsTrigger value="roles" className="py-2"><ShieldCheck className="mr-2 h-4 w-4" /> Roles & Permissions</TabsTrigger>
          <TabsTrigger value="communications" className="py-2"><Mail className="mr-2 h-4 w-4" /> Communications</TabsTrigger>
          <TabsTrigger value="payment" className="py-2"><CreditCard className="mr-2 h-4 w-4" /> Payment Gateways</TabsTrigger>
          <TabsTrigger value="users" className="py-2"><Users className="mr-2 h-4 w-4" /> User Management</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Institute Profile</CardTitle>
              <CardDescription>Update your institute name, logo, and primary contact details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Institute Name</Label>
                  <Input defaultValue="EduCore Institute of Technology" />
                </div>
                <div className="space-y-2">
                  <Label>Registration Number</Label>
                  <Input defaultValue="REG-2023-99812" />
                </div>
                <div className="space-y-2">
                  <Label>Primary Email</Label>
                  <Input defaultValue="admin@educore.edu" />
                </div>
                <div className="space-y-2">
                  <Label>Contact Number</Label>
                  <Input defaultValue="+91 1800-123-4567" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Address</Label>
                  <Input defaultValue="123 Tech Park, Silicon Avenue, Bangalore, 560001" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Role-Based Access Control (RBAC)</CardTitle>
              <CardDescription>Configure which roles have access to specific modules.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { role: "Branch Admin", desc: "Full access to specific branch data." },
                  { role: "Counselor", desc: "Access to Lead/CRM and Admissions only." },
                  { role: "Accountant", desc: "Access to Finance, Fees, and Ledger." },
                  { role: "Faculty", desc: "Access to Timetable, Attendance, and Exams." },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-semibold">{r.role}</p>
                      <p className="text-sm text-muted-foreground">{r.desc}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit Matrix</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications">
          <Card>
            <CardHeader>
              <CardTitle>API Integrations</CardTitle>
              <CardDescription>Configure SMTP, WhatsApp API, and SMS Gateways.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Mail className="h-8 w-8 text-blue-500" />
                  <div>
                    <h4 className="font-medium">SMTP Email Server</h4>
                    <p className="text-sm text-muted-foreground">For transactional emails and reports.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-green-600 font-medium">Connected</span>
                  <Switch defaultChecked />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <MessageSquare className="h-8 w-8 text-green-500" />
                  <div>
                    <h4 className="font-medium">WhatsApp Cloud API</h4>
                    <p className="text-sm text-muted-foreground">For automated fee reminders and notices.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm">Configure</Button>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
           <Card>
            <CardHeader>
              <CardTitle>Payment Gateways</CardTitle>
              <CardDescription>Setup Razorpay or Stripe for online fee collections.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-4 border rounded-lg flex justify-between items-center bg-muted/20">
                 <div>
                   <h4 className="font-bold">Razorpay</h4>
                   <p className="text-sm text-muted-foreground">Primary gateway for India (UPI, Cards, NetBanking)</p>
                 </div>
                 <Button variant="outline">Manage Keys</Button>
               </div>
               <div className="p-4 border rounded-lg flex justify-between items-center bg-muted/20">
                 <div>
                   <h4 className="font-bold">Stripe</h4>
                   <p className="text-sm text-muted-foreground">International Payments</p>
                 </div>
                 <Button variant="outline">Connect</Button>
               </div>
            </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
