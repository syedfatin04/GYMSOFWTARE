"use client"

import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Users, UserPlus, DollarSign, TrendingUp, Activity, Dumbbell, ArrowUpRight, ArrowDownRight,
  AlertTriangle, Clock, CalendarDays, CreditCard, ChevronRight, Sparkles, Target, Zap, Trophy,
} from "lucide-react"
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend,
} from "recharts"
import { monthlyData, membershipDistribution } from "@/lib/mock-data"

interface DashboardPageProps {
  onNavigate: (page: string) => void
}

const kpiCards = [
  { label: "Total Members", key: "totalMembers", icon: Users, color: "#4F6AFF", bgColor: "bg-[#4F6AFF]/10", kpiClass: "kpi-blue", trend: "+12%", up: true },
  { label: "Active Members", key: "activeMembers", icon: Activity, color: "#10B981", bgColor: "bg-emerald-500/10", kpiClass: "kpi-emerald", trend: "+8%", up: true },
  { label: "New This Month", key: "newMembers", icon: UserPlus, color: "#F59E0B", bgColor: "bg-amber-500/10", kpiClass: "kpi-amber", trend: "+14", up: true },
  { label: "Monthly Revenue", key: "revenue", icon: DollarSign, color: "#4F6AFF", bgColor: "bg-[#4F6AFF]/10", kpiClass: "kpi-blue", trend: "+18%", up: true, isCurrency: true },
  { label: "Total Expenses", key: "expenses", icon: TrendingUp, color: "#F43F5E", bgColor: "bg-rose-500/10", kpiClass: "kpi-rose", trend: "-5%", up: false, isCurrency: true },
  { label: "Net Profit", key: "profit", icon: DollarSign, color: "#10B981", bgColor: "bg-emerald-500/10", kpiClass: "kpi-emerald", trend: "+22%", up: true, isCurrency: true },
  { label: "Attendance Rate", key: "attendanceRate", icon: Activity, color: "#8B5CF6", bgColor: "bg-violet-500/10", kpiClass: "kpi-violet", trend: "+3%", up: true, isPercent: true },
  { label: "Trainer Utilization", key: "trainerUtil", icon: Dumbbell, color: "#06B6D4", bgColor: "bg-cyan-500/10", kpiClass: "kpi-cyan", trend: "+5%", up: true, isPercent: true },
]

