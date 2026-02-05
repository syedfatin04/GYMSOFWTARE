"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import type { GymClass } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Plus, Edit, Trash2, Users, Clock, MapPin, UserCheck, AlertCircle, Calendar, DollarSign, Target, Zap, Trophy, Sparkles, Video, Users2, Activity, TrendingUp, Star, Award, Timer, List } from "lucide-react"
import { toast } from "sonner"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function ClassesPage() {
  const { classes, setClasses, trainers, members } = useGym()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<GymClass | null>(null)
  const [view, setView] = useState("weekly")
  const [selectedClass, setSelectedClass] = useState<GymClass | null>(null)
  const [showClassDetails, setShowClassDetails] = useState(false)

  const handleDelete = (id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id))
    toast.success("Class removed")
  }

  const handleMarkAttendance = (id: string) => {
    toast.success("Attendance marked for class")
  }

  const handleSave = (data: Partial<GymClass>) => {
    if (editing) {
      setClasses((prev) => prev.map((c) => c.id === editing.id ? { ...c, ...data } : c))
      toast.success("Class updated")
    } else {
      setClasses((prev) => [...prev, {
        id: `C${String(prev.length + 1).padStart(3, "0")}`,
        name: data.name || "New Class",
        trainerId: data.trainerId || "",
        trainerName: data.trainerName || "",
        day: data.day || "Monday",
        time: data.time || "09:00",
        duration: data.duration || 60,
        capacity: data.capacity || 20,
        enrolled: 0,
        waitlist: 0,
        room: data.room || "Main Hall",
        color: data.color || "#3B82F6",
      }])
      toast.success("Class created")
    }
    setShowForm(false)
    setEditing(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                Classes & Booking
              </h1>
            </div>
            <Button 
              className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-900 shadow-lg transition-all duration-300 hover:scale-105" 
              onClick={() => { setEditing(null); setShowForm(true) }}
            >
              <Plus className="w-4 h-4 mr-2" /> Add Class
            </Button>
          </div>
          <p className="text-purple-100">Manage gym classes, schedules, and member bookings</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-600">Total Classes</p>
                <p className="text-2xl font-bold text-blue-800">{classes.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-green-600">Total Members</p>
                <p className="text-2xl font-bold text-green-800">{classes.reduce((sum, c) => sum + c.enrolled, 0)}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Users2 className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-purple-600">Waitlist</p>
                <p className="text-2xl font-bold text-purple-800">{classes.reduce((sum, c) => sum + c.waitlist, 0)}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-orange-50 to-amber-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-600">Avg Capacity</p>
                <p className="text-2xl font-bold text-orange-800">
                  {classes.length > 0 ? Math.round((classes.reduce((sum, c) => sum + (c.enrolled / c.capacity) * 100, 0) / classes.length)) : 0}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* View Tabs */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <Tabs value={view} onValueChange={setView} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-gray-100 to-slate-100 rounded-xl p-1">
              <TabsTrigger value="weekly" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                <Calendar className="w-4 h-4 mr-2" /> Weekly View
              </TabsTrigger>
              <TabsTrigger value="list" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                <List className="w-4 h-4 mr-2" /> List View
              </TabsTrigger>
              <TabsTrigger value="calendar" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">
                <Calendar className="w-4 h-4 mr-2" /> Calendar View
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="relative z-10">
          {view === "weekly" ? (
            /* Weekly Calendar */
            <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
              {DAYS.map((day) => {
                const dayClasses = classes.filter((c) => c.day === day)
                return (
                  <div key={day} className="flex flex-col gap-2">
                    <div className="text-center py-3 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
                      <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{day.substring(0, 3)}</span>
                    </div>
                    {dayClasses.length === 0 && (
                      <div className="text-center py-8 text-xs text-muted-foreground bg-gray-50 rounded-lg border border-gray-200">No classes</div>
                    )}
                    {dayClasses.map((cls) => (
                      <Card
                        key={cls.id}
                        className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 animate-slide-up"
                        style={{ borderLeft: `4px solid ${cls.color}` }}
                        onClick={() => { setEditing(cls); setShowForm(true) }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50"></div>
                        <CardContent className="p-4 flex flex-col gap-2 relative z-10">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-sm text-gray-800 leading-tight">{cls.name}</p>
                            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cls.color}20` }}>
                              <Star className="w-3 h-3" style={{ color: cls.color }} />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Clock className="w-3 h-3" /> {cls.time} ({cls.duration}m)
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <MapPin className="w-3 h-3" /> {cls.room}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Users className="w-3 h-3" /> {cls.enrolled}/{cls.capacity}
                          </div>
                          <div className="mt-2">
                            <Progress value={(cls.enrolled / cls.capacity) * 100} className="h-2" />
                          </div>
                          <div className="flex gap-1 mt-2">
                            <Button size="sm" variant="outline" className="h-6 px-2 text-xs" onClick={(e) => { e.stopPropagation(); handleMarkAttendance(cls.id) }}>
                              <UserCheck className="w-3 h-3 mr-1" /> Mark
                            </Button>
                            <Button size="sm" variant="outline" className="h-6 px-2 text-xs" onClick={(e) => { e.stopPropagation(); setEditing(cls); setShowForm(true) }}>
                              <Edit className="w-3 h-3 mr-1" /> Edit
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )
              })}
            </div>
          ) : view === "list" ? (
            /* List View */
            <div className="space-y-4">
              {classes.map((cls, index) => (
                <Card
                  key={cls.id}
                  className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-[1.02] animate-slide-up"
                  style={{ borderLeft: `4px solid ${cls.color}` }}
                  onClick={() => { setEditing(cls); setShowForm(true) }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50"></div>
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${cls.color}20` }}>
                          <Award className="w-6 h-6" style={{ color: cls.color }} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{cls.name}</h3>
                          <p className="text-sm text-gray-600">{cls.day} • {cls.time} ({cls.duration}m)</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); handleMarkAttendance(cls.id) }}>
                          <UserCheck className="w-4 h-4 mr-2" /> Mark Attendance
                        </Button>
                        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); setSelectedClass(cls); setShowClassDetails(true) }}>
                          <Users className="w-4 h-4 mr-2" /> View
                        </Button>
                        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); setEditing(cls); setShowForm(true) }}>
                          <Edit className="w-4 h-4 mr-2" /> Edit
                        </Button>
                        <Button size="sm" variant="destructive" onClick={(e) => { e.stopPropagation(); handleDelete(cls.id) }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-500" />
                        <div>
                          <p className="text-xs text-gray-500">Enrolled</p>
                          <p className="text-sm font-semibold text-gray-800">{cls.enrolled}/{cls.capacity}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-500">Room</p>
                          <p className="text-sm font-semibold text-gray-800">{cls.room}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4 text-orange-500" />
                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="text-sm font-semibold text-gray-800">{cls.duration} min</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-500" />
                        <div>
                          <p className="text-xs text-gray-500">Capacity</p>
                          <p className="text-sm font-semibold text-gray-800">{Math.round((cls.enrolled / cls.capacity) * 100)}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <Progress value={(cls.enrolled / cls.capacity) * 100} className="h-3" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            /* Calendar View */
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">Calendar view coming soon...</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Class Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
          <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 p-6 text-white">
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
            <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
            
            <div className="relative z-10">
              <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                {editing ? "Edit Class" : "Add New Class"}
              </DialogTitle>
              <DialogDescription className="text-purple-100">
                {editing ? "Update class information" : "Fill in the details below"}
              </DialogDescription>
            </div>
          </div>
          
          <div className="p-6">
            <form onSubmit={(e) => { e.preventDefault(); handleSave(editing || {}); }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Class Name</Label>
                  <Input name="name" defaultValue={editing?.name} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Trainer</Label>
                  <Select name="trainerId" defaultValue={editing?.trainerId}>
                    <SelectTrigger className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {trainers.map((t) => (
                        <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Day</Label>
                  <Select name="day" defaultValue={editing?.day}>
                    <SelectTrigger className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DAYS.map((day) => (
                        <SelectItem key={day} value={day}>{day}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Time</Label>
                  <Input name="time" type="time" defaultValue={editing?.time} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Duration (min)</Label>
                  <Input name="duration" type="number" defaultValue={editing?.duration || 60} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold text-purple-600">Capacity</Label>
                  <Input name="capacity" type="number" defaultValue={editing?.capacity || 20} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
                <div className="flex flex-col gap-2 col-span-2">
                  <Label className="text-sm font-semibold text-purple-600">Room</Label>
                  <Input name="room" defaultValue={editing?.room} className="border-purple-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" />
                </div>
              </div>
              <div className="flex justify-center gap-3 pt-4 border-t border-gray-200">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowForm(false)} 
                  className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-all duration-300"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <Sparkles className="w-4 h-4 mr-2" /> {editing ? "Update" : "Add"} Class
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Class Details Dialog */}
      <Dialog open={showClassDetails} onOpenChange={setShowClassDetails}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-50 to-white border-0 shadow-2xl">
          {selectedClass && (
            <>
              {/* Header */}
              <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 text-white">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
                <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
                
                <div className="relative z-10">
                  <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                    {selectedClass.name} - Class Details
                  </DialogTitle>
                  <DialogDescription className="text-blue-100">
                    Manage class members and enrollment
                  </DialogDescription>
                </div>
              </div>

              {/* Class Info */}
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
                    <Calendar className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="text-sm text-blue-600 font-semibold">Schedule</p>
                      <p className="text-lg font-bold text-blue-800">{selectedClass.day} • {selectedClass.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                    <Users className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="text-sm text-green-600 font-semibold">Capacity</p>
                      <p className="text-lg font-bold text-green-800">{selectedClass.enrolled}/{selectedClass.capacity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
                    <MapPin className="w-8 h-8 text-purple-600" />
                    <div>
                      <p className="text-sm text-purple-600 font-semibold">Location</p>
                      <p className="text-lg font-bold text-purple-800">{selectedClass.room}</p>
                    </div>
                  </div>
                </div>

                {/* Members Management */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Enrolled Members
                    </h3>
                    <Button 
                      onClick={() => {
                        // Simulate adding a random member to class
                        const availableMembers = members.filter(m => 
                          !Array.from({length: selectedClass.enrolled}, (_, i) => `Member ${i + 1}`).includes(m.name)
                        ).slice(0, 5)
                        if (availableMembers.length > 0) {
                          const randomMember = availableMembers[Math.floor(Math.random() * availableMembers.length)]
                          setClasses(prev => prev.map(c => 
                            c.id === selectedClass.id 
                              ? { ...c, enrolled: c.enrolled + 1 }
                              : c
                          ))
                          setSelectedClass(prev => prev ? { ...prev, enrolled: prev.enrolled + 1 } : null)
                          toast.success(`${randomMember.name} added to ${selectedClass.name}`)
                        } else {
                          toast.error("No available members to add")
                        }
                      }}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Add Member
                    </Button>
                  </div>

                  {/* Members List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {Array.from({length: Math.min(selectedClass.enrolled, members.length)}, (_, i) => {
                      const member = members[i % members.length]
                      return (
                        <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                  {member.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-800">{member.name}</h4>
                                  <p className="text-sm text-gray-600">{member.email}</p>
                                  <Badge className="mt-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0">
                                    {member.plan}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={() => toast.success(`Editing ${member.name}`)}
                                  className="hover:bg-blue-100 transition-colors"
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive" 
                                  onClick={() => {
                                    setClasses(prev => prev.map(c => 
                                      c.id === selectedClass.id 
                                        ? { ...c, enrolled: Math.max(0, c.enrolled - 1) }
                                        : c
                                    ))
                                    setSelectedClass(prev => prev ? { ...prev, enrolled: Math.max(0, prev.enrolled - 1) } : null)
                                    toast.success(`${member.name} removed from ${selectedClass.name}`)
                                  }}
                                  className="hover:bg-red-100 transition-colors"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>

                  {selectedClass.enrolled === 0 && (
                    <div className="text-center py-12">
                      <Users className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-500">No members enrolled in this class yet.</p>
                      <p className="text-sm text-gray-400 mt-2">Click "Add Member" to enroll members.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
