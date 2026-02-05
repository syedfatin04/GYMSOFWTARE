"use client"

import React from "react"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  TrendingDown, Plus, Search, Home, Users, Zap, Wrench, Megaphone, Settings, MoreHorizontal,
  RefreshCw, Sparkles, Target, AlertTriangle, DollarSign, Trophy, FileSpreadsheet,
} from "lucide-react"
import { toast } from "sonner"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from "recharts"

const categoryIcons: Record<string, React.ReactNode> = {
  rent: <Home className="w-4 h-4" />,
  salaries: <Users className="w-4 h-4" />,
  utilities: <Zap className="w-4 h-4" />,
  equipment: <Wrench className="w-4 h-4" />,
  marketing: <Megaphone className="w-4 h-4" />,
  maintenance: <Settings className="w-4 h-4" />,
  misc: <MoreHorizontal className="w-4 h-4" />,
}

const categoryColors: Record<string, string> = {
  rent: "bg-blue-100 text-blue-700",
  salaries: "bg-emerald-100 text-emerald-700",
  utilities: "bg-amber-100 text-amber-700",
  equipment: "bg-red-100 text-red-700",
  marketing: "bg-purple-100 text-purple-700",
  maintenance: "bg-orange-100 text-orange-700",
  misc: "bg-gray-100 text-gray-700",
}

const CATEGORY_LABELS: Record<string, string> = {
  rent: "Rent",
  salaries: "Salaries",
  utilities: "Utilities",
  equipment: "Equipment",
  marketing: "Marketing",
  maintenance: "Maintenance",
  misc: "Miscellaneous",
}

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#F97316", "#6B7280"]

