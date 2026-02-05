"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import type { MembershipPlan } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Users, DollarSign, Percent, Crown, Sparkles, Target, Zap, Trophy } from "lucide-react"
import { toast } from "sonner"

export function MembershipsPage() {
  const { plans, setPlans } = useGym()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<MembershipPlan | null>(null)

  const handleDelete = (id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id))
    toast.success("Plan deleted")
  }

  const handleSave = (data: Partial<MembershipPlan>) => {
    if (editing) {
      setPlans((prev) => prev.map((p) => p.id === editing.id ? { ...p, ...data } : p))
      toast.success("Plan updated")
    } else {
      setPlans((prev) => [...prev, {
        id: `P${String(prev.length + 1).padStart(3, "0")}`,
        name: data.name || "New Plan",
        duration: data.duration || "1 month",
        price: data.price || 0,
        features: data.features || [],
        isActive: true,
        memberCount: 0,
        autoRenew: data.autoRenew || false,
        isTrial: data.isTrial || false,
        isCorporate: data.isCorporate || false,
        tax: data.tax || 15,
        discount: data.discount || 0,
      }])
      toast.success("Plan created")
    }
    setShowForm(false)
    setEditing(null)
  }

  const totalRevenue = plans.reduce((s, p) => s + p.price * p.memberCount, 0)

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Crown className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Membership Plans
            </h1>
          </div>
          <p className="text-amber-100">Manage and customize membership plans for your gym</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-blue-700 font-bold flex items-center gap-2">
                <Target className="w-4 h-4" />
                Active Plans
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">{plans.filter((p) => p.isActive).length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg animate-bounce">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-emerald-700 font-bold flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                Total Subscribers
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent animate-pulse">{plans.reduce((s, p) => s + p.memberCount, 0)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-amber-700 font-bold flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Revenue Impact
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent animate-pulse">AED {totalRevenue.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between animate-slide-up" style={{animationDelay: "300ms"}}>
        <h3 className="text-lg font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent flex items-center gap-2">
          <Crown className="w-5 h-5 text-amber-600" />
          Membership Plans
        </h3>
        <Button className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg transition-all duration-300 hover:scale-105" onClick={() => { setEditing(null); setShowForm(true) }}>
          <Plus className="w-4 h-4 mr-2" /> New Plan
        </Button>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {plans.map((plan, index) => (
          <Card key={plan.id} className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-white to-gray-50 hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up" style={{animationDelay: `${400 + index * 100}ms`}}>
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-orange-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-base font-bold text-gray-800">{plan.name}</CardTitle>
                  {plan.isTrial && <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 text-xs font-bold shadow-sm animate-pulse">Trial</Badge>}
                  {plan.isCorporate && <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 text-xs font-bold shadow-sm">Corp</Badge>}
                </div>
                <Badge className={`border-0 font-bold ${plan.isActive ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-sm" : "bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-sm"}`}>
                  {plan.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-foreground">AED {plan.price}</span>
                <span className="text-sm text-muted-foreground">/ {plan.duration}</span>
              </div>

              <div className="flex flex-col gap-2">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                <div className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {plan.memberCount} members</div>
                <div className="flex items-center gap-1"><Percent className="w-3.5 h-3.5" /> {plan.discount}% off</div>
                <div className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> {plan.tax}% tax</div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <span className="text-xs text-muted-foreground">Auto-renew</span>
                <Switch checked={plan.autoRenew} onCheckedChange={(v) => setPlans((prev) => prev.map((p) => p.id === plan.id ? { ...p, autoRenew: v } : p))} />
                <div className="ml-auto flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditing(plan); setShowForm(true) }}><Edit className="w-3.5 h-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(plan.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Plan" : "New Plan"}</DialogTitle>
            <DialogDescription>Configure the membership plan details</DialogDescription>
          </DialogHeader>
          <PlanForm plan={editing} onSave={handleSave} onCancel={() => setShowForm(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PlanForm({ plan, onSave, onCancel }: { plan: MembershipPlan | null; onSave: (d: Partial<MembershipPlan>) => void; onCancel: () => void }) {
  const [name, setName] = useState(plan?.name || "")
  const [duration, setDuration] = useState(plan?.duration || "1 month")
  const [price, setPrice] = useState(plan?.price?.toString() || "")
  const [features, setFeatures] = useState(plan?.features?.join(", ") || "")
  const [tax, setTax] = useState(plan?.tax?.toString() || "15")
  const [discount, setDiscount] = useState(plan?.discount?.toString() || "0")
  const [autoRenew, setAutoRenew] = useState(plan?.autoRenew || false)

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ name, duration, price: Number(price), features: features.split(",").map((f) => f.trim()).filter(Boolean), tax: Number(tax), discount: Number(discount), autoRenew }) }} className="flex flex-col gap-4 mt-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2"><Label>Plan Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
        <div className="flex flex-col gap-2"><Label>Duration</Label><Input value={duration} onChange={(e) => setDuration(e.target.value)} /></div>
        <div className="flex flex-col gap-2"><Label>Price (AED)</Label><Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
        <div className="flex flex-col gap-2"><Label>Tax %</Label><Input type="number" value={tax} onChange={(e) => setTax(e.target.value)} /></div>
        <div className="flex flex-col gap-2"><Label>Discount %</Label><Input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} /></div>
        <div className="flex items-center gap-2 pt-6"><Switch checked={autoRenew} onCheckedChange={setAutoRenew} /><Label>Auto-Renew</Label></div>
      </div>
      <div className="flex flex-col gap-2"><Label>Features (comma separated)</Label><Input value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="Gym access, Group classes, etc." /></div>
      <div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={onCancel}>Cancel</Button><Button type="submit" className="bg-primary text-primary-foreground">Save Plan</Button></div>
    </form>
  )
}
