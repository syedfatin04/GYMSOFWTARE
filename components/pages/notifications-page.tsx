"use client"

import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bell, AlertTriangle, Info, CheckCircle, XCircle, Check, Trash2, BellOff,
  Sparkles, Target, Zap, Trophy, Calendar, Users, DollarSign, Activity, TrendingUp,
  Filter, RefreshCw, Settings, Archive, Eye, EyeOff, Clock, Mail, MessageSquare,
  Volume2, VolumeX, BellRing, Shield, Star, Award, Timer, AlertCircle,
} from "lucide-react"
import { toast } from "sonner"

const typeConfig = {
  warning: { icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50", badge: "bg-amber-100 text-amber-700" },
  info: { icon: Info, color: "text-blue-600", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700" },
  success: { icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", badge: "bg-emerald-100 text-emerald-700" },
  error: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", badge: "bg-red-100 text-red-700" },
}

export function NotificationsPage() {
  const { notifications, setNotifications } = useGym()

  const unread = notifications.filter((n) => !n.read)
  const read = notifications.filter((n) => n.read)

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    )
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success("All notifications marked as read")
  }

  const deleteNotif = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    toast.success("Notification deleted")
  }

  const clearAll = () => {
    setNotifications([])
    toast.success("All notifications cleared")
  }

  const renderNotification = (n: (typeof notifications)[0]) => {
    const config = typeConfig[n.type]
    const Icon = config.icon
    return (
      <div
        key={n.id}
        className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
          n.read ? "bg-card" : `${config.bg} border-transparent`
        }`}
      >
        <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${n.read ? "bg-muted" : config.bg}`}>
          <Icon className={`w-4 h-4 ${config.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className={`text-sm font-medium text-foreground ${!n.read ? "font-semibold" : ""}`}>{n.title}</h4>
            <Badge className={`text-[10px] ${config.badge} border-0`}>{n.type}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
          <p className="text-xs text-muted-foreground mt-1">{n.date}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {!n.read && (
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => markAsRead(n.id)}>
              <Check className="w-4 h-4" />
              <span className="sr-only">Mark as read</span>
            </Button>
          )}
          <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => deleteNotif(n.id)}>
            <Trash2 className="w-4 h-4" />
            <span className="sr-only">Delete notification</span>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <BellRing className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Notification Center
            </h1>
          </div>
          <p className="text-indigo-100">Manage your gym notifications and alerts</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-600">Total Notifications</p>
                <p className="text-2xl font-bold text-blue-800">{notifications.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Bell className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-orange-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-amber-600">Unread</p>
                <p className="text-2xl font-bold text-amber-800">{unread.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-green-600">Read</p>
                <p className="text-2xl font-bold text-green-800">{read.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "400ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 animate-pulse"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-purple-600">Priority</p>
                <p className="text-2xl font-bold text-purple-800">3</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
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
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filter:</span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                  <AlertTriangle className="w-4 h-4 mr-1" /> Warnings
                </Button>
                <Button size="sm" variant="outline" className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                  <Info className="w-4 h-4 mr-1" /> Info
                </Button>
                <Button size="sm" variant="outline" className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                  <CheckCircle className="w-4 h-4 mr-1" /> Success
                </Button>
                <Button size="sm" variant="outline" className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors">
                  <XCircle className="w-4 h-4 mr-1" /> Errors
                </Button>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg transition-all duration-300 hover:scale-105"
                onClick={markAllRead}
                disabled={unread.length === 0}
              >
                <Check className="w-4 h-4 mr-2" /> Mark All Read
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
                onClick={clearAll}
              >
                <Trash2 className="w-4 h-4 mr-2" /> Clear All
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors"
              >
                <Settings className="w-4 h-4 mr-2" /> Settings
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Notifications List */}
      <div className="space-y-6">
        {/* Unread Notifications */}
        {unread.length > 0 && (
          <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "600ms"}}>
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-orange-400/10 animate-pulse"></div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-base font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                Unread Notifications ({unread.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                {unread.map((n, index) => {
                  const config = typeConfig[n.type]
                  const Icon = config.icon
                  return (
                    <div
                      key={n.id}
                      className="relative overflow-hidden group flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-amber-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-slide-up"
                      style={{animationDelay: `${index * 50}ms`}}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-orange-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${config.bg} relative z-10`}>
                        <Icon className={`w-6 h-6 ${config.color}`} />
                        {!n.read && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className={`text-base font-bold text-gray-800 ${!n.read ? "font-bold" : ""}`}>{n.title}</h4>
                          <Badge className={`text-xs ${config.badge} border-0 capitalize`}>
                            {n.type}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{n.date}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{n.message}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              onClick={() => markAsRead(n.id)}
                              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg transition-all duration-300 hover:scale-105"
                            >
                              <Check className="w-4 h-4 mr-1" /> Mark Read
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => deleteNotif(n.id)}
                              className="border-red-300 bg-white/80 backdrop-blur-sm hover:bg-red-50 text-red-600 transition-colors"
                            >
                              <Trash2 className="w-4 h-4 mr-1" /> Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
