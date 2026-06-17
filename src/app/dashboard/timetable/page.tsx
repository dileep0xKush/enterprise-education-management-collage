"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar as CalendarIcon, Clock, MapPin, Users } from "lucide-react"

const mockSchedule = [
  { id: 1, time: "09:00 AM - 10:30 AM", course: "B.Tech CS - Sem 3", subject: "Data Structures", faculty: "Dr. Arvind Sharma", room: "Room 101" },
  { id: 2, time: "11:00 AM - 12:30 PM", course: "MBA - Sem 1", subject: "Managerial Economics", faculty: "Prof. Neha Gupta", room: "Hall A" },
  { id: 3, time: "01:30 PM - 03:00 PM", course: "BCA - Sem 5", subject: "Web Technologies", faculty: "Mr. Rajat Verma", room: "Lab 2" },
  { id: 4, time: "03:30 PM - 05:00 PM", course: "Data Science Bootcamp", subject: "Machine Learning intro", faculty: "Dr. Ananya", room: "Room 304" },
]

export default function TimetablePage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Timetable & Scheduling</h2>
          <p className="text-muted-foreground">
            Manage class schedules, room allocations, and faculty timetables.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select View" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Batches</SelectItem>
              <SelectItem value="faculty">My Schedule</SelectItem>
              <SelectItem value="rooms">Room Availability</SelectItem>
            </SelectContent>
          </Select>
          <Button>Add Class</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3 space-y-6">
          <Card>
            <CardContent className="p-3 flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Filter Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <label className="font-medium text-muted-foreground">By Course</label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="All Courses" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="btech">B.Tech</SelectItem>
                    <SelectItem value="mba">MBA</SelectItem>
                    <SelectItem value="bca">BCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 text-sm">
                <label className="font-medium text-muted-foreground">By Faculty</label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="All Faculty" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="f1">Dr. Arvind</SelectItem>
                    <SelectItem value="f2">Prof. Neha</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-8 lg:col-span-9">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
              <CardTitle className="text-lg">
                Schedule for {date ? date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : "Today"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex flex-col divide-y">
                {mockSchedule.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row p-4 gap-4 hover:bg-muted/30 transition-colors">
                    <div className="sm:w-48 shrink-0 flex items-start gap-2 pt-1 font-medium text-primary">
                      <Clock className="h-4 w-4 mt-0.5" />
                      {item.time}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div>
                        <h4 className="font-semibold text-lg">{item.subject}</h4>
                        <p className="text-sm text-muted-foreground">{item.course}</p>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {item.faculty}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {item.room}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-start">
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
