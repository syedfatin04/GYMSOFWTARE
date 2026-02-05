"use client"

import React, { useState } from "react"
import { useGym } from "@/lib/gym-context"
import type { IncomeEntry } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Download, TrendingUp, DollarSign, Sparkles, Target, Zap, Trophy, FileSpreadsheet } from "lucide-react"
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts"
import { toast } from "sonner"

const CATEGORY_LABELS: Record<string, string> = {
  membership: "Membership Fees",
  personal_training: "Personal Training",
  class_pass: "Class Passes",
  merchandise: "Merchandise",
  other: "Other Income",
}

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444"]

export function IncomePage() {
  const { income, setIncome } = useGym()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<IncomeEntry | null>(null)
  const [categoryFilter, setCategoryFilter] = useState("all")
  
  // Date filtering state
  const [dateFilterType, setDateFilterType] = useState("all")
  const [selectedYear, setSelectedYear] = useState("2026")
  const [selectedMonth, setSelectedMonth] = useState("01")
  const [customStartDate, setCustomStartDate] = useState("")
  const [customEndDate, setCustomEndDate] = useState("")
  const [filteredIncome, setFilteredIncome] = useState(income)
  
  // Get available years from income
  const availableYears = Array.from(new Set(income.map(i => i.date.split("-")[0]))).sort()
  
  // Apply date filter
  const applyDateFilter = () => {
    let filtered = [...income]
    
    if (dateFilterType === "year") {
      filtered = filtered.filter(i => i.date.startsWith(selectedYear))
    } else if (dateFilterType === "month") {
      filtered = filtered.filter(i => i.date.startsWith(`${selectedYear}-${selectedMonth}`))
    } else if (dateFilterType === "custom" && customStartDate && customEndDate) {
      filtered = filtered.filter(i => {
        const incomeDate = new Date(i.date)
        const start = new Date(customStartDate)
        const end = new Date(customEndDate)
        return incomeDate >= start && incomeDate <= end
      })
    }
    
    setFilteredIncome(filtered)
  }
  
  // Reset date filter
  const resetDateFilter = () => {
    setDateFilterType("all")
    setSelectedYear("2026")
    setSelectedMonth("01")
    setCustomStartDate("")
    setCustomEndDate("")
    setFilteredIncome(income)
  }
  
  // Apply filter when dependencies change
  React.useEffect(() => {
    applyDateFilter()
  }, [dateFilterType, selectedYear, selectedMonth, customStartDate, customEndDate])
  
  // Initialize filtered income
  React.useEffect(() => {
    setFilteredIncome(income)
  }, [income])

  const filtered = categoryFilter === "all" ? filteredIncome : filteredIncome.filter((i) => i.category === categoryFilter)

  const total = filteredIncome.reduce((s, i) => s + i.amount, 0)

  // Category breakdown for donut
  const categoryData = Object.entries(
    filteredIncome.reduce((acc, i) => {
      const label = CATEGORY_LABELS[i.category] || i.category
      acc[label] = (acc[label] || 0) + i.amount
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }))

  // Monthly trend
  const monthlyTrend = Object.entries(
    filteredIncome.reduce((acc, i) => {
      const m = i.date.substring(0, 7)
      acc[m] = (acc[m] || 0) + i.amount
      return acc
    }, {} as Record<string, number>)
  ).sort(([a], [b]) => a.localeCompare(b)).map(([month, total]) => ({ month: month.substring(5), total }))

  const handleDelete = (id: string) => {
    setIncome((prev) => prev.filter((i) => i.id !== id))
    toast.success("Income entry deleted")
  }

  const exportToExcel = () => {
    const data = filteredIncome.map((item) => ({
      ID: item.id,
      Category: CATEGORY_LABELS[item.category] || item.category,
      Amount: `AED ${item.amount}`,
      Date: item.date,
      Source: item.source,
      Notes: item.notes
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
    link.setAttribute('download', `income-report-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success("Income data exported successfully!")
  }

  const handleSave = (data: Partial<IncomeEntry>) => {
    if (editing) {
      setIncome((prev) => prev.map((i) => i.id === editing.id ? { ...i, ...data } : i))
      toast.success("Entry updated")
    } else {
      setIncome((prev) => [...prev, {
        id: `I${String(prev.length + 1).padStart(3, "0")}`,
        category: (data.category as IncomeEntry["category"]) || "other",
        amount: data.amount || 0,
        date: data.date || new Date().toISOString().split("T")[0],
        notes: data.notes || "",
        source: CATEGORY_LABELS[data.category || "other"] || "Other",
      }])
      toast.success("Income added")
    }
    setShowForm(false)
    setEditing(null)
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Income Management
            </h1>
          </div>
          <p className="text-emerald-100">Track and manage all revenue streams efficiently</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg animate-bounce">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-emerald-700 font-bold flex items-center gap-2">
                <Target className="w-4 h-4" />
                Total Income
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent animate-pulse">AED {total.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-blue-700 font-bold flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                Entries
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">{income.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Income by Category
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
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-green-400/10 animate-pulse"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Monthly Income Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,20%,92%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} formatter={(v: number) => [`AED ${v.toLocaleString()}`, "Income"]} />
                <Line type="monotone" dataKey="total" stroke="#10B981" strokeWidth={3} dot={{ r: 5, fill: "#10B981" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-blue-600" />
              Daily Income
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,20%,92%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} />
                <Bar dataKey="total" fill="url(#barGradient)" radius={[8, 8, 0, 0]} name="Income" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-slide-up" style={{animationDelay: "500ms"}}>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-48 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-emerald-500 transition-colors"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="membership">Membership Fees</SelectItem>
            <SelectItem value="personal_training">Personal Training</SelectItem>
            <SelectItem value="class_pass">Class Passes</SelectItem>
            <SelectItem value="merchandise">Merchandise</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" onClick={exportToExcel} className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
            <FileSpreadsheet className="w-4 h-4 mr-2" /> Export to Excel
          </Button>
          <Button className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg transition-all duration-300 hover:scale-105" onClick={() => { setEditing(null); setShowForm(true) }}><Plus className="w-4 h-4 mr-2" /> Add Income</Button>
        </div>
      </div>

      {/* Table */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardContent className="p-0 relative z-10">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-gray-50 to-slate-50">
                <TableHead className="font-bold text-gray-700">ID</TableHead>
                <TableHead className="font-bold text-gray-700">Category</TableHead>
                <TableHead className="font-bold text-gray-700">Date</TableHead>
                <TableHead className="font-bold text-gray-700">Notes</TableHead>
                <TableHead className="font-bold text-gray-700 text-right">Amount</TableHead>
                <TableHead className="font-bold text-gray-700 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((entry, index) => (
                <TableRow key={entry.id} className="hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 transition-all duration-300 animate-slide-up" style={{animationDelay: `${700 + index * 50}ms`}}>
                  <TableCell className="font-medium text-sm text-gray-800">{entry.id}</TableCell>
                  <TableCell><Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 text-xs font-bold shadow-sm">{CATEGORY_LABELS[entry.category]}</Badge></TableCell>
                  <TableCell className="text-sm text-gray-700">{entry.date}</TableCell>
                  <TableCell className="text-sm text-gray-600">{entry.notes}</TableCell>
                  <TableCell className="text-right text-sm font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">AED {entry.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-100 transition-colors" onClick={() => { setEditing(entry); setShowForm(true) }}><Edit className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-red-100 transition-colors" onClick={() => handleDelete(entry.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Income" : "Add Income"}</DialogTitle>
            <DialogDescription>Enter income details</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            handleSave({
              category: fd.get("category") as IncomeEntry["category"],
              amount: Number(fd.get("amount")),
              date: fd.get("date") as string,
              notes: fd.get("notes") as string,
            })
          }} className="flex flex-col gap-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select name="category" defaultValue={editing?.category || "membership"}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="membership">Membership Fees</SelectItem>
                    <SelectItem value="personal_training">Personal Training</SelectItem>
                    <SelectItem value="class_pass">Class Passes</SelectItem>
                    <SelectItem value="merchandise">Merchandise</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2"><Label>Amount (AED)</Label><Input name="amount" type="number" defaultValue={editing?.amount} required /></div>
              <div className="flex flex-col gap-2"><Label>Date</Label><Input name="date" type="date" defaultValue={editing?.date || new Date().toISOString().split("T")[0]} /></div>
              <div className="flex flex-col gap-2"><Label>Notes</Label><Input name="notes" defaultValue={editing?.notes} /></div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit" className="bg-primary text-primary-foreground">Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
