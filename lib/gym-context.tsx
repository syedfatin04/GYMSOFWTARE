"use client"

import React from "react"

import { createContext, useContext, useState, type ReactNode } from "react"
import {
  members as initialMembers,
  membershipPlans as initialPlans,
  trainers as initialTrainers,
  gymClasses as initialClasses,
  attendanceRecords as initialAttendance,
  invoices as initialInvoices,
  incomeEntries as initialIncome,
  expenseEntries as initialExpenses,
  inventoryItems as initialInventory,
  notifications as initialNotifications,
  type Member,
  type MembershipPlan,
  type Trainer,
  type GymClass,
  type AttendanceRecord,
  type Invoice,
  type IncomeEntry,
  type ExpenseEntry,
  type InventoryItem,
  type Notification,
} from "./mock-data"

interface GymContextType {
  members: Member[]
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>
  plans: MembershipPlan[]
  setPlans: React.Dispatch<React.SetStateAction<MembershipPlan[]>>
  trainers: Trainer[]
  setTrainers: React.Dispatch<React.SetStateAction<Trainer[]>>
  classes: GymClass[]
  setClasses: React.Dispatch<React.SetStateAction<GymClass[]>>
  attendance: AttendanceRecord[]
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>
  invoices: Invoice[]
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>
  income: IncomeEntry[]
  setIncome: React.Dispatch<React.SetStateAction<IncomeEntry[]>>
  expenses: ExpenseEntry[]
  setExpenses: React.Dispatch<React.SetStateAction<ExpenseEntry[]>>
  inventory: InventoryItem[]
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>
  notifications: Notification[]
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>
  resetData: () => void
}

const GymContext = createContext<GymContextType | null>(null)

export function GymProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [plans, setPlans] = useState<MembershipPlan[]>(initialPlans)
  const [trainers, setTrainers] = useState<Trainer[]>(initialTrainers)
  const [classes, setClasses] = useState<GymClass[]>(initialClasses)
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance)
  const [invoicesList, setInvoices] = useState<Invoice[]>(initialInvoices)
  const [income, setIncome] = useState<IncomeEntry[]>(initialIncome)
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(initialExpenses)
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory)
  const [notifs, setNotifications] = useState<Notification[]>(initialNotifications)

  const resetData = () => {
    setMembers(initialMembers)
    setPlans(initialPlans)
    setTrainers(initialTrainers)
    setClasses(initialClasses)
    setAttendance(initialAttendance)
    setInvoices(initialInvoices)
    setIncome(initialIncome)
    setExpenses(initialExpenses)
    setInventory(initialInventory)
    setNotifications(initialNotifications)
  }

  return (
    <GymContext.Provider
      value={{
        members,
        setMembers,
        plans,
        setPlans,
        trainers,
        setTrainers,
        classes,
        setClasses,
        attendance,
        setAttendance,
        invoices: invoicesList,
        setInvoices,
        income,
        setIncome,
        expenses,
        setExpenses,
        inventory,
        setInventory,
        notifications: notifs,
        setNotifications,
        resetData,
      }}
    >
      {children}
    </GymContext.Provider>
  )
}

export function useGym() {
  const ctx = useContext(GymContext)
  if (!ctx) throw new Error("useGym must be used within GymProvider")
  return ctx
}
