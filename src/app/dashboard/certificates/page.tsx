"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, CreditCard, ShieldCheck, Printer } from "lucide-react"

export default function CertificatesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Certificates & ID Cards</h2>
        <p className="text-muted-foreground">Design templates, generate credentials, and verify issued student documents.</p>
      </div>

      <Tabs defaultValue="certificates" className="w-full">
        <TabsList className="bg-muted/50 border mb-4">
          <TabsTrigger value="certificates"><FileText className="mr-2 h-4 w-4" /> Certificates</TabsTrigger>
          <TabsTrigger value="idcards"><CreditCard className="mr-2 h-4 w-4" /> Student ID Cards</TabsTrigger>
        </TabsList>

        <TabsContent value="certificates" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
             <Card className="hover:border-primary transition-colors cursor-pointer">
               <CardHeader className="pb-2">
                 <CardTitle className="text-base">Course Completion Certificate</CardTitle>
                 <CardDescription>Default institutional layout</CardDescription>
               </CardHeader>
               <CardContent className="pt-2">
                 <Button className="w-full" variant="outline"><Printer className="mr-2 h-4 w-4" /> Preview Template</Button>
               </CardContent>
             </Card>
             <Card className="hover:border-primary transition-colors cursor-pointer">
               <CardHeader className="pb-2">
                 <CardTitle className="text-base">Merit & Excellence Award</CardTitle>
                 <CardDescription>For rank holders and exceptional performers</CardDescription>
               </CardHeader>
               <CardContent className="pt-2">
                 <Button className="w-full" variant="outline"><Printer className="mr-2 h-4 w-4" /> Preview Template</Button>
               </CardContent>
             </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Credential Logs</CardTitle>
              <CardDescription>Latest certificates signed and issued</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                 {[
                   { name: "Suresh Gupta", course: "B.Tech CS", certId: "CRT-2026-9912", status: "Issued" },
                   { name: "Neha Sharma", course: "MBA", certId: "CRT-2026-9905", status: "Pending Verification" }
                 ].map((cert, idx) => (
                   <div key={idx} className="flex justify-between items-center border-b pb-2 last:border-0">
                      <div>
                        <h4 className="font-semibold text-sm">{cert.name}</h4>
                        <p className="text-xs text-muted-foreground">{cert.course} • ID: {cert.certId}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={cert.status === "Issued" ? "default" : "secondary"}>{cert.status}</Badge>
                        <Button size="sm" variant="ghost">Download</Button>
                      </div>
                   </div>
                 ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="idcards" className="space-y-4">
          <Card className="max-w-md mx-auto border-2 shadow-lg">
             <CardHeader className="bg-primary text-primary-foreground p-6 flex flex-col items-center">
                <div className="h-20 w-20 rounded-full bg-background/20 flex items-center justify-center font-bold text-2xl border-2">
                  RA
                </div>
                <h3 className="text-xl font-bold mt-4">Rahul Agarwal</h3>
                <p className="text-xs opacity-80">B.Tech Computer Science</p>
             </CardHeader>
             <CardContent className="p-6 space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Roll Number</p>
                    <p className="font-medium">CS-2023-991</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Valid Till</p>
                    <p className="font-medium">June 2027</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Blood Group</p>
                    <p className="font-medium">O+ve</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Emergency Call</p>
                    <p className="font-medium">+91 9876543210</p>
                  </div>
                </div>
                <div className="pt-4 border-t flex flex-col items-center gap-2">
                   <div className="h-16 w-16 bg-muted flex items-center justify-center text-[10px] text-muted-foreground border">
                     QR CODE
                   </div>
                   <span className="text-[10px] text-muted-foreground">Scan to verify credentials</span>
                </div>
             </CardContent>
          </Card>
          <div className="flex justify-center pt-2">
             <Button><Printer className="mr-2 h-4 w-4" /> Print ID Cards (Bulk)</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
