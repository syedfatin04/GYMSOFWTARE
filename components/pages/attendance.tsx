"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Clock, Users, LogIn, LogOut, Search, Plus, UserCheck, Calendar, TrendingUp, Activity, Target, Zap, Trophy, Sparkles, Timer, Award, Star, Filter, Download, RefreshCw, Eye, EyeOff,
} from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"
import { toast } from "sonner"

export function AttendancePage() {
  const { attendance, setAttendance, members } = useGym()
  const [search, setSearch] = useState("")
  const [dateFilter, setDateFilter] = useState("2026-02-06")
  const [typeFilter, setTypeFilter] = useState("all")
  const [open, setOpen] = useState(false)

  const todayRecords = attendance.filter((a) => a.date === "2026-02-06")
  const activeNow = todayRecords.filter((a) => !a.checkOut).length
  const totalToday = todayRecords.length
  const avgDuration = todayRecords.filter((a) => a.checkOut).length

  const peakHours = [
    { hour: "6AM", count: 12 },
    { hour: "7AM", count: 18 },
    { hour: "8AM", count: 15 },
    { hour: "9AM", count: 10 },
    { hour: "10AM", count: 8 },
    { hour: "11AM", count: 6 },
    { hour: "12PM", count: 4 },
    { hour: "1PM", count: 5 },
    { hour: "2PM", count: 7 },
    { hour: "3PM", count: 9 },
    { hour: "4PM", count: 14 },
    { hour: "5PM", count: 20 },
    { hour: "6PM", count: 22 },
    { hour: "7PM", count: 16 },
    { hour: "8PM", count: 10 },
    { hour: "9PM", count: 5 },
  ]

  const filtered = attendance
    .filter((a) => dateFilter === "all" || a.date === dateFilter)
    .filter((a) => typeFilter === "all" || a.type === typeFilter)
    .filter((a) => a.memberName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date)
      return b.checkIn.localeCompare(a.checkIn)
    })

  const handleCheckIn = (fd: FormData) => {
    const memberId = fd.get("memberId") as string
    const member = members.find((m) => m.id === memberId)
    if (!member) return

    const newRecord = {
      id: `A${String(attendance.length + 1).padStart(3, "0")}`,
      memberId,
      memberName: member.name,
      checkIn: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
      checkOut: null,
      date: "2026-02-06",
      type: "member" as const,
    }
    setAttendance((prev) => [newRecord, ...prev])
    toast.success(`${member.name} checked in`)
    setOpen(false)
  }

  const handleCheckOut = (id: string) => {
    setAttendance((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, checkOut: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) }
          : a,
      ),
    )
    toast.success("Checked out successfully")
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Attendance Management
            </h1>
          </div>
          <p className="text-blue-100">Track member check-ins, check-outs, and attendance analytics</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-green-600">Active Now</p>
                <p className="text-2xl font-bold text-green-800">{activeNow}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-600">Total Today</p>
                <p className="text-2xl font-bold text-blue-800">{totalToday}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-purple-600">Avg Duration</p>
                <p className="text-2xl font-bold text-purple-800">{avgDuration}h</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Timer className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-orange-50 to-amber-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-600">Peak Hour</p>
                <p className="text-2xl font-bold text-orange-800">6PM</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Peak Hours Chart */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
            <Activity className="w-5 h-5 text-gray-600" />
            Peak Hours Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={peakHours}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#059669" stopOpacity={1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} stroke="#6b7280" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6b7280" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }} />
              <Bar dataKey="count" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Filters and Actions */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardContent className="relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search members..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-64 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 transition-colors"
                />
              </div>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-40 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026-02-06">Today</SelectItem>
                  <SelectItem value="2026-02-05">Yesterday</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="member">Members</SelectItem>
                  <SelectItem value="trainer">Trainers</SelectItem>
                  <SelectItem value="guest">Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button 
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                onClick={() => setOpen(true)}
              >
                <UserCheck className="w-4 h-4 mr-2" /> Quick Check-In
              </Button>
              <Button 
                variant="outline" 
                className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" /> Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Records Table */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "700ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-600" />
            Attendance Records
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="space-y-4">
            {filtered.map((record, index) => (
              <div key={record.id} className="relative overflow-hidden group flex items-center justify-between p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-slide-up" style={{animationDelay: `${index * 50}ms`}}>
                <div className="absolute inset-0 bg-gradient-to-br from-gray-400/5 to-slate-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${record.type === 'member' ? '#10B98120' : record.type === 'trainer' ? '#3B82F620' : '#F59E0B20'}` }}>
                    <UserCheck className="w-6 h-6" style={{ color: record.type === 'member' ? '#10B981' : record.type === 'trainer' ? '#3B82F6' : '#F59E0B' }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-800">{record.memberName}</p>
                      <Badge className={`${record.type === 'member' ? 'bg-emerald-100 text-emerald-700' : record.type === 'trainer' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'} border-0 capitalize text-xs`}>
                        {record.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <LogIn className="w-4 h-4" />
                        <span>{record.checkIn}</span>
                      </div>
                      {record.checkOut && (
                        <div className="flex items-center gap-1">
                          <LogOut className="w-4 h-4" />
                          <span>{record.checkOut}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{record.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative z-10">
                    {!record.checkOut && (
                      <Button 
                        size="sm" 
                        onClick={() => handleCheckOut(record.id)}
                        className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        <LogOut className="w-4 h-4 mr-1" /> Check Out
                      </Button>
                    )}
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
                    >
                      <Eye className="w-4 h-4 mr-1" /> Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Check-In Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
          <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 p-6 text-white">
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
            <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
            
            <div className="relative z-10">
              <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                Quick Check-In
              </DialogTitle>
              <DialogDescription className="text-green-100">
                Select a member to check them in
              </DialogDescription>
            </div>
          </div>
          
          <div className="p-6">
            <form action={handleCheckIn} className="space-y-4">
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-semibold text-green-600">Select Member</Label>
                <Select name="memberId" required>
                  <SelectTrigger className="border-green-300 bg-white/80 backdrop-blur-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all">
                    <SelectValue placeholder="Choose a member" />
                  </SelectTrigger>
                  <SelectContent>
                    {members.map((member) => (
                      <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-center gap-3 pt-4 border-t border-gray-200">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setOpen(false)} 
                  className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-all duration-300"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <UserCheck className="w-4 h-4 mr-2" /> Check In
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
