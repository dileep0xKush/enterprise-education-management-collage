"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, GraduationCap, Wallet, FileText, Bell } from "lucide-react"

export default function StudentPortalDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Student Portal</h2>
        <p className="text-muted-foreground">Welcome back, Rahul! View your academic and financial status.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Attendance</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Good standing (Min. 75%)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">₹10,500</div>
            <p className="text-xs text-muted-foreground">Due Date: 30 Oct 2026</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">CGPA / Marks</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.4 / 10</div>
            <p className="text-xs text-muted-foreground">Semester 3 results</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Notices</CardTitle>
            <Bell className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2 New</div>
            <p className="text-xs text-muted-foreground">Unread announcements</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-muted/50 border mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="academic">Academic Schedule</TabsTrigger>
          <TabsTrigger value="exams">Exams & Results</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Classes Today</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { subject: "Data Structures", time: "09:00 AM - 10:30 AM", room: "Room 101", faculty: "Dr. Sharma" },
                { subject: "Database Management", time: "11:00 AM - 12:30 PM", room: "Lab 2", faculty: "Mr. Rajat" },
              ].map((cls, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 border rounded-lg bg-muted/20">
                  <div>
                    <h4 className="font-bold">{cls.subject}</h4>
                    <p className="text-xs text-muted-foreground">{cls.time} • {cls.room}</p>
                  </div>
                  <Badge variant="outline">{cls.faculty}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="academic">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Detailed course-wise attendance breakdown will render here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="exams">
          <Card>
            <CardHeader>
              <CardTitle>Exam Results & Hall Tickets</CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-muted-foreground">View grades, publish dates, and download hall tickets.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
