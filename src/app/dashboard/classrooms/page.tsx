"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import {
  DoorOpen,
  Monitor,
  Users,
  CheckCircle2,
  Plus,
  X,
  Loader2,
  Trash,
  Sliders,
  Settings,
} from "lucide-react"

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Schema for creating a classroom
const classroomSchema = z.object({
  name: z.string().min(3, { message: "Room name must be at least 3 characters." }),
  type: z.string().min(1, { message: "Please select room type." }),
  capacity: z.string().refine((val) => {
    const num = Number(val);
    return !isNaN(num) && num > 0;
  }, { message: "Capacity must be a positive number." }),
  status: z.string().min(1, { message: "Please select availability status." }),
  current: z.string().optional(),
})

const initialRooms = [
  { name: "Room 101", type: "Lecture Hall", capacity: 60, status: "Occupied", current: "B.Tech CS - Sem 3" },
  { name: "Room 102", type: "Lecture Hall", capacity: 40, status: "Available", current: "None" },
  { name: "Computer Lab 1", type: "Lab", capacity: 40, status: "Occupied", current: "Full Stack Lab" },
  { name: "Seminar Hall A", type: "Auditorium", capacity: 120, status: "Available", current: "None" },
  { name: "Physics Lab", type: "Lab", capacity: 35, status: "Available", current: "None" },
]

type RoomType = typeof initialRooms[0];

