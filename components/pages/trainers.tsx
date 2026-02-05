"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import type { Trainer } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Star, DollarSign, Clock, CalendarDays, Sparkles, Target, Zap, Trophy } from "lucide-react"
import { toast } from "sonner"

export function TrainersPage() {
  const { trainers, setTrainers } = useGym()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Trainer | null>(null)

  const handleDelete = (id: string) => {
    setTrainers((prev) => prev.filter((t) => t.id !== id))
    toast.success("Staff member removed")
  }

  const handleSave = (data: Partial<Trainer>) => {
    if (editing) {
      setTrainers((prev) => prev.map((t) => t.id === editing.id ? { ...t, ...data } : t))
      toast.success("Trainer updated")
    } else {
      setTrainers((prev) => [...prev, {
        id: `T${String(prev.length + 1).padStart(3, "0")}`,
        name: data.name || "New Trainer",
        email: data.email || "",
        phone: data.phone || "",
        photo: "",
        role: data.role || "Trainer",
        salaryType: data.salaryType || "fixed",
        salary: data.salary || 0,
        classesCount: 0,
        attendanceRate: 100,
        revenueGenerated: 0,
        rating: 5.0,
        workingHours: data.workingHours || "9AM - 5PM",
        specialization: data.specialization || "",
      }])
      toast.success("Trainer added")
    }
    setShowForm(false)
    setEditing(null)
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Star className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Trainers & Staff
            </h1>
          </div>
          <p className="text-indigo-100">Manage your gym's professional team and trainers</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>

      {/* Add Trainer Button */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Team Management</h2>
            <p className="text-sm text-gray-600">Add and manage trainers and staff members</p>
          </div>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Trainer/Staff
        </Button>
      </div>

      {/* Trainer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {trainers.map((trainer, i) => (
          <Card key={trainer.id} className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-white to-gray-50 hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-5 relative z-10">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-bold text-xl shadow-lg">
                    {trainer.name.replace("Coach ", "").charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-800 text-lg">{trainer.name}</h4>
                  <p className="text-sm text-gray-600 font-medium">{trainer.role}</p>
                  <Badge className="mt-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 text-xs font-bold shadow-sm">{trainer.specialization}</Badge>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-100 transition-colors" onClick={() => { setEditing(trainer); setShowForm(true) }}><Edit className="w-3.5 h-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-red-100 transition-colors" onClick={() => handleDelete(trainer.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className="text-gray-800 font-bold">{trainer.rating}</span>
                  <span className="text-gray-600">rating</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CalendarDays className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-800 font-medium">{trainer.classesCount}</span>
                  <span className="text-gray-600">classes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span className="text-gray-800 font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">AED {trainer.salary.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">{trainer.workingHours}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-600 font-semibold">Attendance Rate</span>
                  <span className="font-bold text-gray-800">{trainer.attendanceRate}%</span>
                </div>
                <Progress value={trainer.attendanceRate} className="h-2" />
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xs text-gray-600 font-semibold">Revenue Generated</span>
                <span className="text-sm font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">AED {trainer.revenueGenerated.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="border-0 shadow-2xl bg-gradient-to-br from-gray-50 to-slate-100">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{editing ? "Edit Staff" : "Add New Staff"}</DialogTitle>
            <DialogDescription className="text-gray-600">Enter staff details below</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            handleSave({
              name: fd.get("name") as string,
              email: fd.get("email") as string,
              phone: fd.get("phone") as string,
              role: fd.get("role") as string,
              salaryType: fd.get("salaryType") as "fixed" | "commission",
              salary: Number(fd.get("salary")),
              workingHours: fd.get("hours") as string,
              specialization: fd.get("spec") as string,
            })
          }} className="flex flex-col gap-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Name</Label><Input name="name" defaultValue={editing?.name} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" required /></div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Email</Label><Input name="email" defaultValue={editing?.email} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Phone</Label><Input name="phone" defaultValue={editing?.phone} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Role</Label><Input name="role" defaultValue={editing?.role} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-semibold text-gray-700">Salary Type</Label>
                <Select name="salaryType" defaultValue={editing?.salaryType || "fixed"}>
                  <SelectTrigger className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 transition-colors"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed">Fixed</SelectItem>
                    <SelectItem value="commission">Commission</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Salary (AED)</Label><Input name="salary" type="number" defaultValue={editing?.salary} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Working Hours</Label><Input name="hours" defaultValue={editing?.workingHours} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
              <div className="flex flex-col gap-2"><Label className="text-sm font-semibold text-gray-700">Specialization</Label><Input name="spec" defaultValue={editing?.specialization} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all" /></div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">Cancel</Button>
              <Button type="submit" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:scale-105">Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