export function ExpensesPage() {
  const { expenses, setExpenses } = useGym()
  const [search, setSearch] = useState("")
  const [catFilter, setCatFilter] = useState("all")
  const [open, setOpen] = useState(false)
  
  // Date filtering state
  const [dateFilterType, setDateFilterType] = useState("all")
  const [selectedYear, setSelectedYear] = useState("2026")
  const [selectedMonth, setSelectedMonth] = useState("01")
  const [customStartDate, setCustomStartDate] = useState("")
  const [customEndDate, setCustomEndDate] = useState("")
  const [filteredExpenses, setFilteredExpenses] = useState(expenses)
  
  // Get available years from expenses
  const availableYears = Array.from(new Set(expenses.map(e => e.date.split("-")[0]))).sort()
  
  // Apply date filter
  const applyDateFilter = () => {
    let filtered = [...expenses]
    
    if (dateFilterType === "year") {
      filtered = filtered.filter(e => e.date.startsWith(selectedYear))
    } else if (dateFilterType === "month") {
      filtered = filtered.filter(e => e.date.startsWith(`${selectedYear}-${selectedMonth}`))
    } else if (dateFilterType === "custom" && customStartDate && customEndDate) {
      filtered = filtered.filter(e => {
        const expenseDate = new Date(e.date)
        const start = new Date(customStartDate)
        const end = new Date(customEndDate)
        return expenseDate >= start && expenseDate <= end
      })
    }
    
    setFilteredExpenses(filtered)
  }
  
  // Reset date filter
  const resetDateFilter = () => {
    setDateFilterType("all")
    setSelectedYear("2026")
    setSelectedMonth("01")
    setCustomStartDate("")
    setCustomEndDate("")
    setFilteredExpenses(expenses)
  }
  
  // Export to Excel
  const exportToExcel = () => {
    const data = filteredExpenses.map((item) => ({
      ID: item.id,
      Category: CATEGORY_LABELS[item.category] || item.category,
      Amount: `AED ${item.amount}`,
      Date: item.date,
      Vendor: item.vendor,
      "Payment Method": item.method,
      Notes: item.notes,
      Recurring: item.recurring ? "Yes" : "No"
    }))
    
    // Create CSV content
    const headers = Object.keys(data[0]).join(',')
    const csvContent = [
      headers,
      ...data.map(row => Object.values(row).join(','))
    ].join('\n')
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `expenses-report-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success("Expenses data exported successfully!")
  }
  
  // Apply filter when dependencies change
  React.useEffect(() => {
    applyDateFilter()
  }, [dateFilterType, selectedYear, selectedMonth, customStartDate, customEndDate])
  
  // Initialize filtered expenses
  React.useEffect(() => {
    setFilteredExpenses(expenses)
  }, [expenses])

  const janExpenses = expenses.filter((e) => e.date.startsWith("2026-01"))
  const totalJan = janExpenses.reduce((s, e) => s + e.amount, 0)
  const recurringJan = janExpenses.filter((e) => e.recurring).reduce((s, e) => s + e.amount, 0)
  const oneTimeJan = totalJan - recurringJan

  const categoryTotals = janExpenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount
      return acc
    },
    {} as Record<string, number>,
  )

  // Category breakdown for donut chart
  const categoryData = Object.entries(
    filteredExpenses.reduce((acc, e) => {
      const label = CATEGORY_LABELS[e.category] || e.category
      acc[label] = (acc[label] || 0) + e.amount
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }))

  // Monthly trend
  const monthlyTrend = Object.entries(
    filteredExpenses.reduce((acc, e) => {
      const m = e.date.substring(0, 7)
      acc[m] = (acc[m] || 0) + e.amount
      return acc
    }, {} as Record<string, number>)
  ).sort(([a], [b]) => a.localeCompare(b)).map(([month, total]) => ({ month: month.substring(5), total }))

  // Daily expenses
  const dailyExpenses = Object.entries(
    filteredExpenses.reduce((acc, e) => {
      const day = e.date.substring(5)
      acc[day] = (acc[day] || 0) + e.amount
      return acc
    }, {} as Record<string, number>)
  ).sort(([a], [b]) => a.localeCompare(b)).map(([day, total]) => ({ day, total }))

  const filtered = filteredExpenses
    .filter((e) => catFilter === "all" || e.category === catFilter)
    .filter(
      (e) =>
        e.vendor.toLowerCase().includes(search.toLowerCase()) ||
        e.notes.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const handleAdd = (fd: FormData) => {
    const newExp = {
      id: `E${String(expenses.length + 1).padStart(3, "0")}`,
      category: fd.get("category") as string,
      amount: Number(fd.get("amount")),
      date: fd.get("date") as string,
      vendor: fd.get("vendor") as string,
      method: fd.get("method") as string,
      notes: fd.get("notes") as string,
      recurring: fd.get("recurring") === "on",
    }
    setExpenses((prev) => [newExp as typeof prev[0], ...prev])
    toast.success("Expense added successfully")
    setOpen(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Expense Management
            </h1>
          </div>
          <p className="text-orange-100">Track and manage all your gym expenses efficiently</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-red-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-red-50 to-orange-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-orange-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700 font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  January Expenses
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                  AED {totalJan.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-semibold flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Recurring
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
                  AED {recurringJan.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
                <RefreshCw className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-yellow-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-yellow-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700 font-semibold flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  One-time
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent animate-pulse">
                  AED {oneTimeJan.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center shadow-lg animate-bounce">
                <Wrench className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Expenses by Category
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <defs>
                  <linearGradient id="pieGradient1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={1}/>
                  </linearGradient>
                </defs>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600" />
              Monthly Expense Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6b7280" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6b7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} />
                <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={3} dot={{ fill: "#3B82F6", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-green-400/10"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent flex items-center gap-2">
              <Trophy className="w-4 h-4 text-emerald-600" />
              Daily Expenses
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={dailyExpenses}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#6b7280" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6b7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} />
                <Area type="monotone" dataKey="total" stroke="#10B981" fill="url(#areaGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Category Breakdown (January)
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, total], index) => (
                <div key={cat} className="relative overflow-hidden group flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${400 + index * 100}ms`}}>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${categoryColors[cat] || "bg-gray-100 text-gray-700"} relative z-10`}>
                    {categoryIcons[cat]}
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs text-gray-600 font-semibold capitalize">{cat}</p>
                    <p className="text-sm font-bold text-gray-800">AED {total.toLocaleString()}</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Date Filters */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-indigo-50 to-blue-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "700ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-blue-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" />
            Date Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-gray-700">Filter Type</Label>
              <Select value={dateFilterType} onValueChange={setDateFilterType}>
                <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 transition-colors">
                  <SelectValue placeholder="Select filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="year">By Year</SelectItem>
                  <SelectItem value="month">By Month</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {dateFilterType === "year" && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Year</Label>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 transition-colors">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableYears.map((year) => (
                      <SelectItem key={year} value={year}>{year}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {dateFilterType === "month" && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Year</Label>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 transition-colors">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableYears.map((year) => (
                      <SelectItem key={year} value={year}>{year}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Label className="text-sm font-semibold text-gray-700 mt-2">Month</Label>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 transition-colors">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="01">January</SelectItem>
                    <SelectItem value="02">February</SelectItem>
                    <SelectItem value="03">March</SelectItem>
                    <SelectItem value="04">April</SelectItem>
                    <SelectItem value="05">May</SelectItem>
                    <SelectItem value="06">June</SelectItem>
                    <SelectItem value="07">July</SelectItem>
                    <SelectItem value="08">August</SelectItem>
                    <SelectItem value="09">September</SelectItem>
                    <SelectItem value="10">October</SelectItem>
                    <SelectItem value="11">November</SelectItem>
                    <SelectItem value="12">December</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {dateFilterType === "custom" && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Start Date</Label>
                <Input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e.target.value)}
                  className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                />
                <Label className="text-sm font-semibold text-gray-700 mt-2">End Date</Label>
                <Input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e.target.value)}
                  className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                />
              </div>
            )}
            
            <div className="flex items-end">
              <Button 
                onClick={applyDateFilter}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Target className="w-4 h-4 mr-2" /> Apply Filter
              </Button>
              {(dateFilterType !== "all" || (dateFilterType === "custom" && customStartDate)) && (
                <Button
                  variant="outline"
                  onClick={resetDateFilter}
                  className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "800ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-gray-600" />
              Expense Records
            </CardTitle>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search vendor or note..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-56 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 transition-colors"
                />
              </div>
              <Select value={catFilter} onValueChange={setCatFilter}>
                <SelectTrigger className="w-40 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="salaries">Salaries</SelectItem>
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="misc">Miscellaneous</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={exportToExcel} className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                <FileSpreadsheet className="w-4 h-4 mr-2" /> Export to Excel
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105">
                    <Plus className="w-4 h-4 mr-1" /> Add Expense
                  </Button>
                </DialogTrigger>
                <DialogContent className="border-0 shadow-2xl bg-gradient-to-br from-gray-50 to-slate-100">
                  <DialogHeader>
                    <DialogTitle className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Add Expense</DialogTitle>
                  </DialogHeader>
                  <form action={handleAdd} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="exp-cat" className="text-sm font-semibold text-gray-700">Category</Label>
                        <select name="category" id="exp-cat" className="w-full rounded-lg border border-gray-300 bg-white/80 backdrop-blur-sm px-3 py-2 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required>
                          <option value="rent">Rent</option>
                          <option value="salaries">Salaries</option>
                          <option value="utilities">Utilities</option>
                          <option value="equipment">Equipment</option>
                          <option value="marketing">Marketing</option>
                          <option value="maintenance">Maintenance</option>
                          <option value="misc">Miscellaneous</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="exp-amt" className="text-sm font-semibold text-gray-700">Amount (AED)</Label>
                        <Input id="exp-amt" name="amount" type="number" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="exp-vendor" className="text-sm font-semibold text-gray-700">Vendor</Label>
                        <Input id="exp-vendor" name="vendor" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="exp-method" className="text-sm font-semibold text-gray-700">Method</Label>
                        <Input id="exp-method" name="method" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="exp-date" className="text-sm font-semibold text-gray-700">Date</Label>
                        <Input id="exp-date" name="date" type="date" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                      <div className="flex items-center gap-2 pt-6">
                        <input type="checkbox" id="exp-recurring" name="recurring" className="rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                        <Label htmlFor="exp-recurring" className="text-sm font-semibold text-gray-700">Recurring</Label>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="exp-notes" className="text-sm font-semibold text-gray-700">Notes</Label>
                      <Input id="exp-notes" name="notes" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105">Add Expense</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left bg-gradient-to-r from-gray-50 to-slate-50">
                  <th className="pb-3 font-bold text-gray-700">Date</th>
                  <th className="pb-3 font-bold text-gray-700">Category</th>
                  <th className="pb-3 font-bold text-gray-700">Vendor</th>
                  <th className="pb-3 font-bold text-gray-700">Method</th>
                  <th className="pb-3 font-bold text-gray-700">Amount</th>
                  <th className="pb-3 font-bold text-gray-700">Type</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((exp, index) => (
                  <tr key={exp.id} className="border-b last:border-0 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 animate-slide-up" style={{animationDelay: `${900 + index * 50}ms`}}>
                    <td className="py-3 text-gray-800 font-medium">{exp.date}</td>
                    <td className="py-3">
                      <Badge variant="outline" className={`capitalize border-0 font-semibold ${categoryColors[exp.category] || ""} shadow-sm`}>
                        {exp.category}
                      </Badge>
                    </td>
                    <td className="py-3 text-gray-700">{exp.vendor}</td>
                    <td className="py-3 text-gray-600">{exp.method}</td>
                    <td className="py-3 font-bold text-gray-800">AED {exp.amount.toLocaleString()}</td>
                    <td className="py-3">
                      {exp.recurring ? (
                        <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 shadow-sm font-semibold">Recurring</Badge>
                      ) : (
                        <Badge variant="outline" className="border-gray-300 text-gray-700 font-semibold">One-time</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
