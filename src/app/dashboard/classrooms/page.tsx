import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DoorOpen, Monitor, Users, CheckCircle2 } from "lucide-react"

export default function ClassroomsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Classrooms & Room Allocation</h2>
        <p className="text-muted-foreground">Manage institute resources, lecture halls, and lab availability status.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
         <Card>
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium">Total Classrooms</CardTitle>
             <DoorOpen className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">12 Rooms</div>
             <p className="text-xs text-muted-foreground">8 Lecture Halls • 4 Labs</p>
           </CardContent>
         </Card>
         <Card>
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium">Computer Lab Capacity</CardTitle>
             <Monitor className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">160 Seats</div>
             <p className="text-xs text-muted-foreground">Across 4 specialized computer labs</p>
           </CardContent>
         </Card>
         <Card>
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium">Current Utilization</CardTitle>
             <Users className="h-4 w-4 text-primary" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">68%</div>
             <p className="text-xs text-muted-foreground">Peak hours: 10:00 AM - 01:00 PM</p>
           </CardContent>
         </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Room Allocation Status</CardTitle>
          <CardDescription>Live availability tracker</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Current Allocation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: "Room 101", type: "Lecture Hall", capacity: 60, status: "Occupied", current: "B.Tech CS - Sem 3" },
                { name: "Room 102", type: "Lecture Hall", capacity: 40, status: "Available", current: "None" },
                { name: "Computer Lab 1", type: "Lab", capacity: 40, status: "Occupied", current: "Full Stack Lab" },
                { name: "Seminar Hall A", type: "Auditorium", capacity: 120, status: "Available", current: "None" }
              ].map((room, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-semibold">{room.name}</TableCell>
                  <TableCell>{room.type}</TableCell>
                  <TableCell>{room.capacity} seats</TableCell>
                  <TableCell>
                    <Badge variant={room.status === "Available" ? "default" : "secondary"}>{room.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{room.current}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
