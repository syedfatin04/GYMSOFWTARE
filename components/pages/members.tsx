"use client"

import React from "react"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import type { Member } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Search, Plus, Edit, Trash2, Snowflake, RefreshCw, Bell, UserCircle,
  Calendar, CreditCard, Activity, FileText, Weight, ClipboardList,
  Sparkles, Target, Zap, Trophy, Eye,
} from "lucide-react"
import { toast } from "sonner"

const statusColor: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  frozen: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-orange-100 text-orange-700",
}

export function MembersPage() {
  const { members, setMembers, plans } = useGym()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [showProfile, setShowProfile] = useState(false)
  const [showAddEdit, setShowAddEdit] = useState(false)
  const [editMember, setEditMember] = useState<Member | null>(null)
  const [showRenewal, setShowRenewal] = useState(false)
  const [renewingMember, setRenewingMember] = useState<Member | null>(null)
  const [selectedPlan, setSelectedPlan] = useState("")
  const [selectedMonths, setSelectedMonths] = useState("1")

  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()) || m.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "all" || m.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleDelete = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id))
    toast.success("Member deleted successfully")
  }

  const handleFreeze = (id: string) => {
    setMembers((prev) =>
      prev.map((m) => m.id === id ? { ...m, status: m.status === "frozen" ? "active" : "frozen" } as Member : m)
    )
    toast.success("Membership status updated")
  }

  const handleRenewal = () => {
    if (renewingMember && selectedPlan && selectedMonths) {
      const plan = plans.find(p => p.name === selectedPlan)
      if (plan) {
        const months = parseInt(selectedMonths)
        const totalPrice = plan.price * months
        
        // Calculate new expiry date
        const currentDate = new Date()
        const newExpiryDate = new Date(currentDate.setMonth(currentDate.getMonth() + months))
        
        setMembers((prev) =>
          prev.map((m) => 
            m.id === renewingMember.id 
              ? { 
                  ...m, 
                  status: "active", 
                  plan: selectedPlan,
                  expiryDate: newExpiryDate.toISOString().split("T")[0]
                } as Member 
              : m
          )
        )
        
        toast.success(`${renewingMember.name} renewed successfully! Plan: ${selectedPlan} for ${months} month(s) - AED ${totalPrice}`)
        setShowRenewal(false)
        setRenewingMember(null)
        setSelectedPlan("")
        setSelectedMonths("1")
      }
    }
  }

  const handleSave = (data: Partial<Member>) => {
    if (editMember) {
      setMembers((prev) => prev.map((m) => m.id === editMember.id ? { ...m, ...data } : m))
      toast.success("Member updated successfully")
    } else {
      const newMember: Member = {
        id: `M${String(members.length + 1).padStart(3, "0")}`,
        name: data.name || "New Member",
        email: data.email || "",
        phone: data.phone || "",
        photo: "",
        status: "active",
        plan: data.plan || "Monthly Basic",
        joinDate: new Date().toISOString().split("T")[0],
        expiryDate: "2027-01-01",
        balance: 0,
        gender: (data.gender as "male" | "female") || "male",
        age: data.age || 25,
        weight: data.weight || 70,
        height: data.height || 170,
        bmi: +(((data.weight || 70) / ((data.height || 170) / 100) ** 2).toFixed(1)),
        notes: data.notes || "",
        attendanceCount: 0,
      }
      setMembers((prev) => [...prev, newMember])
      toast.success("Member added successfully")
    }
    setShowAddEdit(false)
    setEditMember(null)
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <UserCircle className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Members Management
            </h1>
          </div>
          <p className="text-teal-100">Manage and track all gym members efficiently</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: members.length, color: "text-blue-600", bgGradient: "from-blue-50 to-indigo-100", iconColor: "from-blue-500 to-indigo-500" },
          { label: "Active", value: members.filter((m) => m.status === "active").length, color: "text-emerald-600", bgGradient: "from-emerald-50 to-green-100", iconColor: "from-emerald-500 to-green-500" },
          { label: "Frozen", value: members.filter((m) => m.status === "frozen").length, color: "text-blue-500", bgGradient: "from-blue-50 to-cyan-100", iconColor: "from-blue-500 to-cyan-500" },
          { label: "Cancelled", value: members.filter((m) => m.status === "cancelled").length, color: "text-red-500", bgGradient: "from-red-50 to-rose-100", iconColor: "from-red-500 to-rose-500" },
        ].map((s, index) => (
          <Card key={s.label} className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br ${s.bgGradient} hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-4 flex items-center justify-between relative z-10">
              <span className="text-sm font-bold text-gray-700">{s.label}</span>
              <span className={`text-3xl font-bold bg-gradient-to-r ${s.iconColor} bg-clip-text text-transparent animate-pulse`}>{s.value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-slide-up" style={{animationDelay: "400ms"}}>
        <div className="relative flex-1 w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input placeholder="Search members..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-teal-500 transition-colors" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-teal-500 transition-colors"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="frozen">Frozen</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg transition-all duration-300 hover:scale-105 ml-auto" onClick={() => { setEditMember(null); setShowAddEdit(true) }}>
          <Plus className="w-4 h-4 mr-2" /> Add Member
        </Button>
      </div>

      {/* Table */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardContent className="p-0 relative z-10">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-gray-50 to-slate-50">
                <TableHead className="font-bold text-gray-700">Member</TableHead>
                <TableHead className="font-bold text-gray-700">Status</TableHead>
                <TableHead className="font-bold text-gray-700">Plan</TableHead>
                <TableHead className="font-bold text-gray-700">Expiry</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((m) => (
                <TableRow key={m.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">{m.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm text-foreground">{m.name}</p>
                        <p className="text-xs text-muted-foreground">{m.id} - {m.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${statusColor[m.status]} border-0 capitalize text-xs`}>{m.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{m.plan}</TableCell>
                  <TableCell className="text-sm">{m.expiryDate}</TableCell>
                  <TableCell className="text-right text-sm font-medium">
                    {m.balance > 0 ? <span className="text-red-500">AED {m.balance}</span> : <span className="text-emerald-600">Paid</span>}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm" className="h-8 px-3 text-xs bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white" onClick={() => { setSelectedMember(m); setShowProfile(true) }}>
                        <Eye className="w-3.5 h-3.5 mr-1" /> View Details
                      </Button>
                      {m.status === "expired" && (
                        <Button variant="ghost" size="sm" className="h-8 px-3 text-xs bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white" onClick={() => { setRenewingMember(m); setShowRenewal(true) }}>
                          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Renew
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditMember(m); setShowAddEdit(true) }}><Edit className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleFreeze(m.id)}><Snowflake className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(m.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Member Profile Dialog */}
      <Dialog open={showProfile} onOpenChange={setShowProfile}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
            <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
            
            <div className="relative z-10 flex items-center gap-6">
              <div className="relative">
                <Avatar className="w-20 h-20 ring-4 ring-white/20">
                  <AvatarFallback className="bg-white/20 text-white text-2xl font-bold backdrop-blur-sm">
                    {selectedMember?.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                  {selectedMember?.name}
                </h2>
                <p className="text-blue-100 text-lg">{selectedMember?.id} • {selectedMember?.plan}</p>
                <div className="flex items-center gap-3 mt-2">
                  <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                    {selectedMember?.status}
                  </Badge>
                  <span className="text-sm text-blue-200">Member since {selectedMember?.joinDate}</span>
                </div>
              </div>
            </div>
          </div>

          {selectedMember && (
            <div className="p-6 space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid grid-cols-6 w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl p-1">
                  <TabsTrigger value="overview" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <UserCircle className="w-3.5 h-3.5 mr-1" />Info
                  </TabsTrigger>
                  <TabsTrigger value="membership" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <CreditCard className="w-3.5 h-3.5 mr-1" />Plan
                  </TabsTrigger>
                  <TabsTrigger value="attendance" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <Calendar className="w-3.5 h-3.5 mr-1" />Visits
                  </TabsTrigger>
                  <TabsTrigger value="payments" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <Activity className="w-3.5 h-3.5 mr-1" />Pay
                  </TabsTrigger>
                  <TabsTrigger value="progress" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <Weight className="w-3.5 h-3.5 mr-1" />Body
                  </TabsTrigger>
                  <TabsTrigger value="notes" className="text-xs bg-white shadow-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                    <FileText className="w-3.5 h-3.5 mr-1" />Notes
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6 animate-fade-in">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { label: "Email", value: selectedMember.email, icon: "📧" },
                      { label: "Phone", value: selectedMember.phone, icon: "📱" },
                      { label: "Gender", value: selectedMember.gender, icon: "👤" },
                      { label: "Age", value: `${selectedMember.age} years`, icon: "🎂" },
                      { label: "Status", value: selectedMember.status, icon: "📊" },
                      { label: "Join Date", value: selectedMember.joinDate, icon: "📅" },
                    ].map((f, index) => (
                      <div key={f.label} className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center gap-2 relative z-10">
                          <span className="text-2xl">{f.icon}</span>
                          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{f.label}</span>
                        </div>
                        <span className="text-sm font-bold text-gray-800 capitalize relative z-10">{f.value}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

              <TabsContent value="membership" className="mt-6 animate-fade-in">
                <div className="relative overflow-hidden group flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-100 border border-purple-200 hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Membership Details
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-purple-200 hover:shadow-md transition-all duration-300">
                        <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Current Plan</span>
                        <span className="text-lg font-bold text-purple-800">{selectedMember.plan}</span>
                      </div>
                      <div className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-purple-200 hover:shadow-md transition-all duration-300">
                        <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Expiry Date</span>
                        <span className="text-lg font-bold text-purple-800">{selectedMember.expiryDate}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105">
                        <RefreshCw className="w-3.5 h-3.5 mr-1" /> Renew
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleFreeze(selectedMember.id)} className="border-purple-300 hover:bg-purple-50 transition-all duration-300">
                        <Snowflake className="w-3.5 h-3.5 mr-1" /> {selectedMember.status === "frozen" ? "Unfreeze" : "Freeze"}
                      </Button>
                      <Button size="sm" variant="outline" className="border-purple-300 hover:bg-purple-50 transition-all duration-300">
                        <Bell className="w-3.5 h-3.5 mr-1" /> Notify
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="attendance" className="mt-6 animate-fade-in">
                <div className="relative overflow-hidden group flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Attendance Overview
                    </h3>
                    <div className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-blue-200 hover:shadow-md transition-all duration-300">
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Total Check-ins</span>
                      <span className="text-3xl font-bold text-blue-800">{selectedMember.attendanceCount}</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 28 }).map((_, i) => (
                        <div key={i} className={`h-6 rounded text-xs flex items-center justify-center animate-slide-up ${Math.random() > 0.3 ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`} style={{animationDelay: `${i * 50}ms`}}>
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="payments" className="mt-6 animate-fade-in">
                <div className="relative overflow-hidden group flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-green-100 border border-emerald-200 hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-green-400/10 animate-pulse"></div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Payment Information
                    </h3>
                    <div className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-emerald-200 hover:shadow-md transition-all duration-300">
                      <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Outstanding Balance</span>
                      <span className={`text-3xl font-bold ${selectedMember.balance > 0 ? "text-red-500" : "text-emerald-600"}`}>AED {selectedMember.balance}</span>
                    </div>
                    <div className="text-xs text-emerald-600 mt-2 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                      Recent payment history would appear here.
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="progress" className="mt-6 animate-fade-in">
                <div className="relative overflow-hidden group flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 border border-orange-200 hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent flex items-center gap-2">
                      <Weight className="w-5 h-5" />
                      Body Metrics
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: "Weight", value: `${selectedMember.weight} kg`, icon: "⚖️" },
                        { label: "Height", value: `${selectedMember.height} cm`, icon: "📏" },
                        { label: "BMI", value: selectedMember.bmi.toString(), icon: "📊" },
                      ].map((p, index) => (
                        <div key={p.label} className="relative overflow-hidden group flex flex-col gap-2 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-orange-200 hover:shadow-md transition-all duration-300 animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                          <div className="flex items-center gap-2 relative z-10">
                            <span className="text-2xl">{p.icon}</span>
                            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wide">{p.label}</span>
                          </div>
                          <span className="text-lg font-bold text-orange-800 relative z-10">{p.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="notes" className="mt-6 animate-fade-in">
                <div className="relative overflow-hidden group flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-br from-gray-50 to-slate-100 border border-gray-200 hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Member Notes
                    </h3>
                    <div className="relative overflow-hidden group p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 hover:shadow-md transition-all duration-300">
                      <p className="text-gray-700 whitespace-pre-wrap relative z-10">{selectedMember.notes || "No notes available."}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit Dialog */}
      <MemberFormDialog open={showAddEdit} onOpenChange={setShowAddEdit} member={editMember} onSave={handleSave} />
    </div>
  )
}

function MemberFormDialog({ open, onOpenChange, member, onSave }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  member: Member | null
  onSave: (data: Partial<Member>) => void
}) {
  const [name, setName] = useState(member?.name || "")
  const [email, setEmail] = useState(member?.email || "")
  const [phone, setPhone] = useState(member?.phone || "")
  const [plan, setPlan] = useState(member?.plan || "Monthly Basic")
  const [gender, setGender] = useState(member?.gender || "male")
  const [notes, setNotes] = useState(member?.notes || "")
  const [age, setAge] = useState(member?.age?.toString() || "")
  const [weight, setWeight] = useState(member?.weight?.toString() || "")
  const [height, setHeight] = useState(member?.height?.toString() || "")
  const [status, setStatus] = useState(member?.status || "active")
  const [expiryDate, setExpiryDate] = useState(member?.expiryDate || "")
  const [balance, setBalance] = useState(member?.balance?.toString() || "0")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ 
      name, 
      email, 
      phone, 
      plan, 
      gender: gender as "male" | "female", 
      notes,
      age: parseInt(age) || 0,
      weight: parseFloat(weight) || 0,
      height: parseFloat(height) || 0,
      status: status as "active" | "frozen" | "cancelled",
      expiryDate,
      balance: parseFloat(balance) || 0
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
        <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 text-white">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
          
          <div className="relative z-10">
            <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              {member ? "Edit Member" : "Add New Member"}
            </DialogTitle>
            <DialogDescription className="text-blue-100">
              {member ? "Update member information" : "Fill in the details below"}
            </DialogDescription>
          </div>
        </div>
        
        <div className="p-6 space-y-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="relative overflow-hidden group flex flex-col gap-4 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 animate-pulse"></div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent relative z-10">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-blue-600">Full Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} required className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-blue-600">Email</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-blue-600">Phone</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-blue-600">Gender</Label>
                  <Select value={gender} onValueChange={(value) => setGender(value as "male" | "female")}>
                    <SelectTrigger className="border-blue-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            {/* Membership Information */}
            <div className="relative overflow-hidden group flex flex-col gap-4 p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent relative z-10">Membership Information</h3>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Membership Plan</Label>
                  <Select value={plan} onValueChange={setPlan}>
                    <SelectTrigger className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly Basic">Monthly Basic</SelectItem>
                      <SelectItem value="Quarterly Plus">Quarterly Plus</SelectItem>
                      <SelectItem value="Premium Annual">Premium Annual</SelectItem>
                      <SelectItem value="Corporate Gold">Corporate Gold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Status</Label>
                  <Select value={status} onValueChange={(value) => setStatus(value as "active" | "frozen" | "cancelled")}>
                    <SelectTrigger className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="frozen">Frozen</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Expiry Date</Label>
                  <Input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Balance (AED)</Label>
                  <Input type="number" value={balance} onChange={(e) => setBalance(e.target.value)} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
              </div>
            </div>
            
            {/* Physical Information */}
            <div className="relative overflow-hidden group flex flex-col gap-4 p-6 rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 border border-orange-200 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent relative z-10">Physical Information</h3>
              <div className="grid grid-cols-3 gap-4 relative z-10">
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-orange-600">Age</Label>
                  <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="border-orange-300 bg-white/80 backdrop-blur-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-orange-600">Weight (kg)</Label>
                  <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="border-orange-300 bg-white/80 backdrop-blur-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-orange-600">Height (cm)</Label>
                  <Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="border-orange-300 bg-white/80 backdrop-blur-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all" />
                </div>
              </div>
            </div>
            
            {/* Notes */}
            <div className="relative overflow-hidden group flex flex-col gap-4 p-6 rounded-xl bg-gradient-to-br from-gray-50 to-slate-100 border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent relative z-10">Additional Notes</h3>
              <div className="relative z-10">
                <Textarea 
                  value={notes} 
                  onChange={(e) => setNotes(e.target.value)} 
                  rows={4} 
                  className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition-all resize-none" 
                  placeholder="Add any additional notes about this member..."
                />
              </div>
            </div>
            
            <div className="flex justify-center gap-3 pt-4 border-t border-gray-200">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => onOpenChange(false)} 
                className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-all duration-300"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Sparkles className="w-4 h-4 mr-2" /> {member ? "Update" : "Add"} Member
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
    )

    {/* Renewal Dialog */}
    <Dialog open={showRenewal} onOpenChange={setShowRenewal}>
      <DialogContent className="max-w-md bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
        {renewingMember && (
          <>
            {/* Header */}
            <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-6 text-white">
              <div className="absolute inset-0 bg-black opacity-20"></div>
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
              <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
              
              <div className="relative z-10">
                <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                  Renew Membership
                </DialogTitle>
                <DialogDescription className="text-green-100">
                  Renew membership for {renewingMember.name}
                </DialogDescription>
              </div>
            </div>

            {/* Renewal Form */}
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Select Plan</Label>
                <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors">
                    <SelectValue placeholder="Choose a plan" />
                  </SelectTrigger>
                  <SelectContent>
                    {plans.map((plan: any) => (
                      <SelectItem key={plan.id} value={plan.name}>
                        <div className="flex items-center justify-between w-full">
                          <span>{plan.name}</span>
                          <span className="text-sm text-gray-500">AED {plan.price}/month</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Number of Months</Label>
                <Select value={selectedMonths} onValueChange={setSelectedMonths}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Month</SelectItem>
                    <SelectItem value="3">3 Months</SelectItem>
                    <SelectItem value="6">6 Months</SelectItem>
                    <SelectItem value="12">12 Months</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Calculation */}
              {selectedPlan && (
                <div className="p-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-600 font-semibold">Total Price:</span>
                    <span className="text-2xl font-bold text-green-800">
                      AED {plans.find((p: any) => p.name === selectedPlan)?.price * parseInt(selectedMonths) || 0}
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowRenewal(false)
                    setRenewingMember(null)
                    setSelectedPlan("")
                    setSelectedMonths("1")
                  }} 
                  className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </Button>
                <Button 
                  type="button" 
                  onClick={handleRenewal}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <RefreshCw className="w-4 h-4 mr-2" /> Renew Membership
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
}