export default function ClassroomsPage() {
  const [rooms, setRooms] = React.useState<RoomType[]>(initialRooms)
  const [selectedRoom, setSelectedRoom] = React.useState<RoomType | null>(initialRooms[0])
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof classroomSchema>>({
    resolver: zodResolver(classroomSchema),
    defaultValues: {
      name: "",
      type: "Lecture Hall",
      capacity: "40",
      status: "Available",
      current: "None",
    },
  })

  // Aggregate stats
  const stats = React.useMemo(() => {
    const totalRooms = rooms.length
    const labsCount = rooms.filter((r) => r.type === "Lab").length
    const occupiedCount = rooms.filter((r) => r.status === "Occupied").length
    const utilization = totalRooms > 0 ? Math.round((occupiedCount / totalRooms) * 100) : 0
    return { totalRooms, labsCount, utilization }
  }, [rooms])

  // Submit callback
  function onSubmit(values: z.infer<typeof classroomSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      const newRoom: RoomType = {
        name: values.name,
        type: values.type,
        capacity: Number(values.capacity),
        status: values.status,
        current: values.current || "None",
      }

      setRooms([...rooms, newRoom])
      setSelectedRoom(newRoom)
      setIsSubmitting(false)
      setIsDialogOpen(false)
      form.reset({
        name: "",
        type: "Lecture Hall",
        capacity: "40",
        status: "Available",
        current: "None",
      })
      toast.success("Room registered successfully!")
    }, 1000)
  }

  // Remove room
  const deleteRoom = (name: string) => {
    setRooms((prev) => prev.filter((r) => r.name !== name))
    if (selectedRoom?.name === name) {
      setSelectedRoom(null)
    }
    toast.success("Room allocation schedule removed.")
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Classrooms List Grid */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Classrooms & Room Allocation</h2>
            <p className="text-muted-foreground">Manage institute resources, lecture halls, and lab availability status.</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Create Room Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Add Room
                </Button>
              } />
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Register Classroom / Lab</DialogTitle>
                  <DialogDescription>
                    Add a new learning hall or laboratory resource to the system.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Room Identifier Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Room 204 or Computer Lab 3" disabled={isSubmitting} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Room Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Lecture Hall">Lecture Hall</SelectItem>
                                <SelectItem value="Lab">Laboratory</SelectItem>
                                <SelectItem value="Auditorium">Auditorium</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Seating Capacity</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="60" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Availability Status</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Available">Available</SelectItem>
                                <SelectItem value="Occupied">Occupied</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="current"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Class Allocation</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. BCA Sem 3 or None" disabled={isSubmitting} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <DialogFooter className="pt-4">
                      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                        {isSubmitting && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Configure Room
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Live Utilization Metrics cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Classrooms
              </CardTitle>
              <DoorOpen className="h-4 w-4 text-sky-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRooms} Rooms</div>
              <p className="text-xs text-muted-foreground">{stats.labsCount} specialized laboratories</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Utilization Rate
              </CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.utilization}%</div>
              <p className="text-xs text-muted-foreground">Active during standard lecture hours</p>
            </CardContent>
          </Card>
          <Card className="border border-sky-100 dark:border-sky-950/20 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Operational Status
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">100% Operational</div>
              <p className="text-xs text-muted-foreground">Zero rooms under maintenance</p>
            </CardContent>
          </Card>
        </div>

        {/* Room Table list */}
        <Card className="shadow-xs border bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Room Allocation Status</CardTitle>
            <CardDescription className="text-xs">Live availability tracker</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Current Allocation</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rooms.map((room) => (
                  <TableRow
                    key={room.name}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedRoom?.name === room.name ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedRoom(room)}
                  >
                    <TableCell className="font-semibold">{room.name}</TableCell>
                    <TableCell>{room.type}</TableCell>
                    <TableCell>{room.capacity} seats</TableCell>
                    <TableCell>
                      <Badge variant={room.status === "Available" ? "default" : "secondary"}>
                        {room.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{room.current}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedRoom(room)
                        }}
                      >
                        Inspect
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Side Inspector Panel */}
      {selectedRoom && (
        <Card className="w-full lg:w-96 shrink-0 border/80 shadow-xs self-start lg:sticky lg:top-6">
          <CardHeader className="relative pb-4">
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-4 right-4"
              onClick={() => setSelectedRoom(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 px-2 py-0.5 rounded-full border border-sky-100 dark:border-sky-950/30">
                {selectedRoom.type}
              </span>
              <CardTitle className="text-lg font-bold mt-3 leading-tight">{selectedRoom.name}</CardTitle>
              <CardDescription className="text-xs mt-1">
                Room Seating capacity: {selectedRoom.capacity} seats
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm pt-0">
            {/* Status overview */}
            <div className="border-t border-border/40 pt-4 space-y-3">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                Status Settings
              </h4>
              <div className="flex gap-2">
                <Button
                  variant={selectedRoom.status === "Available" ? "default" : "outline"}
                  size="xs"
                  className="w-full text-xs"
                  onClick={() => {
                    const updated = rooms.map((r) =>
                      r.name === selectedRoom.name ? { ...r, status: "Available", current: "None" } : r
                    )
                    setRooms(updated)
                    setSelectedRoom({ ...selectedRoom, status: "Available", current: "None" })
                    toast.success("Room marked as Available.")
                  }}
                >
                  Mark Available
                </Button>
                <Button
                  variant={selectedRoom.status === "Occupied" ? "secondary" : "outline"}
                  size="xs"
                  className="w-full text-xs"
                  onClick={() => {
                    const updated = rooms.map((r) =>
                      r.name === selectedRoom.name ? { ...r, status: "Occupied", current: "Active Class" } : r
                    )
                    setRooms(updated)
                    setSelectedRoom({ ...selectedRoom, status: "Occupied", current: "Active Class" })
                    toast.success("Room marked as Occupied.")
                  }}
                >
                  Mark Occupied
                </Button>
              </div>
            </div>

            {/* Current Schedule Info */}
            <div className="border-t border-border/40 pt-4 space-y-2.5 text-xs text-muted-foreground">
              <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                Current Allocation Details
              </h4>
              <div className="p-3 rounded-lg border bg-muted/20 text-foreground">
                {selectedRoom.status === "Occupied" ? (
                  <p>Allocated Cohort: <strong className="text-sky-600 dark:text-sky-400">{selectedRoom.current}</strong></p>
                ) : (
                  <p>Room is empty and ready for immediate allocation.</p>
                )}
              </div>
            </div>

            {/* Delete configuration option */}
            <div className="border-t border-border/40 pt-4 flex gap-2">
              <Button
                variant="destructive"
                className="w-full text-xs"
                onClick={() => deleteRoom(selectedRoom.name)}
              >
                <Trash className="mr-1.5 h-3.5 w-3.5" /> Decommission Room
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
