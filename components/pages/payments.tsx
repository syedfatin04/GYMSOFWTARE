"use client"

import { useState, useRef } from "react"
import { useGym } from "@/lib/gym-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Search, Download, Receipt, DollarSign, AlertTriangle, CheckCircle, Sparkles, Target, Zap, Trophy, Plus, Edit, Trash2, Eye, Upload, FileText, Calendar, User, CreditCard, X } from "lucide-react"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend } from "recharts"
import { toast } from "sonner"
import { Invoice } from "@/lib/mock-data"

type InvoiceStatus = "paid" | "pending" | "overdue"
type PaymentMethod = "cash" | "card" | "bank transfer" | "online"

interface NewInvoice {
  memberName: string
  description: string
  amount: string
  method: PaymentMethod
  dueDate: string
  memberId: string
}

const statusColor: Record<InvoiceStatus, string> = {
  paid: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  overdue: "bg-red-100 text-red-700",
}

const methodIcons: Record<PaymentMethod, React.ReactNode> = {
  cash: <DollarSign className="w-4 h-4" />,
  card: <CreditCard className="w-4 h-4" />,
  "bank transfer": <Receipt className="w-4 h-4" />,
  online: <Sparkles className="w-4 h-4" />,
}

const PIE_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"]

export function PaymentsPage() {
  const { invoices, setInvoices } = useGym()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [newInvoice, setNewInvoice] = useState<NewInvoice>({
    memberName: "",
    description: "",
    amount: "",
    method: "cash",
    dueDate: "",
    memberId: "",
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filtered = invoices.filter((inv) => {
    const matchSearch = inv.memberName.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "all" || inv.status === statusFilter
    return matchSearch && matchStatus
  })

  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0)
  const totalPending = invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.amount, 0)
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0)

  const methodData = Object.entries(
    invoices.reduce((acc, inv) => {
      acc[inv.method] = (acc[inv.method] || 0) + inv.amount
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }))

  const markAsPaid = (id: string) => {
    setInvoices((prev) => prev.map((i) => i.id === id ? { ...i, status: "paid" as const } : i))
    toast.success("Invoice marked as paid")
  }

  const createInvoice = () => {
    if (!newInvoice.memberName || !newInvoice.amount || !newInvoice.dueDate || !newInvoice.memberId) {
      toast.error("Please fill all required fields")
      return
    }

    const invoice: Invoice = {
      id: `INV${Date.now()}`,
      memberId: newInvoice.memberId,
      memberName: newInvoice.memberName,
      description: newInvoice.description,
      amount: parseFloat(newInvoice.amount),
      status: "pending",
      method: newInvoice.method,
      date: new Date().toISOString().split('T')[0],
      dueDate: newInvoice.dueDate,
      tax: 0,
      discount: 0,
    }

    setInvoices((prev) => [...prev, invoice])
    toast.success("Invoice created successfully")
    setNewInvoice({
      memberName: "",
      description: "",
      amount: "",
      method: "cash",
      dueDate: "",
      memberId: "",
    })
    setShowCreateDialog(false)
  }

  const updateInvoice = () => {
    if (!selectedInvoice) return

    setInvoices((prev) =>
      prev.map((i) =>
        i.id === selectedInvoice.id ? selectedInvoice : i
      )
    )
    toast.success("Invoice updated successfully")
    setShowEditDialog(false)
    setSelectedInvoice(null)
  }

  const deleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((i) => i.id !== id))
    toast.success("Invoice deleted successfully")
  }

  const uploadReceipt = (invoiceId: string) => {
    fileInputRef.current?.click()
    if (fileInputRef.current?.files?.[0]) {
      const fileName = fileInputRef.current.files[0].name
      setInvoices((prev) =>
        prev.map((i) =>
          i.id === invoiceId ? { ...i, receipt: fileName } : i
        )
      )
      toast.success("Receipt uploaded successfully")
    }
  }

  const downloadPDF = (invoice: Invoice) => {
    toast.success(`PDF download started for ${invoice.id}`)
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Animated Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 p-8 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
              Payment Management
            </h1>
          </div>
          <p className="text-blue-100">Track and manage all payments and invoices efficiently</p>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-pink-400 rounded-full opacity-20 animate-pulse"></div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-emerald-50 to-green-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg animate-bounce">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-emerald-700 font-bold flex items-center gap-2">
                <Target className="w-4 h-4" />
                Total Collected
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent animate-pulse">AED {totalPaid.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "100ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-amber-700 font-bold flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Pending
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent animate-pulse">AED {totalPending.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-red-50 to-rose-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up" style={{animationDelay: "200ms"}}>
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-rose-400/20 animate-pulse"></div>
          <CardContent className="p-4 flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-lg animate-bounce">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-red-700 font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Overdue
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent animate-pulse">AED {totalOverdue.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm glass-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Revenue by Status</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[
                { name: "Paid", value: totalPaid },
                { name: "Pending", value: totalPending },
                { name: "Overdue", value: totalOverdue },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,20%,92%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  <Cell fill="#10B981" />
                  <Cell fill="#F59E0B" />
                  <Cell fill="#EF4444" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm glass-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Payment Methods</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={methodData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {methodData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
              <Plus className="w-4 h-4 mr-2" /> Create Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Create New Invoice
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="memberId">Member ID</Label>
                  <Input
                    id="memberId"
                    value={newInvoice.memberId}
                    onChange={(e) => setNewInvoice({ ...newInvoice, memberId: e.target.value })}
                    placeholder="M001"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="memberName">Member Name</Label>
                  <Input
                    id="memberName"
                    value={newInvoice.memberName}
                    onChange={(e) => setNewInvoice({ ...newInvoice, memberName: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newInvoice.description}
                  onChange={(e) => setNewInvoice({ ...newInvoice, description: e.target.value })}
                  placeholder="Monthly membership fee"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (AED)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={newInvoice.amount}
                    onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                    placeholder="299"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="method">Payment Method</Label>
                  <Select value={newInvoice.method} onValueChange={(value: PaymentMethod) => setNewInvoice({ ...newInvoice, method: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Card</SelectItem>
                      <SelectItem value="bank transfer">Bank Transfer</SelectItem>
                      <SelectItem value="online">Online</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={newInvoice.dueDate}
                  onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
              <Button onClick={createInvoice} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">Create Invoice</Button>
            </div>
          </DialogContent>
        </Dialog>
        <Button variant="outline" className="bg-transparent" onClick={() => toast.success("CSV export started (demo)")}>
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      {/* Enhanced Table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium text-sm">{inv.id}</TableCell>
                  <TableCell className="text-sm">{inv.memberName}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{inv.description}</TableCell>
                  <TableCell>
                    <Badge className={`${statusColor[inv.status]} border-0 capitalize text-xs`}>{inv.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm flex items-center gap-1">
                    {methodIcons[inv.method as PaymentMethod]}
                    {inv.method}
                  </TableCell>
                  <TableCell className="text-right text-sm font-medium">AED {inv.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <Button size="sm" variant="outline" onClick={() => { setSelectedInvoice(inv); setShowViewDialog(true); }}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => { setSelectedInvoice(inv); setShowEditDialog(true); }}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => uploadReceipt(inv.id)}>
                        <Upload className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => downloadPDF(inv)}>
                        <Download className="w-4 h-4" />
                      </Button>
                      {inv.status !== "paid" && (
                        <Button size="sm" variant="outline" onClick={() => markAsPaid(inv.id)}>Mark Paid</Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => deleteInvoice(inv.id)} className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Invoice Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Invoice Details
            </DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Invoice ID</Label>
                  <p className="text-sm text-muted-foreground">{selectedInvoice.id}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Date</Label>
                  <p className="text-sm text-muted-foreground">{selectedInvoice.date}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Member ID</Label>
                  <p className="text-sm text-muted-foreground">{selectedInvoice.memberId}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Member Name</Label>
                  <p className="text-sm text-muted-foreground">{selectedInvoice.memberName}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Description</Label>
                <p className="text-sm text-muted-foreground">{selectedInvoice.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Amount</Label>
                  <p className="text-sm font-medium">AED {selectedInvoice.amount.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={`${statusColor[selectedInvoice.status]} border-0 capitalize text-xs`}>{selectedInvoice.status}</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Payment Method</Label>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    {methodIcons[selectedInvoice.method as PaymentMethod]}
                    {selectedInvoice.method}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Due Date</Label>
                  <p className="text-sm text-muted-foreground">{selectedInvoice.dueDate}</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowViewDialog(false)}>Close</Button>
            {selectedInvoice && (
              <Button onClick={() => downloadPDF(selectedInvoice)} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                <Download className="w-4 h-4 mr-2" /> Download PDF
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Invoice Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5" />
              Edit Invoice
            </DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-memberId">Member ID</Label>
                  <Input
                    id="edit-memberId"
                    value={selectedInvoice.memberId}
                    onChange={(e) => setSelectedInvoice({ ...selectedInvoice, memberId: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-memberName">Member Name</Label>
                  <Input
                    id="edit-memberName"
                    value={selectedInvoice.memberName}
                    onChange={(e) => setSelectedInvoice({ ...selectedInvoice, memberName: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={selectedInvoice.description}
                  onChange={(e) => setSelectedInvoice({ ...selectedInvoice, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-amount">Amount (AED)</Label>
                  <Input
                    id="edit-amount"
                    type="number"
                    value={selectedInvoice.amount}
                    onChange={(e) => setSelectedInvoice({ ...selectedInvoice, amount: parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select value={selectedInvoice.status} onValueChange={(value: InvoiceStatus) => setSelectedInvoice({ ...selectedInvoice, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-method">Payment Method</Label>
                  <Select value={selectedInvoice.method} onValueChange={(value: PaymentMethod) => setSelectedInvoice({ ...selectedInvoice, method: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Card</SelectItem>
                      <SelectItem value="bank transfer">Bank Transfer</SelectItem>
                      <SelectItem value="online">Online</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dueDate">Due Date</Label>
                  <Input
                    id="edit-dueDate"
                    type="date"
                    value={selectedInvoice.dueDate}
                    onChange={(e) => setSelectedInvoice({ ...selectedInvoice, dueDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={updateInvoice} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">Update Invoice</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hidden file input for receipt upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={() => fileInputRef.current && uploadReceipt('')}
        style={{ display: 'none' }}
        accept=".pdf,.jpg,.jpeg,.png"
      />
    </div>
  )
}
