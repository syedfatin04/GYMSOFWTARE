"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import {
  Users, UserPlus, Edit, Trash2, Eye, EyeOff, Shield, Key, Mail, Phone, Calendar,
  Search, Filter, RefreshCw, Lock, Unlock, CheckCircle, XCircle, AlertCircle,
  Sparkles, Target, Zap, Trophy, Award, Star, Activity, TrendingUp, UserCheck,
  UserX, Settings, LogOut, LogIn, UserCircle, Crown, Briefcase, Clock,
} from "lucide-react"
import { toast } from "sonner"

interface User {
  id: string
  name: string
  email: string
  phone: string
  role: "admin" | "manager" | "staff" | "trainer"
  status: "active" | "inactive" | "suspended"
  lastLogin: string
  createdDate: string
  permissions: string[]
  avatar?: string
}

const roleConfig = {
  admin: { color: "bg-purple-100 text-purple-700", icon: Crown, label: "Administrator" },
  manager: { color: "bg-blue-100 text-blue-700", icon: Briefcase, label: "Manager" },
  staff: { color: "bg-green-100 text-green-700", icon: UserCheck, label: "Staff" },
  trainer: { color: "bg-orange-100 text-orange-700", icon: Trophy, label: "Trainer" },
}

const statusConfig = {
  active: { color: "bg-emerald-100 text-emerald-700", icon: CheckCircle, label: "Active" },
  inactive: { color: "bg-gray-100 text-gray-700", icon: XCircle, label: "Inactive" },
  suspended: { color: "bg-red-100 text-red-700", icon: AlertCircle, label: "Suspended" },
}

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "USR001",
      name: "Ahmed Al Saqr",
      email: "ahmed@saqrgym.com",
      phone: "+971 50 123 4567",
      role: "admin",
      status: "active",
      lastLogin: "2026-02-06 09:30",
      createdDate: "2023-01-15",
      permissions: ["all"],
    },
    {
      id: "USR002",
      name: "Sarah Johnson",
      email: "sarah@saqrgym.com",
      phone: "+971 50 234 5678",
      role: "manager",
      status: "active",
      lastLogin: "2026-02-06 08:45",
      createdDate: "2023-03-20",
      permissions: ["members", "classes", "reports"],
    },
    {
      id: "USR003",
      name: "Mike Wilson",
      email: "mike@saqrgym.com",
      phone: "+971 50 345 6789",
      role: "trainer",
      status: "active",
      lastLogin: "2026-02-05 18:20",
      createdDate: "2023-06-10",
      permissions: ["classes", "attendance"],
    },
    {
      id: "USR004",
      name: "Lisa Chen",
      email: "lisa@saqrgym.com",
      phone: "+971 50 456 7890",
      role: "staff",
      status: "inactive",
      lastLogin: "2026-01-28 14:15",
      createdDate: "2023-08-15",
      permissions: ["attendance", "inventory"],
    },
    {
      id: "USR005",
      name: "John Davis",
      email: "john@saqrgym.com",
      phone: "+971 50 567 8901",
      role: "trainer",
      status: "suspended",
      lastLogin: "2026-01-15 10:30",
      createdDate: "2023-09-05",
      permissions: ["classes"],
    },
  ])

  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [open, setOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "staff" as "admin" | "manager" | "staff" | "trainer",
    status: "active" as "active" | "inactive" | "suspended",
    password: "",
    permissions: [] as string[],
  })

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                       user.email.toLowerCase().includes(search.toLowerCase()) ||
                       user.phone.includes(search)
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const handleCreateUser = () => {
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields")
      return
    }

    const newUser: User = {
      id: `USR${String(users.length + 1).padStart(3, "0")}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      status: formData.status,
      lastLogin: "Never",
      createdDate: new Date().toISOString().split("T")[0],
      permissions: formData.permissions,
    }

    setUsers([...users, newUser])
    toast.success("User created successfully")
    setOpen(false)
    resetForm()
  }

  const handleUpdateUser = () => {
    if (!editingUser || !formData.name || !formData.email) {
      toast.error("Please fill in all required fields")
      return
    }

    setUsers(users.map((user) => 
      user.id === editingUser.id 
        ? { ...user, ...formData, lastLogin: user.lastLogin }
        : user
    ))
    toast.success("User updated successfully")
    setOpen(false)
    setEditingUser(null)
    resetForm()
  }

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((user) => user.id !== id))
    toast.success("User deleted successfully")
  }

  const handleToggleStatus = (id: string) => {
    setUsers(users.map((user) => 
      user.id === id 
        ? { ...user, status: user.status === "active" ? "inactive" : "active" }
        : user
    ))
    toast.success("User status updated")
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "staff",
      status: "active",
      password: "",
      permissions: [],
    })
    setShowPassword(false)
  }

  const openEditDialog = (user: User) => {
    setEditingUser(user)
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      password: "",
      permissions: user.permissions,
    })
    setOpen(true)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              User Management
            </h1>
          </div>
          <p className="text-blue-100">Manage gym staff, trainers, and administrators</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-600">Total Users</p>
                <p className="text-2xl font-bold text-blue-800">{users.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-green-600">Active Users</p>
                <p className="text-2xl font-bold text-green-800">{users.filter(u => u.status === "active").length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-purple-600">Admins</p>
                <p className="text-2xl font-bold text-purple-800">{users.filter(u => u.role === "admin").length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-orange-50 to-amber-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-amber-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-600">Trainers</p>
                <p className="text-2xl font-bold text-orange-800">{users.filter(u => u.role === "trainer").length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "500ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardContent className="relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="trainer">Trainer</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => { resetForm(); setEditingUser(null); setOpen(true); }} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:scale-105">
                <UserPlus className="w-4 h-4 mr-2" /> Add User
              </Button>
              <Button variant="outline" className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-600" />
            User Accounts ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="space-y-4">
            {filteredUsers.map((user, index) => {
              const roleInfo = roleConfig[user.role]
              const statusInfo = statusConfig[user.status]
              const RoleIcon = roleInfo.icon
              const StatusIcon = statusInfo.icon
              
              return (
                <div
                  key={user.id}
                  className="relative overflow-hidden group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-slide-up"
                  style={{animationDelay: `${index * 50}ms`}}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-400/5 to-slate-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center shrink-0 relative z-10">
                    <UserCircle className="w-6 h-6 text-blue-600" />
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full ${
                      user.status === "active" ? "bg-green-500" : 
                      user.status === "inactive" ? "bg-gray-500" : "bg-red-500"
                    }`}></div>
                  </div>
                  
                  <div className="flex-1 min-w-0 relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-base font-bold text-gray-800">{user.name}</h4>
                      <Badge className={`text-xs ${roleInfo.color} border-0 capitalize flex items-center gap-1`}>
                        <RoleIcon className="w-3 h-3" />
                        {roleInfo.label}
                      </Badge>
                      <Badge className={`text-xs ${statusInfo.color} border-0 capitalize flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusInfo.label}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Created: {user.createdDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Last login: {user.lastLogin}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 relative z-10">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => openEditDialog(user)}
                      className="border-blue-300 bg-white/80 backdrop-blur-sm hover:bg-blue-50 text-blue-600 transition-colors"
                    >
                      <Edit className="w-4 h-4 mr-1" /> Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleToggleStatus(user.id)}
                      className={`${
                        user.status === "active" 
                          ? "border-orange-300 bg-white/80 backdrop-blur-sm hover:bg-orange-50 text-orange-600" 
                          : "border-green-300 bg-white/80 backdrop-blur-sm hover:bg-green-50 text-green-600"
                      } transition-colors`}
                    >
                      {user.status === "active" ? <Lock className="w-4 h-4 mr-1" /> : <Unlock className="w-4 h-4 mr-1" />}
                      {user.status === "active" ? "Disable" : "Enable"}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleDeleteUser(user.id)}
                      className="border-red-300 bg-white/80 backdrop-blur-sm hover:bg-red-50 text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 mr-1" /> Delete
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit User Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCircle className="w-5 h-5 text-blue-600" />
              {editingUser ? "Edit User" : "Create New User"}
            </DialogTitle>
            <DialogDescription>
              {editingUser ? "Update user information and permissions" : "Add a new user to the gym management system"}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Enter email"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <Select value={formData.role} onValueChange={(value: any) => setFormData({...formData, role: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="trainer">Trainer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({...formData, status: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {!editingUser && (
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="Enter password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            )}
            
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={editingUser ? handleUpdateUser : handleCreateUser}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                {editingUser ? "Update User" : "Create User"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
