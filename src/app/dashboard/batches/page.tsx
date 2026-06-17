import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, Filter, Plus, Search, CalendarDays } from "lucide-react"

const mockBatches = [
  { id: "B001", name: "CS-2023-Morning", course: "B.Tech Computer Science", faculty: "Dr. Sharma", timing: "09:00 AM - 12:00 PM", occupancy: "45/50", status: "Active" },
  { id: "B002", name: "MBA-2023-Evening", course: "MBA", faculty: "Prof. Gupta", timing: "04:00 PM - 07:00 PM", occupancy: "30/30", status: "Full" },
  { id: "B003", name: "BCA-2024-Weekend", course: "BCA", faculty: "Mr. Verma", timing: "10:00 AM - 04:00 PM", occupancy: "15/40", status: "Enrolling" },
  { id: "B004", name: "DS-AI-Bootcamp-1", course: "Data Science & AI", faculty: "Dr. AI", timing: "06:00 PM - 08:00 PM", occupancy: "25/25", status: "Full" },
]

export default function BatchesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Batch Management</h2>
          <p className="text-muted-foreground">
            Manage student batches, assign faculty, and configure timings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Batch
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search batches..."
            className="pl-8"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Batch Name</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Faculty</TableHead>
              <TableHead>Timing</TableHead>
              <TableHead>Occupancy</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockBatches.map((batch) => (
              <TableRow key={batch.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    {batch.name}
                  </div>
                </TableCell>
                <TableCell>{batch.course}</TableCell>
                <TableCell>{batch.faculty}</TableCell>
                <TableCell>{batch.timing}</TableCell>
                <TableCell>{batch.occupancy}</TableCell>
                <TableCell>
                  <Badge variant={batch.status === "Active" ? "default" : batch.status === "Full" ? "destructive" : "secondary"}>
                    {batch.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Manage</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
