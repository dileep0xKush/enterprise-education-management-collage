import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Building2, GraduationCap, TrendingUp } from "lucide-react"

export default function PlacementsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Placement Cell</h2>
          <p className="text-muted-foreground">
            Manage company drives, job openings, and track student placements.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button>Add Company</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Partner Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">+5 new this year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Drives</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Currently hiring</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Students Placed</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">342</div>
            <p className="text-xs text-muted-foreground">85% placement rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Highest Package</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹24 LPA</div>
            <p className="text-xs text-muted-foreground">Avg: ₹6.5 LPA</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Placement Drives</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { company: "TechNova Solutions", role: "Software Engineer", package: "₹8-12 LPA", status: "Ongoing", applicants: 120 },
              { company: "Global FinServ", role: "Data Analyst", package: "₹6-9 LPA", status: "Upcoming", applicants: 45 },
              { company: "Apex Corp", role: "Marketing Executive", package: "₹5-7 LPA", status: "Completed", applicants: 80 },
            ].map((drive, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {drive.company[0]}
                  </div>
                  <div>
                    <h4 className="font-semibold">{drive.company}</h4>
                    <p className="text-sm text-muted-foreground">{drive.role} • {drive.package}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 mt-4 sm:mt-0">
                  <div className="text-center">
                    <p className="text-sm font-bold">{drive.applicants}</p>
                    <p className="text-xs text-muted-foreground">Applicants</p>
                  </div>
                  <Badge variant={drive.status === "Ongoing" ? "default" : drive.status === "Upcoming" ? "secondary" : "outline"}>
                    {drive.status}
                  </Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
