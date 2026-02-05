"use client"

import { useState } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Package, Search, Plus, AlertTriangle, PackageCheck, PackageX,
  Sparkles, Target, Zap, Trophy,
} from "lucide-react"
import { toast } from "sonner"

export function InventoryPage() {
  const { inventory, setInventory } = useGym()
  const [search, setSearch] = useState("")
  const [open, setOpen] = useState(false)

  const totalItems = inventory.length
  const lowStock = inventory.filter((i) => i.stock <= i.minStock).length
  const totalValue = inventory.reduce((s, i) => s + i.stock * i.price, 0)

  const filtered = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()),
  )

  const handleAdd = (fd: FormData) => {
    const newItem = {
      id: `INV${String(inventory.length + 1).padStart(3, "0")}`,
      name: fd.get("name") as string,
      category: fd.get("category") as string,
      stock: Number(fd.get("stock")),
      minStock: Number(fd.get("minStock")),
      price: Number(fd.get("price")),
      supplier: fd.get("supplier") as string,
      lastRestocked: new Date().toISOString().split("T")[0],
    }
    setInventory((prev) => [...prev, newItem])
    toast.success("Item added to inventory")
    setOpen(false)
  }

  const handleRestock = (id: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: item.stock + 10, lastRestocked: "2026-02-06" }
          : item,
      ),
    )
    toast.success("Item restocked +10")
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Inventory Management
            </h1>
          </div>
          <p className="text-purple-100">Track and manage all gym equipment and supplies efficiently</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-bold flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Total Items
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">{totalItems}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg animate-bounce">
                <Package className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-red-50 to-orange-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-orange-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700 font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Low Stock Items
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent animate-pulse">{lowStock}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-400/20 animate-pulse"></div>
          <CardContent className="pt-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-700 font-bold flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  Total Value
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent animate-pulse">AED {totalValue.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg animate-bounce">
                <PackageCheck className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-gray-50 to-slate-100 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: "300ms"}}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-400/10 to-slate-400/10 animate-pulse"></div>
        <CardHeader className="relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <CardTitle className="text-base font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent flex items-center gap-2">
              <Package className="w-5 h-5 text-gray-600" />
              Inventory Items
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-56 border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 transition-colors"
                />
              </div>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105">
                    <Plus className="w-4 h-4 mr-1" /> Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="border-0 shadow-2xl bg-gradient-to-br from-gray-50 to-slate-100">
                  <DialogHeader>
                    <DialogTitle className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Add Inventory Item</DialogTitle>
                  </DialogHeader>
                  <form action={handleAdd} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="inv-name" className="text-sm font-semibold text-gray-700">Item Name</Label>
                        <Input id="inv-name" name="name" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="inv-cat" className="text-sm font-semibold text-gray-700">Category</Label>
                        <Input id="inv-cat" name="category" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="inv-stock" className="text-sm font-semibold text-gray-700">Stock</Label>
                        <Input id="inv-stock" name="stock" type="number" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="inv-min" className="text-sm font-semibold text-gray-700">Min Stock</Label>
                        <Input id="inv-min" name="minStock" type="number" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="inv-price" className="text-sm font-semibold text-gray-700">Price (AED)</Label>
                        <Input id="inv-price" name="price" type="number" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inv-supplier" className="text-sm font-semibold text-gray-700">Supplier</Label>
                      <Input id="inv-supplier" name="supplier" className="border-gray-300 bg-white/80 backdrop-blur-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all" required />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300 hover:scale-105">Add Item</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left bg-gradient-to-r from-gray-50 to-slate-50">
                  <th className="pb-3 font-bold text-gray-700">Item</th>
                  <th className="pb-3 font-bold text-gray-700">Category</th>
                  <th className="pb-3 font-bold text-gray-700">Stock</th>
                  <th className="pb-3 font-bold text-gray-700">Min Stock</th>
                  <th className="pb-3 font-bold text-gray-700">Price</th>
                  <th className="pb-3 font-bold text-gray-700">Supplier</th>
                  <th className="pb-3 font-bold text-gray-700">Status</th>
                  <th className="pb-3 font-bold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, index) => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 animate-slide-up" style={{animationDelay: `${400 + index * 50}ms`}}>
                    <td className="py-3 font-bold text-gray-800">{item.name}</td>
                    <td className="py-3 text-gray-700">{item.category}</td>
                    <td className="py-3 text-gray-800">{item.stock}</td>
                    <td className="py-3 text-gray-600">{item.minStock}</td>
                    <td className="py-3 font-bold text-gray-800">AED {item.price}</td>
                    <td className="py-3 text-gray-600">{item.supplier}</td>
                    <td className="py-3">
                      {item.stock <= item.minStock ? (
                        <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0 shadow-sm font-bold animate-pulse">Low Stock</Badge>
                      ) : (
                        <Badge className="bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0 shadow-sm font-bold">In Stock</Badge>
                      )}
                    </td>
                    <td className="py-3">
                      <Button size="sm" className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-md transition-all duration-300 hover:scale-105" onClick={() => handleRestock(item.id)}>
                        Restock
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
