import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { FileText, ShieldAlert, KeyRound, Settings } from "lucide-react"

export default function AuditLogsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">System Audit Logs</h2>
        <p className="text-muted-foreground">Track security events, login attempts, user actions, and system modifications.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
         <Card className="border-red-500/20 bg-red-500/5">
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium text-red-600">Failed Logins (24h)</CardTitle>
             <ShieldAlert className="h-4 w-4 text-red-500" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold text-red-600">4 Attempts</div>
             <p className="text-xs text-red-500/80">From blocked IP ranges</p>
           </CardContent>
         </Card>
         <Card>
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium">Critical Operations</CardTitle>
             <Settings className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">12 Events</div>
             <p className="text-xs text-muted-foreground">Role matrix modifications</p>
           </CardContent>
         </Card>
         <Card>
           <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-sm font-medium">Sessions Monitored</CardTitle>
             <KeyRound className="h-4 w-4 text-primary" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold">24 Active</div>
             <p className="text-xs text-muted-foreground">Distributed across 10 locations</p>
           </CardContent>
         </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Activity Timeline</CardTitle>
          <CardDescription>Real-time security auditing log</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User Account</TableHead>
                <TableHead>Action Logged</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Severity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { time: "2026-10-14 15:45:21", user: "admin@educore.edu", action: "SMTP Settings updated", ip: "192.168.1.5", level: "Medium" },
                { time: "2026-10-14 15:40:10", user: "accountant@educore.edu", action: "Fee transaction recorded (TXN-901)", ip: "192.168.1.12", level: "Low" },
                { time: "2026-10-14 14:22:15", user: "unknown", action: "Invalid Password Attempt (admin)", ip: "103.22.11.45", level: "High" },
                { time: "2026-10-14 12:10:05", user: "sarah.k@educore.edu", action: "Lead reassigned from Facebook Campaign", ip: "192.168.2.14", level: "Low" }
              ].map((log, idx) => (
                <TableRow key={idx}>
                  <TableCell className="text-xs font-mono text-muted-foreground">{log.time}</TableCell>
                  <TableCell className="font-medium">{log.user}</TableCell>
                  <TableCell>{log.action}</TableCell>
                  <TableCell className="text-xs font-mono">{log.ip}</TableCell>
                  <TableCell>
                    <Badge variant={log.level === "High" ? "destructive" : log.level === "Medium" ? "secondary" : "outline"}>
                      {log.level}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
