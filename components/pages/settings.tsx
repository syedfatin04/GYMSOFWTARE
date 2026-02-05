"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Settings, User, Building, Shield, Database, RefreshCw,
  Sparkles, Target, Zap, Trophy,
} from "lucide-react"
import { toast } from "sonner"

export function SettingsPage() {
  const { user } = useAuth()
  const { resetData } = useGym()
  const [gymName, setGymName] = useState("Saqr Gym")
  const [gymEmail, setGymEmail] = useState("info@saqrgym.com")
  const [gymPhone, setGymPhone] = useState("+966 50 000 0000")
  const [gymAddress, setGymAddress] = useState("Riyadh, Saudi Arabia")
  const [currency, setCurrency] = useState("AED")
  const [taxRate, setTaxRate] = useState("15")

  const handleSaveProfile = () => toast.success("Profile settings saved")
  const handleSaveGym = () => toast.success("Gym settings saved")
  const handleResetData = () => {
    resetData()
    toast.success("Demo data has been reset to defaults")
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-600 via-slate-600 to-zinc-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Settings & Configuration
            </h1>
          </div>
          <p className="text-gray-100">Manage your gym settings and preferences</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-gray-50 to-slate-100 border-0 shadow-lg">
          <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r from-gray-600 to-slate-600 data-[state=active]:text-white">Profile</TabsTrigger>
          <TabsTrigger value="gym" className="data-[state=active]:bg-gradient-to-r from-gray-600 to-slate-600 data-[state=active]:text-white">Gym Info</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-gradient-to-r from-gray-600 to-slate-600 data-[state=active]:text-white">Security</TabsTrigger>
          <TabsTrigger value="system" className="data-[state=active]:bg-gradient-to-r from-gray-600 to-slate-600 data-[state=active]:text-white">System</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 animate-pulse"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Profile Settings</CardTitle>
                  <CardDescription className="text-gray-600">Manage your account information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="s-name" className="text-sm font-semibold text-gray-700">Full Name</Label>
                  <Input id="s-name" defaultValue={user?.name || ""} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s-email" className="text-sm font-semibold text-gray-700">Email</Label>
                  <Input id="s-email" type="email" defaultValue={user?.email || ""} className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s-role" className="text-sm font-semibold text-gray-700">Role</Label>
                  <Input id="s-role" defaultValue={user?.role || ""} disabled className="border-gray-300 bg-gray-100" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s-phone" className="text-sm font-semibold text-gray-700">Phone</Label>
                  <Input id="s-phone" defaultValue="+966 50 000 0000" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" />
                </div>
              </div>
              <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg transition-all duration-300 hover:scale-105">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gym" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Building className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <CardTitle className="text-base">Gym Information</CardTitle>
                  <CardDescription>Business details and configuration</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="g-name">Gym Name</Label>
                  <Input id="g-name" value={gymName} onChange={(e) => setGymName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="g-email">Business Email</Label>
                  <Input id="g-email" value={gymEmail} onChange={(e) => setGymEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="g-phone">Business Phone</Label>
                  <Input id="g-phone" value={gymPhone} onChange={(e) => setGymPhone(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="g-address">Address</Label>
                  <Input id="g-address" value={gymAddress} onChange={(e) => setGymAddress(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="g-currency">Currency</Label>
                  <Input id="g-currency" value={currency} onChange={(e) => setCurrency(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="g-tax">Tax Rate (%)</Label>
                  <Input id="g-tax" type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
                </div>
              </div>
              <Button onClick={handleSaveGym}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-base">Security</CardTitle>
                  <CardDescription>Password and access settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="s-current">Current Password</Label>
                  <Input id="s-current" type="password" />
                </div>
                <div />
                <div className="space-y-2">
                  <Label htmlFor="s-new">New Password</Label>
                  <Input id="s-new" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s-confirm">Confirm Password</Label>
                  <Input id="s-confirm" type="password" />
                </div>
              </div>
              <Button onClick={() => toast.success("Password updated")}>Update Password</Button>

              <div className="pt-6 border-t">
                <h4 className="text-sm font-semibold text-foreground mb-3">Active Sessions</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm font-medium text-foreground">Current Session</p>
                      <p className="text-xs text-muted-foreground">Chrome on macOS - Riyadh, SA</p>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700 border-0">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm font-medium text-foreground">Mobile App</p>
                      <p className="text-xs text-muted-foreground">iPhone 15 Pro - Last active 2 hours ago</p>
                    </div>
                    <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">Revoke</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="mt-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Database className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">System Information</CardTitle>
                    <CardDescription>Application details and diagnostics</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Application", value: "Saqr Gym Software" },
                    { label: "Version", value: "1.0.0 (Demo)" },
                    { label: "Environment", value: "Development" },
                    { label: "Data Mode", value: "Mock / In-Memory" },
                    { label: "Built With", value: "Next.js 16 + React 19" },
                    { label: "UI Library", value: "shadcn/ui + Tailwind CSS" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center py-2 border-b">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-medium text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-red-600">Reset Demo Data</CardTitle>
                    <CardDescription>Reset all data to the original demo values</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  This will reset all members, invoices, attendance, and other data back to the original demo state. This action cannot be undone.
                </p>
                <Button variant="destructive" onClick={handleResetData}>
                  <RefreshCw className="w-4 h-4 mr-2" /> Reset All Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
