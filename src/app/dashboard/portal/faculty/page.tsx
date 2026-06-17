"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Users, CalendarDays, BookOpen, Sparkles } from "lucide-react"

export default function FacultyPortalDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Faculty Portal</h2>
        <p className="text-muted-foreground">Welcome back, Dr. Sharma. Manage your batches and students.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Assigned Batches</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Across 2 courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">185</div>
            <p className="text-xs text-muted-foreground">Active enrollments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
            <CalendarDays className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2 Slots</div>
            <p className="text-xs text-muted-foreground">Next class at 09:00 AM</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="bg-muted/50 border mb-4">
          <TabsTrigger value="classes">Today's Schedule</TabsTrigger>
          <TabsTrigger value="results">Exam Mark Entry</TabsTrigger>
        </TabsList>
        <TabsContent value="classes">
          <Card>
            <CardHeader>
              <CardTitle>Schedule overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               {[
                 { batch: "B.Tech CS - Sem 3", subject: "Data Structures", time: "09:00 AM - 10:30 AM", room: "Room 101" },
                 { batch: "DS Bootcamp - Batch A", subject: "Machine Learning intro", time: "03:30 PM - 05:00 PM", room: "Room 304" }
               ].map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center p-3 border rounded-lg bg-muted/20">
                   <div>
                     <h4 className="font-bold">{item.subject}</h4>
                     <p className="text-sm text-muted-foreground">{item.batch} • {item.time} • {item.room}</p>
                   </div>
                   <Button size="sm">Mark Attendance</Button>
                 </div>
               ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Result Submission Workspace</CardTitle>
              <CardDescription>Select an exam and batch to submit grades.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">Mid-Term Sem 3</h4>
                  <p className="text-sm text-muted-foreground">Data Structures • B.Tech CS</p>
                </div>
                <Button variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Enter Marks</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
