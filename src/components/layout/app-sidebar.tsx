"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  Command,
  Frame,
  LifeBuoy,
  Map,
  PieChart,
  Send,
  Settings2,
  SquareTerminal,
  Users,
  Building,
  GraduationCap,
  Calendar,
  Wallet,
  FileText
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const data = {
  user: {
    name: "Super Admin",
    email: "admin@educore.com",
    avatar: "/avatars/admin.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: PieChart,
      isActive: true,
    },
    {
      title: "Students",
      url: "/dashboard/students",
      icon: Users,
    },
    {
      title: "Admissions",
      url: "/dashboard/admission",
      icon: BookOpen,
    },
    {
      title: "Lead Pipeline",
      url: "/dashboard/admission/pipeline",
      icon: Users,
    },
    {
      title: "CRM Leads",
      url: "/dashboard/crm",
      icon: Users,
    },
    {
      title: "Faculty",
      url: "/dashboard/faculty",
      icon: GraduationCap,
    },
    {
      title: "Courses",
      url: "/dashboard/courses",
      icon: BookOpen,
    },
    {
      title: "Batches",
      url: "/dashboard/batches",
      icon: Users,
    },
    {
      title: "Timetable",
      url: "/dashboard/timetable",
      icon: Calendar,
    },
    {
      title: "Exams",
      url: "/dashboard/exams",
      icon: FileText,
    },
    {
      title: "Classrooms",
      url: "/dashboard/classrooms",
      icon: Building,
    },
    {
      title: "Placements",
      url: "/dashboard/placements",
      icon: Building,
    },
    {
      title: "Notices",
      url: "/dashboard/notices",
      icon: FileText,
    },
    {
      title: "Credentials & IDs",
      url: "/dashboard/certificates",
      icon: FileText,
    },
    {
      title: "Attendance",
      url: "/dashboard/attendance",
      icon: Calendar,
    },
    {
      title: "Fees & Finance",
      url: "/dashboard/finance",
      icon: Wallet,
    },
    {
      title: "Student Ledger",
      url: "/dashboard/finance/ledger",
      icon: FileText,
    },
    {
      title: "Reports",
      url: "/dashboard/reports",
      icon: FileText,
    },
    {
      title: "Branches",
      url: "/dashboard/branches",
      icon: Building,
    },
    {
      title: "Audit Logs",
      url: "/dashboard/audit",
      icon: Settings2,
    },
    {
      title: "Student Portal (Mock)",
      url: "/dashboard/portal/student",
      icon: GraduationCap,
    },
    {
      title: "Faculty Portal (Mock)",
      url: "/dashboard/portal/faculty",
      icon: GraduationCap,
    },
    {
      title: "Parent Portal (Mock)",
      url: "/dashboard/portal/parent",
      icon: GraduationCap,
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings2,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                  <span className="truncate font-semibold">EduCore ERP</span>
                  <span className="truncate text-xs">Enterprise Edition</span>
                </div>
              </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2 mt-4 space-y-1">
          {data.navMain.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton render={<Link href={item.url} />} isActive={item.isActive} tooltip={item.title}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={
                <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-muted">
                    <span className="text-xs font-medium">SA</span>
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-semibold">{data.user.name}</span>
                    <span className="truncate text-xs">{data.user.email}</span>
                  </div>
                </SidebarMenuButton>
              } />
              <DropdownMenuContent className="w-56" align="end" side="right">
                <DropdownMenuItem onClick={() => {
                  document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"
                  document.cookie = "user-role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"
                  window.location.href = "/login"
                }}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
