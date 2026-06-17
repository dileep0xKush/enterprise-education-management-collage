"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, CalendarDays, Wallet, Bell, Award } from "lucide-react"

export default function ParentPortalDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Parent Portal</h2>
        <p className="text-muted-foreground">Monitor your child's academic progress, attendance, and fee statuses.</p>
      </div>

      <div className="bg-muted/30 p-4 border rounded-lg flex items-center gap-4">
         <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
           RA
         </div>
         <div>
           <h3 className="font-bold text-base">Rahul Agarwal (Child)</h3>
           <p className="text-xs text-muted-foreground">B.Tech Computer Science • Roll No: CS-2023-991</p>
         </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Child Attendance</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-green-600">Present (23/25 days)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Fee Outstanding</CardTitle>
            <Wallet className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹10,500</div>
            <p className="text-xs text-muted-foreground">Due Date: 30 Oct 2026</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Last Grade (Sem 3)</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">A Grade</div>
            <p className="text-xs text-muted-foreground">Top 15% of the class</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1 Alert</div>
            <p className="text-xs text-muted-foreground">Holiday announcement</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
         <Card>
            <CardHeader>
               <CardTitle>Fee Transaction History</CardTitle>
               <CardDescription>All fee payments made for this academic year</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
               {[
                 { desc: "Admission Fee (Installment 1)", date: "Aug 5, 2026", amount: "₹65,000", status: "Success" },
                 { desc: "Hostel Fee", date: "Sep 10, 2026", amount: "₹15,000", status: "Success" }
               ].map((txn, idx) => (
                 <div key={idx} className="flex justify-between items-center border-b pb-2 last:border-0">
                    <div>
                      <h4 className="font-semibold text-sm">{txn.desc}</h4>
                      <p className="text-xs text-muted-foreground">{txn.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{txn.amount}</p>
                      <Badge variant="default">{txn.status}</Badge>
                    </div>
                 </div>
               ))}
            </CardContent>
         </Card>

         <Card>
            <CardHeader>
               <CardTitle>Recent Messages & Alerts</CardTitle>
               <CardDescription>Direct announcements from faculty & admin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-3 border rounded-lg bg-amber-500/5 border-amber-500/20">
                  <h4 className="font-semibold text-sm flex items-center text-amber-600">
                    <Bell className="mr-2 h-4 w-4" /> Parent Teacher Meeting Scheduled
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Scheduled for Saturday, October 28th at 10:00 AM. Please join to discuss Sem 3 results.
                  </p>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  )
}
