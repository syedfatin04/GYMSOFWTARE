"use client"

import React, { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import {
  TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight, Minus,
  Sparkles, Target, Zap, Trophy, FileSpreadsheet,
} from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, Area, AreaChart,
} from "recharts"

export function ProfitLossPage() {
  const { income, expenses } = useGym()
  
  // Date filtering state
  const [dateFilterType, setDateFilterType] = useState("all")
  const [selectedYear, setSelectedYear] = useState("2026")
  const [selectedMonth, setSelectedMonth] = useState("01")
  const [customStartDate, setCustomStartDate] = useState("")
  const [customEndDate, setCustomEndDate] = useState("")
  const [filteredIncome, setFilteredIncome] = useState(income)
  const [filteredExpenses, setFilteredExpenses] = useState(expenses)
  
  // Get available years from income and expenses
  const allDates = [...income.map(i => i.date), ...expenses.map(e => e.date)]
  const availableYears = Array.from(new Set(allDates.map(d => d.split("-")[0]))).sort()
  
  // Apply date filter
  const applyDateFilter = () => {
    let filteredInc = [...income]
    let filteredExp = [...expenses]
    
    if (dateFilterType === "year") {
      filteredInc = filteredInc.filter(i => i.date.startsWith(selectedYear))
      filteredExp = filteredExp.filter(e => e.date.startsWith(selectedYear))
    } else if (dateFilterType === "month") {
      filteredInc = filteredInc.filter(i => i.date.startsWith(`${selectedYear}-${selectedMonth}`))
      filteredExp = filteredExp.filter(e => e.date.startsWith(`${selectedYear}-${selectedMonth}`))
    } else if (dateFilterType === "custom" && customStartDate && customEndDate) {
      filteredInc = filteredInc.filter(i => {
        const incomeDate = new Date(i.date)
        const start = new Date(customStartDate)
        const end = new Date(customEndDate)
        return incomeDate >= start && incomeDate <= end
      })
      filteredExp = filteredExp.filter(e => {
        const expenseDate = new Date(e.date)
        const start = new Date(customStartDate)
        const end = new Date(customEndDate)
        return expenseDate >= start && expenseDate <= end
      })
    }
    
    setFilteredIncome(filteredInc)
    setFilteredExpenses(filteredExp)
  }
  
  // Reset date filter
  const resetDateFilter = () => {
    setDateFilterType("all")
    setSelectedYear("2026")
    setSelectedMonth("01")
    setCustomStartDate("")
    setCustomEndDate("")
    setFilteredIncome(income)
    setFilteredExpenses(expenses)
  }
  
  // Apply filter when dependencies change
  React.useEffect(() => {
    applyDateFilter()
  }, [dateFilterType, selectedYear, selectedMonth, customStartDate, customEndDate])
  
  // Initialize filtered data
  React.useEffect(() => {
    setFilteredIncome(income)
    setFilteredExpenses(expenses)
  }, [income, expenses])

  const months = ["2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01"]
  const monthLabels = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"]

  const plData = months.map((m, i) => {
    const inc = filteredIncome.filter((x) => x.date.startsWith(m)).reduce((s, x) => s + x.amount, 0)
    const exp = filteredExpenses.filter((x) => x.date.startsWith(m)).reduce((s, x) => s + x.amount, 0)
    return { month: monthLabels[i], income: inc, expenses: exp, profit: inc - exp }
  })

  const currentMonth = plData[plData.length - 1]
  const prevMonth = plData[plData.length - 2]
  const totalIncome = currentMonth.income
  const totalExpenses = currentMonth.expenses
  const netProfit = totalIncome - totalExpenses
  const profitMargin = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1) : "0"
  const prevProfit = prevMonth.income - prevMonth.expenses
  const profitChange = prevProfit > 0 ? (((netProfit - prevProfit) / prevProfit) * 100).toFixed(1) : "0"

  // Export to Excel
  const exportToExcel = () => {
    const data = plData.map((item) => ({
      Month: item.month,
      Income: `AED ${item.income}`,
      Expenses: `AED ${item.expenses}`,
      Profit: `AED ${item.profit}`,
      "Profit Margin": `${item.profit > 0 ? ((item.profit / item.income) * 100).toFixed(1) : "0"}%`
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
    link.setAttribute('download', `profit-loss-report-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Also export detailed income and expenses
    const incomeData = filteredIncome.map((item) => ({
      Type: 'Income',
      Category: item.category,
      Amount: `AED ${item.amount}`,
      Date: item.date,
      Source: item.source,
      Notes: item.notes
    }))
    
    const expensesData = filteredExpenses.map((item) => ({
      Type: 'Expense',
      Category: item.category,
      Amount: `AED ${item.amount}`,
      Date: item.date,
      Vendor: item.vendor,
      "Payment Method": item.method,
      Notes: item.notes,
      Recurring: item.recurring ? "Yes" : "No"
    }))
    
    const detailedData = [...incomeData, ...expensesData]
    const detailedHeaders = Object.keys(detailedData[0]).join(',')
    const detailedCsvContent = [
      detailedHeaders,
      ...detailedData.map(row => Object.values(row).join(','))
    ].join('\n')
    
    const detailedBlob = new Blob([detailedCsvContent], { type: 'text/csv;charset=utf-8;' })
    const detailedUrl = URL.createObjectURL(detailedBlob)
    const detailedLink = document.createElement('a')
    detailedLink.setAttribute('href', detailedUrl)
    detailedLink.setAttribute('download', `detailed-transaction-report-${new Date().toISOString().split('T')[0]}.csv`)
    detailedLink.style.visibility = 'hidden'
    document.body.appendChild(detailedLink)
    detailedLink.click()
    document.body.removeChild(detailedLink)
    
    toast.success("Profit & Loss data exported successfully!")
  }

  const incomeByCategory = filteredIncome
    .filter((x) => x.date.startsWith("2026-01"))
    .reduce(
      (acc, x) => {
        acc[x.category] = (acc[x.category] || 0) + x.amount
        return acc
      },
      {} as Record<string, number>,
    )

  const expenseByCategory = filteredExpenses
    .filter((x) => x.date.startsWith("2026-01"))
    .reduce(
      (acc, x) => {
        acc[x.category] = (acc[x.category] || 0) + x.amount
        return acc
      },
      {} as Record<string, number>,
    )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Profit & Loss Dashboard
            </h1>
          </div>
          <p className="text-blue-100">Track your gym's financial performance with real-time insights</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>

      {/* Date Filters */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-indigo-50 to-blue-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "700ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-blue-400/10"></div>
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
            
            <div className="flex items-end gap-3">
              <Button 
                onClick={applyDateFilter}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Target className="w-4 h-4 mr-2" /> Apply Filter
              </Button>
              <Button 
                onClick={exportToExcel}
                variant="outline"
                className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 mr-2" /> Export to Excel
              </Button>
              {(dateFilterType !== "all" && dateFilterType !== "custom" || (dateFilterType === "custom" && customStartDate)) && (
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

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-700 font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Total Income
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent animate-pulse">
                  AED {totalIncome.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg animate-bounce">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-red-50 to-orange-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-orange-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700 font-semibold flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Total Expenses
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                  AED {totalExpenses.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-semibold flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  Net Profit
                </p>
                <p className={`text-3xl font-bold bg-gradient-to-r ${netProfit >= 0 ? "from-emerald-600 to-cyan-600" : "from-red-600 to-orange-600"} bg-clip-text text-transparent animate-pulse`}>
                  AED {netProfit.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  {Number(profitChange) > 0 ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 animate-bounce" />
                  ) : Number(profitChange) < 0 ? (
                    <ArrowDownRight className="w-4 h-4 text-red-600 animate-bounce" />
                  ) : (
                    <Minus className="w-4 h-4 text-blue-600" />
                  )}
                  <span className="text-xs text-blue-600 font-semibold">{profitChange}% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-pink-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Profit Margin
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                  {profitMargin}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg animate-bounce">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-base font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Income vs Expenses
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={plData}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.3}/>
                  </linearGradient>
                  <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    color: "hsl(var(--foreground))",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                  }}
                  formatter={(value: number) => `AED ${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="income" fill="url(#incomeGradient)" radius={[8, 8, 0, 0]} name="Income" />
                <Bar dataKey="expenses" fill="url(#expensesGradient)" radius={[8, 8, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-base font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Profit Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={plData}>
                <defs>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    color: "hsl(var(--foreground))",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                  }}
                  formatter={(value: number) => `AED ${value.toLocaleString()}`}
                />
                <Area type="monotone" dataKey="profit" stroke="#8B5CF6" strokeWidth={3} fill="url(#profitGradient)" name="Net Profit" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* P&L Statement */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
            <Trophy className="w-5 h-5 text-gray-600" />
            Profit & Loss Statement - January 2026
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 p-6 border border-emerald-200">
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-400 rounded-full opacity-10 animate-pulse"></div>
                <h4 className="text-sm font-bold text-emerald-700 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600 animate-pulse" />
                  Revenue Streams
                </h4>
                <div className="space-y-3">
                  {Object.entries(incomeByCategory).map(([cat, amt], index) => (
                    <div key={cat} className="flex justify-between items-center py-2 px-3 rounded-lg bg-emerald-100/50 hover:bg-emerald-100 transition-colors animate-slide-up" style={{animationDelay: `${700 + index * 100}ms`}}>
                      <span className="text-sm font-medium text-emerald-800 capitalize">{cat.replace("_", " ")}</span>
                      <span className="text-sm font-bold text-emerald-600">AED {amt.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-3 px-3 rounded-lg bg-emerald-200 border-2 border-emerald-300 font-bold animate-slide-up" style={{animationDelay: "900ms"}}>
                    <span className="text-emerald-800">Total Revenue</span>
                    <span className="text-emerald-700 text-lg">AED {totalIncome.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-red-50 to-orange-50 p-6 border border-red-200">
                <div className="absolute top-0 right-0 w-20 h-20 bg-red-400 rounded-full opacity-10 animate-pulse"></div>
                <h4 className="text-sm font-bold text-red-700 mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-red-600 animate-pulse" />
                  Expense Categories
                </h4>
                <div className="space-y-3">
                  {Object.entries(expenseByCategory).map(([cat, amt], index) => (
                    <div key={cat} className="flex justify-between items-center py-2 px-3 rounded-lg bg-red-100/50 hover:bg-red-100 transition-colors animate-slide-up" style={{animationDelay: `${800 + index * 100}ms`}}>
                      <span className="text-sm font-medium text-red-800 capitalize">{cat}</span>
                      <span className="text-sm font-bold text-red-600">AED {amt.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-3 px-3 rounded-lg bg-red-200 border-2 border-red-300 font-bold animate-slide-up" style={{animationDelay: "1000ms"}}>
                    <span className="text-red-800">Total Expenses</span>
                    <span className="text-red-700 text-lg">AED {totalExpenses.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-6 border-2 border-blue-200 animate-slide-up" style={{animationDelay: "1100ms"}}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 animate-pulse"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-blue-600 animate-bounce" />
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Net Profit</span>
                </div>
                <Badge className={`text-lg px-6 py-2 border-0 font-bold animate-pulse ${netProfit >= 0 ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg" : "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"}`}>
                  AED {netProfit.toLocaleString()}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
