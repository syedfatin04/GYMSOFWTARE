"use client"

import React, { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useGym } from "@/lib/gym-context"
import {
  SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter,
  SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu,
  SidebarMenuItem, SidebarMenuButton, SidebarMenuBadge, SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  LayoutDashboard, Users, CreditCard, Dumbbell, CalendarDays, Clock, Receipt,
  TrendingUp, TrendingDown, BarChart3, Bell, Package, Settings, LogOut,
  ChevronDown, DollarSign, FileText, Zap, Search, Sparkles, Target, Trophy,
  Shield,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { DashboardPage } from "@/components/pages/dashboard"
import { MembersPage } from "@/components/pages/members"
import { MembershipsPage } from "@/components/pages/memberships"
import { TrainersPage } from "@/components/pages/trainers"
import { ClassesPage } from "@/components/pages/classes"
import { AttendancePage } from "@/components/pages/attendance"
import { PaymentsPage } from "@/components/pages/payments"
import { IncomePage } from "@/components/pages/income"
import { ExpensesPage } from "@/components/pages/expenses"
import { ProfitLossPage } from "@/components/pages/profit-loss"
import { ReportsPage } from "@/components/pages/reports"
import { UsersPage } from "@/components/pages/users"
import { NotificationsPage } from "@/components/pages/notifications-page"
import { InventoryPage } from "@/components/pages/inventory"

// Role-based navigation configuration
const allNavItems = [
  { group: "Overview", items: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["owner", "admin", "receptionist"] },
  ]},
  { group: "Management", items: [
    { id: "members", label: "Members", icon: Users, roles: ["owner", "admin", "trainer", "receptionist"] },
    { id: "memberships", label: "Memberships", icon: CreditCard, roles: ["owner", "admin", "receptionist"] },
    { id: "trainers", label: "Trainers & Staff", icon: Dumbbell, roles: ["owner", "admin"] },
    { id: "classes", label: "Classes & Booking", icon: CalendarDays, roles: ["owner", "admin", "trainer", "receptionist"] },
    { id: "attendance", label: "Attendance", icon: Clock, roles: ["owner", "admin", "trainer", "receptionist"] },
    { id: "users", label: "Users", icon: Shield, roles: ["owner", "admin"] },
  ]},
  { group: "Finance", items: [
    { id: "payments", label: "Payments & Billing", icon: Receipt, roles: ["owner", "admin", "receptionist"] },
    { id: "income", label: "Income", icon: TrendingUp, roles: ["owner", "admin"] },
    { id: "expenses", label: "Expenses", icon: TrendingDown, roles: ["owner", "admin"] },
    { id: "profit-loss", label: "Profit & Loss", icon: DollarSign, roles: ["owner", "admin"] },
  ]},
  { group: "System", items: [
    { id: "reports", label: "Reports", icon: FileText, roles: ["owner", "admin", "trainer"] },
    { id: "notifications", label: "Notifications", icon: Bell, roles: ["owner", "admin", "trainer", "receptionist"] },
    { id: "inventory", label: "Inventory", icon: Package, roles: ["owner", "admin", "receptionist"] },
  ]},
]

// Function to filter navigation items based on user role
const getNavItemsForRole = (role: string) => {
  return allNavItems.map(group => ({
    ...group,
    items: group.items.filter(item => item.roles.includes(role))
  })).filter(group => group.items.length > 0)
}

const pageTitles: Record<string, string> = {
  dashboard: "Dashboard",
  members: "Members",
  memberships: "Memberships",
  trainers: "Trainers & Staff",
  classes: "Classes & Booking",
  attendance: "Attendance",
  users: "Users",
  payments: "Payments & Billing",
  income: "Income",
  expenses: "Expenses",
  "profit-loss": "Profit & Loss",
  reports: "Reports",
  notifications: "Notifications",
  inventory: "Inventory",
}

