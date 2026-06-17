"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, TrendingUp, Filter } from "lucide-react"

export default function AdmissionDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Admissions Dashboard</h2>
          <p className="text-muted-foreground">
            Overview of admission pipelines, conversion rates, and recent enrollments.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter Year
          </Button>
          <Button onClick={() => window.location.href='/dashboard/admission/forms'}>
            New Admission
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Inquiries (YTD)</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,521</div>
            <p className="text-xs text-muted-foreground">+24% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Admissions Confirmed</CardTitle>
            <FileText className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,840</div>
            <p className="text-xs text-muted-foreground">40.7% Conversion Rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Forms</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">245</div>
            <p className="text-xs text-muted-foreground">Awaiting document verification</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
            <CardDescription>Navigate to specific admission modules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start h-12 text-base" onClick={() => window.location.href='/dashboard/admission/pipeline'}>
              <Users className="mr-3 h-5 w-5" /> Lead Management Pipeline
            </Button>
            <Button variant="outline" className="w-full justify-start h-12 text-base" onClick={() => window.location.href='/dashboard/admission/forms'}>
              <FileText className="mr-3 h-5 w-5" /> Admission Form Wizard
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
             <CardTitle>Recent Enrollments</CardTitle>
             <CardDescription>Latest students who completed the admission process.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {[
                 { name: "Suresh Gupta", course: "B.Tech CS", date: "Today" },
                 { name: "Priya Sharma", course: "MBA", date: "Yesterday" },
                 { name: "Arjun Reddy", course: "BCA", date: "2 days ago" }
               ].map((enroll, idx) => (
                 <div key={idx} className="flex justify-between items-center border-b pb-2 last:border-0">
                    <div>
                      <p className="font-medium text-sm">{enroll.name}</p>
                      <p className="text-xs text-muted-foreground">{enroll.course}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{enroll.date}</span>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
