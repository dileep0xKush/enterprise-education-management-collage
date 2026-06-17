"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Plus, MoreHorizontal, Calendar } from "lucide-react"

// Mock Data for Pipeline
const stages = [
  { id: "new", title: "New Inquiry", count: 12 },
  { id: "contacted", title: "Contacted", count: 8 },
  { id: "demo", title: "Demo Scheduled", count: 5 },
  { id: "pending", title: "Admission Pending", count: 3 },
]

const mockLeads = [
  { id: 1, name: "Arjun Mehta", course: "B.Tech CS", date: "Today", stage: "new", init: "AM" },
  { id: 2, name: "Sneha Patel", course: "MBA", date: "Yesterday", stage: "new", init: "SP" },
  { id: 3, name: "Vikram Singh", course: "BCA", date: "2 days ago", stage: "contacted", init: "VS" },
  { id: 4, name: "Pooja Das", course: "BBA", date: "Today", stage: "demo", init: "PD" },
  { id: 5, name: "Karan Johar", course: "B.Tech ME", date: "3 days ago", stage: "pending", init: "KJ" },
]

export default function AdmissionPipeline() {
  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Admission Pipeline</h2>
          <p className="text-muted-foreground">
            Manage student leads and track admission stages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Lead
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex h-full gap-4 min-w-max pb-4">
          {stages.map((stage) => (
            <div key={stage.id} className="flex flex-col w-80 bg-muted/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-semibold text-sm flex items-center">
                  {stage.title}
                  <Badge variant="secondary" className="ml-2 rounded-full px-2 py-0.5 text-xs">
                    {stage.count}
                  </Badge>
                </h3>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
              
              <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
                {mockLeads
                  .filter((lead) => lead.stage === stage.id)
                  .map((lead) => (
                    <Card key={lead.id} className="cursor-grab hover:border-primary/50 transition-colors shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                             <Avatar className="h-8 w-8">
                               <AvatarFallback className="text-[10px]">{lead.init}</AvatarFallback>
                             </Avatar>
                             <div>
                               <p className="text-sm font-semibold">{lead.name}</p>
                               <p className="text-xs text-muted-foreground">{lead.course}</p>
                             </div>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="mr-1 h-3 w-3" />
                            {lead.date}
                          </div>
                          <Badge variant="outline" className="text-[10px] font-normal px-1 py-0 shadow-none">
                            Warm
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <Button variant="ghost" className="w-full text-xs text-muted-foreground justify-start border-dashed border">
                    <Plus className="mr-2 h-3 w-3" /> Add Card
                  </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
