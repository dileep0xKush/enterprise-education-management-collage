import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Users, GraduationCap, Phone, Plus } from "lucide-react"

const branches = [
  { id: "BR-01", name: "Main Campus (HQ)", location: "Bangalore, KA", students: 5420, faculty: 145, status: "Active", head: "Dr. A. Kumar" },
  { id: "BR-02", name: "North Campus", location: "New Delhi, DL", students: 3200, faculty: 90, status: "Active", head: "Prof. S. Mehta" },
  { id: "BR-03", name: "West Zone Center", location: "Mumbai, MH", students: 2800, faculty: 75, status: "Active", head: "Dr. R. Desai" },
  { id: "BR-04", name: "South City Branch", location: "Chennai, TN", students: 1030, faculty: 32, status: "Setup Phase", head: "Pending" },
]

export default function BranchesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Branch Management</h2>
          <p className="text-muted-foreground">
            Manage your institution's multiple branches, capacities, and operations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Branch
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((branch, idx) => (
          <Card key={idx} className="relative overflow-hidden hover:border-primary/50 transition-colors">
             <div className="absolute top-0 w-full h-1 bg-primary/20" />
             <CardHeader className="pb-3">
               <div className="flex justify-between items-start mb-2">
                 <Badge variant={branch.status === "Active" ? "default" : "secondary"}>{branch.status}</Badge>
                 <span className="text-xs font-mono text-muted-foreground">{branch.id}</span>
               </div>
               <CardTitle className="text-xl flex items-center gap-2">
                 <Building className="h-5 w-5 text-primary" />
                 {branch.name}
               </CardTitle>
               <CardDescription className="flex items-center gap-1 mt-1">
                 <MapPin className="h-3 w-3" /> {branch.location}
               </CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="flex justify-between items-center text-sm border-t pt-4">
                 <div className="flex flex-col gap-1">
                   <span className="text-muted-foreground flex items-center gap-1"><Users className="h-3 w-3" /> Students</span>
                   <span className="font-bold">{branch.students.toLocaleString()}</span>
                 </div>
                 <div className="flex flex-col gap-1 text-right">
                   <span className="text-muted-foreground flex items-center gap-1 justify-end"><GraduationCap className="h-3 w-3" /> Faculty</span>
                   <span className="font-bold">{branch.faculty}</span>
                 </div>
               </div>
               <div className="flex items-center justify-between text-sm bg-muted/30 p-2 rounded-md">
                 <span className="text-muted-foreground">Branch Head:</span>
                 <span className="font-medium">{branch.head}</span>
               </div>
               <div className="flex gap-2 pt-2">
                 <Button variant="outline" className="w-full text-xs h-8">Manage Branch</Button>
                 <Button variant="secondary" size="icon" className="h-8 w-8 shrink-0"><Phone className="h-3 w-3" /></Button>
               </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