const DONUT_COLORS = ["#4F6AFF", "#10B981", "#F59E0B", "#8B5CF6", "#F43F5E"]

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { members, income, expenses, invoices, classes, attendance, notifications } = useGym()

  const totalMembers = members.length
  const activeMembers = members.filter((m) => m.status === "active").length
  const newMembers = members.filter((m) => {
    const d = new Date(m.joinDate)
    return d.getMonth() === 0 && d.getFullYear() === 2026
  }).length
  const totalRevenue = income.reduce((s, i) => s + i.amount, 0)
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0)
  const netProfit = totalRevenue - totalExpenses

  // Expiring memberships (within 30 days)
  const now = new Date("2026-02-06")
  const soonExpiring = members
    .filter((m) => {
      const exp = new Date(m.expiryDate)
      const diffDays = (exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      return diffDays > 0 && diffDays <= 30 && m.status === "active"
    })
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime())

  // Overdue payments
  const overdueInvoices = invoices.filter((i) => i.status === "overdue")
  const pendingInvoices = invoices.filter((i) => i.status === "pending")

  // Today's attendance
  const todayAttendance = attendance.filter((a) => a.date === "2026-02-06")
  const checkedInNow = todayAttendance.filter((a) => !a.checkOut)

  // Upcoming classes today
  const todayClasses = classes.filter((c) => c.day === "Friday").slice(0, 4)

  const values: Record<string, number> = {
    totalMembers,
    activeMembers,
    newMembers,
    revenue: totalRevenue,
    expenses: totalExpenses,
    profit: netProfit,
    attendanceRate: 87,
    trainerUtil: 92,
  }

  const fmt = (val: number, isCurrency?: boolean, isPercent?: boolean) => {
    if (isPercent) return `${val}%`
    if (isCurrency) return `AED ${val.toLocaleString()}`
    return val.toLocaleString()
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Gym Dashboard
            </h1>
          </div>
          <p className="text-blue-100">Complete overview of your gym performance and metrics</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20"></div>
      </div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, i) => (
          <Card
            key={kpi.key}
            className={`relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer animate-slide-up hover:scale-105 ${kpi.kpiClass}`}
            style={{ animationDelay: `${i * 100}ms` }}
            onClick={() => {
              if (kpi.key === "totalMembers" || kpi.key === "activeMembers") onNavigate("members")
              else if (kpi.key === "revenue") onNavigate("income")
              else if (kpi.key === "expenses") onNavigate("expenses")
              else if (kpi.key === "profit") onNavigate("profit-loss")
            }}
          >
            <CardContent className="p-5 relative z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start justify-between relative z-10">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-gray-600">{kpi.label}</span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent" style={{ animationDelay: `${i * 70 + 200}ms` }}>
                    {fmt(values[kpi.key], kpi.isCurrency, kpi.isPercent)}
                  </span>
                </div>
                <div className={`flex items-center justify-center w-12 h-12 rounded-xl shadow-lg ${kpi.bgColor}`} style={{ animationDelay: `${i * 70 + 300}ms` }}>
                  <kpi.icon className="w-6 h-6" style={{ color: kpi.color }} />
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 relative z-10">
                {kpi.up ? (
                  <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-rose-500" />
                )}
                <span className={`text-xs font-bold ${kpi.up ? "text-emerald-600" : "text-rose-500"}`}>{kpi.trend}</span>
                <span className="text-xs text-gray-500">vs last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alert Cards Row: Expiring Memberships + Overdue Payments + Today's Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Expiring Memberships */}
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{ animationDelay: "900ms" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-orange-400/10"></div>
          <CardHeader className="pb-3 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-sm font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Expiring Soon</CardTitle>
              </div>
              <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg font-bold">{soonExpiring.length}</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5 pt-0 relative z-10">
            {soonExpiring.length === 0 ? (
              <p className="text-sm text-amber-700 font-medium">No memberships expiring within 30 days.</p>
            ) : (
              soonExpiring.slice(0, 4).map((m, index) => {
                const daysLeft = Math.ceil((new Date(m.expiryDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-white transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${1000 + index * 100}ms`}}>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-500 text-white text-sm font-bold">
                        {m.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800 truncate">{m.name}</p>
                      <p className="text-xs text-gray-600">{m.plan}</p>
                    </div>
                    <Badge className={`border-0 text-xs font-bold shadow-md ${daysLeft <= 7 ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" : "bg-gradient-to-r from-amber-500 to-orange-500 text-white"}`}>
                      {daysLeft}d left
                    </Badge>
                  </div>
                )
              })
            )}
            {soonExpiring.length > 4 && (
              <Button variant="ghost" size="sm" className="text-xs text-amber-600 font-bold justify-start hover:bg-amber-100 transition-colors" onClick={() => onNavigate("members")}>
                View all {soonExpiring.length} expiring <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Overdue Payments */}
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-rose-50 to-red-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{ animationDelay: "1000ms" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-rose-400/10 to-red-400/10"></div>
          <CardHeader className="pb-3 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center shadow-lg">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-sm font-bold bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">Payment Alerts</CardTitle>
              </div>
              <Badge className="bg-gradient-to-r from-rose-500 to-red-500 text-white border-0 shadow-lg font-bold">{overdueInvoices.length + pendingInvoices.length}</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5 pt-0 relative z-10">
            {overdueInvoices.slice(0, 2).map((inv, index) => (
              <div key={inv.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-white transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${1100 + index * 100}ms`}}>
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-rose-500 to-red-500"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800 truncate">{inv.memberName}</p>
                  <p className="text-xs text-gray-600">{inv.description}</p>
                </div>
                <span className="text-sm font-bold bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">AED {inv.amount}</span>
              </div>
            ))}
            {pendingInvoices.slice(0, 2).map((inv, index) => (
              <div key={inv.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-white transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${1200 + index * 100}ms`}}>
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800 truncate">{inv.memberName}</p>
                  <p className="text-xs text-gray-600">{inv.description}</p>
                </div>
                <span className="text-sm font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">AED {inv.amount}</span>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="text-xs text-rose-600 font-bold justify-start hover:bg-rose-100 transition-colors" onClick={() => onNavigate("payments")}>
              View all invoices <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </CardContent>
        </Card>

        {/* Today's Activity */}
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{ animationDelay: "1100ms" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10"></div>
          <CardHeader className="pb-3 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Today's Activity</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0 relative z-10">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 text-center hover:scale-105 transition-transform animate-slide-up" style={{animationDelay: "1200ms"}}>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{todayAttendance.length}</p>
                <p className="text-xs text-gray-600 font-semibold mt-1">Check-ins</p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-green-500/10 text-center hover:scale-105 transition-transform animate-slide-up" style={{animationDelay: "1300ms"}}>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">{checkedInNow.length}</p>
                <p className="text-xs text-gray-600 font-semibold mt-1">Currently In</p>
              </div>
            </div>
            {todayAttendance.slice(0, 3).map((a, index) => (
              <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-white transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${1400 + index * 100}ms`}}>
                <div className={`w-3 h-3 rounded-full ${a.checkOut ? "bg-gray-400" : "bg-gradient-to-r from-emerald-500 to-green-500"}`} />
                <span className="font-bold text-gray-800">{a.memberName}</span>
                <span className="text-gray-600 ml-auto text-xs font-medium">{a.checkIn}{a.checkOut ? ` - ${a.checkOut}` : " (In)"}</span>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="text-xs text-blue-600 font-bold justify-start hover:bg-blue-100 transition-colors" onClick={() => onNavigate("attendance")}>
              View attendance <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "500ms" }}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground">Revenue vs Expenses</CardTitle>
              <Badge variant="secondary" className="text-xs">Last 8 months</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,90%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,90%)", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", fontSize: 12 }}
                  formatter={(value: number) => [`AED ${value.toLocaleString()}`, ""]}
                />
                <Bar dataKey="revenue" fill="#4F6AFF" radius={[6, 6, 0, 0]} name="Revenue" />
                <Bar dataKey="expenses" fill="#F43F5E" radius={[6, 6, 0, 0]} name="Expenses" opacity={0.7} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground">Net Profit Trend</CardTitle>
              <Badge variant="secondary" className="text-xs">Monthly</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyData.map((d) => ({ ...d, profit: d.revenue - d.expenses }))}>
                <defs>
                  <linearGradient id="profitGradNew" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,90%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,90%)", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", fontSize: 12 }}
                  formatter={(value: number) => [`AED ${value.toLocaleString()}`, "Profit"]}
                />
                <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2.5} fill="url(#profitGradNew)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Member Growth + Upcoming Classes + Membership Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "700ms" }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Member Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="memberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F6AFF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#4F6AFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,90%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,90%)", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", fontSize: 12 }} />
                <Area type="monotone" dataKey="members" stroke="#4F6AFF" strokeWidth={2.5} fill="url(#memberGrad)" name="Members" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "800ms" }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground">Upcoming Classes</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-[#4F6AFF] h-7" onClick={() => onNavigate("classes")}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5 pt-0">
            {todayClasses.length === 0 ? (
              <p className="text-sm text-muted-foreground">No classes scheduled for today.</p>
            ) : (
              todayClasses.map((cls) => (
                <div key={cls.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="w-1 h-10 rounded-full" style={{ backgroundColor: cls.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{cls.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      <span>{cls.time}</span>
                      <span>-</span>
                      <span>{cls.trainerName}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-foreground">{cls.enrolled}/{cls.capacity}</p>
                    <Progress value={(cls.enrolled / cls.capacity) * 100} className="h-1 w-14 mt-1" />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Membership Distribution */}
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "900ms" }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Membership Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={membershipDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {membershipDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={DONUT_COLORS[index % DONUT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,90%)", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", fontSize: 12 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Notifications + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "1000ms" }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground">Recent Alerts</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-[#4F6AFF] h-7" onClick={() => onNavigate("notifications")}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 pt-0">
            {notifications.filter((n) => !n.read).slice(0, 4).map((n) => {
              const typeColors: Record<string, { bg: string; text: string }> = {
                warning: { bg: "bg-amber-500/10", text: "text-amber-600" },
                error: { bg: "bg-rose-500/10", text: "text-rose-600" },
                success: { bg: "bg-emerald-500/10", text: "text-emerald-600" },
                info: { bg: "bg-[#4F6AFF]/10", text: "text-[#4F6AFF]" },
              }
              const colors = typeColors[n.type] || typeColors.info
              return (
                <div key={n.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${colors.bg === "bg-amber-500/10" ? "bg-amber-500" : colors.bg === "bg-rose-500/10" ? "bg-rose-500" : colors.bg === "bg-emerald-500/10" ? "bg-emerald-500" : "bg-[#4F6AFF]"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.message}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground whitespace-nowrap">{n.date}</span>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Attendance Line Chart */}
        <Card className="border shadow-sm animate-fade-in-up" style={{ animationDelay: "1100ms" }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Attendance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,90%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220,10%,44%)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,90%)", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", fontSize: 12 }} />
                <Line type="monotone" dataKey="attendance" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4, fill: "#F59E0B", stroke: "#fff", strokeWidth: 2 }} name="Check-ins" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
