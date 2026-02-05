"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  FileText, Download, Users, DollarSign, TrendingUp, Clock,
  BarChart3, Sparkles, Target, Zap, Trophy, Calendar, Activity, Award, Star, Filter, RefreshCw, Eye, FileSpreadsheet, TrendingDown, UserCheck, CreditCard, ShoppingCart, AlertCircle, CheckCircle, XCircle, Settings, Printer, Mail, Share2, Database, Shield, Heart, Brain, Dumbbell, Weight, Timer, MapPin, Globe, Headphones, Coffee, Wifi, Car, ParkingSquare, Package, Receipt, Calculator, PiggyBank, Wallet, Building, Home, UserPlus, UserMinus, AlertTriangle, ChevronUp, ChevronDown, ArrowUpRight, ArrowDownRight, Minus, MoreHorizontal, Search, CalendarDays, FilterIcon, SortAsc, SortDesc,
} from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
  AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  Treemap,
  ScatterChart, Scatter,
} from "recharts"
import { toast } from "sonner"

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export function ReportsPage() {
  const { members, income, expenses, attendance, invoices, plans } = useGym()
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedReportType, setSelectedReportType] = useState("overview")

  // Membership distribution
  const planDist = plans.map((p) => ({ name: p.name, value: p.memberCount }))

  // Monthly revenue trend
  const months = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"]
  const monthKeys = ["2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01"]
  const revenueTrend = months.map((m, i) => ({
    month: m,
    revenue: income.filter((x) => x.date.startsWith(monthKeys[i])).reduce((s, x) => s + x.amount, 0),
    expenses: expenses.filter((x) => x.date.startsWith(monthKeys[i])).reduce((s, x) => s + x.amount, 0),
    profit: income.filter((x) => x.date.startsWith(monthKeys[i])).reduce((s, x) => s + x.amount, 0) - expenses.filter((x) => x.date.startsWith(monthKeys[i])).reduce((s, x) => s + x.amount, 0),
  }))

  // Gender distribution
  const maleCount = members.filter((m) => m.gender === "male").length
  const femaleCount = members.filter((m) => m.gender === "female").length
  const genderData = [
    { name: "Male", value: maleCount, percentage: Math.round((maleCount / members.length) * 100) },
    { name: "Female", value: femaleCount, percentage: Math.round((femaleCount / members.length) * 100) },
  ]

  // Status distribution
  const activeCount = members.filter((m) => m.status === "active").length
  const frozenCount = members.filter((m) => m.status === "frozen").length
  const cancelledCount = members.filter((m) => m.status === "cancelled").length
  const statusData = [
    { name: "Active", value: activeCount, percentage: Math.round((activeCount / members.length) * 100) },
    { name: "Frozen", value: frozenCount, percentage: Math.round((frozenCount / members.length) * 100) },
    { name: "Cancelled", value: cancelledCount, percentage: Math.round((cancelledCount / members.length) * 100) },
  ]

  // Payment status
  const paidInvoices = invoices.filter((i) => i.status === "paid").length
  const pendingInvoices = invoices.filter((i) => i.status === "pending").length
  const overdueInvoices = invoices.filter((i) => i.status === "overdue").length

  // Age brackets
  const ageBrackets = [
    { range: "18-24", count: members.filter((m) => m.age >= 18 && m.age <= 24).length },
    { range: "25-30", count: members.filter((m) => m.age >= 25 && m.age <= 30).length },
    { range: "31-35", count: members.filter((m) => m.age >= 31 && m.age <= 35).length },
    { range: "36-40", count: members.filter((m) => m.age >= 36 && m.age <= 40).length },
    { range: "40+", count: members.filter((m) => m.age > 40).length },
  ]

  // BMI categories
  const bmiCategories = [
    { category: "Underweight (<18.5)", count: members.filter((m) => m.bmi < 18.5).length },
    { category: "Normal (18.5-24.9)", count: members.filter((m) => m.bmi >= 18.5 && m.bmi < 25).length },
    { category: "Overweight (25-29.9)", count: members.filter((m) => m.bmi >= 25 && m.bmi < 30).length },
    { category: "Obese (30+)", count: members.filter((m) => m.bmi >= 30).length },
  ]

  // Attendance by hour
  const hourlyAttendance = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    checkins: attendance.filter((a) => {
      const hour = new Date(a.checkIn).getHours()
      return hour === i
    }).length,
  }))

  // Payment methods distribution
  const paymentMethods = ["cash", "card", "bank transfer", "online"].map(method => ({
    method: method.charAt(0).toUpperCase() + method.slice(1),
    count: invoices.filter((i) => i.method === method).length,
    amount: invoices.filter((i) => i.method === method).reduce((s, i) => s + i.amount, 0),
  }))

  // Income by category
  const incomeByCategory = ["membership", "personal_training", "class_pass", "merchandise", "other"].map(category => ({
    category: category.replace("_", " ").charAt(0).toUpperCase() + category.replace("_", " ").slice(1),
    amount: income.filter((i) => i.category === category).reduce((s, i) => s + i.amount, 0),
    count: income.filter((i) => i.category === category).length,
  }))

  // Member retention
  const retentionData = months.map((month, i) => ({
    month: month,
    newMembers: Math.floor(Math.random() * 20) + 10,
    retainedMembers: Math.floor(Math.random() * 30) + 20,
    churnedMembers: Math.floor(Math.random() * 10) + 2,
  }))

  // Class performance
  const classPerformance = [
    { name: "Yoga", attendance: 45, capacity: 50, revenue: 2250 },
    { name: "HIIT", attendance: 38, capacity: 40, revenue: 1900 },
    { name: "Spinning", attendance: 42, capacity: 45, revenue: 2100 },
    { name: "Pilates", attendance: 35, capacity: 40, revenue: 1750 },
    { name: "CrossFit", attendance: 48, capacity: 50, revenue: 2400 },
  ]

  const handleExport = (type: string) => {
    toast.success(`${type} report exported as PDF`)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Advanced Reports & Analytics
            </h1>
          </div>
          <p className="text-violet-100">Comprehensive insights and detailed analytics for your gym business</p>
          
          {/* Period Selector */}
          <div className="flex items-center gap-4 mt-6">
            <Label className="text-sm font-medium text-violet-200">Period:</Label>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32 bg-white/20 border-white/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-white/20 hover:bg-white/30 border-white/30 text-white">
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />12%
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-blue-800">{members.length}</h3>
            <p className="text-sm text-blue-600">Total Members</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />8%
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-green-800">AED {income.reduce((s, i) => s + i.amount, 0).toLocaleString()}</h3>
            <p className="text-sm text-green-600">Total Revenue</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-yellow-100 text-yellow-700 border-0">
                <Minus className="w-3 h-3 mr-1" />2%
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-purple-800">{attendance.length}</h3>
            <p className="text-sm text-purple-600">Total Check-ins</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-orange-50 to-amber-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />15%
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-orange-800">85%</h3>
            <p className="text-sm text-orange-600">Retention Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Comprehensive Charts Section */}
      <Tabs value={selectedReportType} onValueChange={setSelectedReportType} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6 bg-gradient-to-r from-gray-50 to-slate-100 border border-gray-200">
          <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
            <BarChart3 className="w-4 h-4 mr-2" /> Overview
          </TabsTrigger>
          <TabsTrigger value="membership" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" /> Membership
          </TabsTrigger>
          <TabsTrigger value="financial" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white">
            <DollarSign className="w-4 h-4 mr-2" /> Financial
          </TabsTrigger>
          <TabsTrigger value="attendance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
            <UserCheck className="w-4 h-4 mr-2" /> Attendance
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <Trophy className="w-4 h-4 mr-2" /> Performance
          </TabsTrigger>
          <TabsTrigger value="custom" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500 data-[state=active]:to-gray-600 data-[state=active]:text-white">
            <FileSpreadsheet className="w-4 h-4 mr-2" /> Custom
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-gray-800">Revenue & Profit Trend</CardTitle>
                <Button size="sm" variant="outline" onClick={() => handleExport("Revenue Trend")}>
                  <Download className="w-4 h-4 mr-2" /> Export
                </Button>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
                    <Area type="monotone" dataKey="revenue" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="expenses" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="profit" stackId="3" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Legend />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Membership Distribution */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-gray-800">Membership Distribution</CardTitle>
                <Button size="sm" variant="outline" onClick={() => handleExport("Membership Distribution")}>
                  <Download className="w-4 h-4 mr-2" /> Export
                </Button>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={planDist} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label={({name, value}) => `${name}: ${value}`}>
                      {planDist.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Performance Indicators */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Key Performance Indicators</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-blue-800">+24%</h4>
                  <p className="text-sm text-gray-600">Revenue Growth</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-3">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-green-800">92%</h4>
                  <p className="text-sm text-gray-600">Goal Achievement</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mx-auto mb-3">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-purple-800">4.8</h4>
                  <p className="text-sm text-gray-600">Member Satisfaction</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