export function AppShell() {
  const { user, logout } = useAuth()
  const { notifications } = useGym()
  const [activePage, setActivePage] = useState("dashboard")
  const unreadCount = notifications.filter((n) => !n.read).length

  // Get navigation items based on user role
  const navItems = user ? getNavItemsForRole(user.role) : []

  // Redirect trainers to their first available page if they try to access dashboard
  React.useEffect(() => {
    if (user && user.role === "trainer" && activePage === "dashboard") {
      const firstAvailablePage = navItems[0]?.items[0]?.id
      if (firstAvailablePage) {
        setActivePage(firstAvailablePage)
      }
    }
  }, [user, activePage, navItems])

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <DashboardPage onNavigate={setActivePage} />
      case "members": return <MembersPage />
      case "memberships": return <MembershipsPage />
      case "trainers": return <TrainersPage />
      case "classes": return <ClassesPage />
      case "attendance": return <AttendancePage />
      case "users": return <UsersPage />
      case "payments": return <PaymentsPage />
      case "income": return <IncomePage />
      case "expenses": return <ExpensesPage />
      case "profit-loss": return <ProfitLossPage />
      case "reports": return <ReportsPage />
      case "notifications": return <NotificationsPage />
      case "inventory": return <InventoryPage />
      default: return <DashboardPage onNavigate={setActivePage} />
    }
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
        <SidebarHeader className="p-4 pb-3">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white font-bold text-sm shrink-0 shadow-2xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-bold text-sm bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight">Saqr Gym</span>
              <span className="text-[11px] text-gray-400">Management Suite</span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          {navItems.map((group, groupIndex) => (
            <SidebarGroup key={group.group} className="py-1">
              <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-gray-400 font-bold px-3 mb-2 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                {group.group}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item, itemIndex) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={activePage === item.id}
                        onClick={() => setActivePage(item.id)}
                        tooltip={item.label}
                        className={`transition-all duration-300 hover:scale-105 ${activePage === item.id
                          ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 font-bold border-0 hover:from-blue-600/30 hover:to-purple-600/30 shadow-lg"
                          : "text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 border-0 hover:shadow-md"
                        }`}
                        style={{animationDelay: `${(groupIndex * 4 + itemIndex) * 50}ms`}}
                      >
                        <item.icon className="w-4 h-4 transition-transform duration-300 group-hover/menu-button:scale-110" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                      {item.id === "notifications" && unreadCount > 0 && (
                        <SidebarMenuBadge>
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold">
                            {unreadCount}
                          </span>
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarFooter className="p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 w-full rounded-xl p-3 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 transition-all duration-300 text-left group">
                <Avatar className="w-9 h-9 ring-2 ring-gradient-to-r from-blue-500 to-purple-500 group-hover:scale-110 transition-transform duration-300">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs font-bold">
                    {user?.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                  <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                  <p className="text-[11px] text-gray-400 capitalize">{user?.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 group-data-[collapsible=icon]:hidden group-hover:translate-y-1 transition-transform duration-300" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-56 bg-gray-800 border-gray-700">
              <DropdownMenuItem disabled>
                <span className="text-xs text-gray-400">{user?.email}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem onClick={() => setActivePage("settings")} className="text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
                <Settings className="w-4 h-4 mr-2" /> Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={logout} className="text-red-400 hover:text-red-300 hover:bg-red-900/20 focus:text-red-300 transition-colors">
                <LogOut className="w-4 h-4 mr-2" /> Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-gradient-to-r from-gray-50 to-gray-100 backdrop-blur-md px-6">
          <SidebarTrigger className="text-gray-600 hover:text-gray-800 transition-colors" />
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <h2 className="text-base font-bold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              {pageTitles[activePage] || "Dashboard"}
            </h2>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Search anything..."
                className="pl-9 w-64 h-9 text-sm bg-white/80 backdrop-blur-sm border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-gray-600 hover:text-gray-800 transition-colors hover:bg-gray-100"
              onClick={() => setActivePage("notifications")}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
            <Avatar className="w-9 h-9 cursor-pointer ring-2 ring-gradient-to-r from-blue-500 to-purple-500 hover:scale-110 transition-transform" onClick={() => setActivePage("settings")}>
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs font-bold">
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6 bg-background">
          {renderPage()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
