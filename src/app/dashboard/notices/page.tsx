import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Megaphone, BellRing, Pin, Plus } from "lucide-react"

export default function NoticeBoardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Notice Board</h2>
          <p className="text-muted-foreground">
            Publish announcements for students, faculty, and parents.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Announcement
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="space-y-4">
            {[
              { title: "Mid-Term Examination Schedule Released", date: "Oct 10, 2026", target: "All Students", type: "Critical", pinned: true },
              { title: "Diwali Holidays Announcement", date: "Oct 05, 2026", target: "Everyone", type: "General", pinned: false },
              { title: "Faculty Meeting: Semester Planning", date: "Sep 28, 2026", target: "Faculty Only", type: "Internal", pinned: false },
              { title: "Fee Submission Deadline Reminder", date: "Sep 25, 2026", target: "Parents & Students", type: "Reminder", pinned: false },
            ].map((notice, i) => (
              <Card key={i} className={`relative overflow-hidden transition-all hover:shadow-md ${notice.pinned ? 'border-primary/50' : ''}`}>
                {notice.pinned && (
                  <div className="absolute top-0 right-0 p-2">
                    <Pin className="h-4 w-4 text-primary fill-primary" />
                  </div>
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={notice.type === "Critical" ? "destructive" : notice.type === "General" ? "default" : "secondary"} className="text-[10px]">
                      {notice.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{notice.target}</span>
                  </div>
                  <CardTitle className="text-lg">{notice.title}</CardTitle>
                  <CardDescription>Published on {notice.date}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                  </p>
                  <div className="mt-4 flex justify-end">
                    <Button variant="ghost" size="sm">Read More</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BellRing className="h-4 w-4" /> Notification Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm">Total Sent (This Month)</span>
                <span className="font-bold">124</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm">Average Read Rate</span>
                <span className="font-bold text-green-600">68%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Active Campaigns</span>
                <span className="font-bold">3</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
