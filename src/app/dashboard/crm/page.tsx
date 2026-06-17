import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BarChart, Users, PhoneCall, TrendingUp, Sparkles } from "lucide-react"

export default function CRMDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">CRM & Lead Analytics</h2>
          <p className="text-muted-foreground">Manage marketing campaigns, lead acquisitions, and counselor performance.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,240</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.4%</div>
            <p className="text-xs text-muted-foreground">Lead to Confirmed Admission</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Follow Ups</CardTitle>
            <PhoneCall className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85 Leads</div>
            <p className="text-xs text-muted-foreground">Scheduled for today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Top Source</CardTitle>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Google Ads</div>
            <p className="text-xs text-muted-foreground">42% of total inbound leads</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Lead Sources Breakdown</CardTitle>
            <CardDescription>Performance of marketing channels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { source: "Google Search (SEO)", leads: 420, percent: 34 },
              { source: "Walk-In Inquiries", leads: 310, percent: 25 },
              { source: "WhatsApp Marketing", leads: 220, percent: 18 },
              { source: "Social Media (Instagram/FB)", leads: 180, percent: 15 },
              { source: "Student Referrals", leads: 110, percent: 8 }
            ].map((src, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{src.source}</span>
                  <span className="text-muted-foreground">{src.leads} ({src.percent}%)</span>
                </div>
                <Progress value={src.percent} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Follow-Ups (Today)</CardTitle>
            <CardDescription>Assignments for counselors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Rahul Deshmukh", source: "Website", counselor: "Sarah K.", status: "Urgent" },
                { name: "Sneha Reddy", source: "Walk-In", counselor: "Sarah K.", status: "Medium" },
                { name: "Amit Trivedi", source: "WhatsApp", counselor: "John D.", status: "Low" }
              ].map((lead, idx) => (
                <div key={idx} className="flex justify-between items-center border-b pb-2 last:border-0">
                  <div>
                    <h4 className="font-semibold text-sm">{lead.name}</h4>
                    <p className="text-xs text-muted-foreground">Source: {lead.source} • Counselor: {lead.counselor}</p>
                  </div>
                  <Badge variant={lead.status === "Urgent" ? "destructive" : lead.status === "Medium" ? "default" : "secondary"}>
                    {lead.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
