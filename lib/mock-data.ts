// ============================================================
// SAQR GYM SOFTWARE – COMPREHENSIVE MOCK DATA
// ============================================================

export interface Member {
  id: string
  name: string
  email: string
  phone: string
  photo: string
  status: "active" | "frozen" | "cancelled" | "expired"
  plan: string
  joinDate: string
  expiryDate: string
  balance: number
  gender: "male" | "female"
  age: number
  weight: number
  height: number
  bmi: number
  notes: string
  attendanceCount: number
}

export interface MembershipPlan {
  id: string
  name: string
  duration: string
  price: number
  features: string[]
  isActive: boolean
  memberCount: number
  autoRenew: boolean
  isTrial: boolean
  isCorporate: boolean
  tax: number
  discount: number
}

export interface Trainer {
  id: string
  name: string
  email: string
  phone: string
  photo: string
  role: string
  salaryType: "fixed" | "commission"
  salary: number
  classesCount: number
  attendanceRate: number
  revenueGenerated: number
  rating: number
  workingHours: string
  specialization: string
}

export interface GymClass {
  id: string
  name: string
  trainerId: string
  trainerName: string
  day: string
  time: string
  duration: number
  capacity: number
  enrolled: number
  waitlist: number
  room: string
  color: string
}

export interface AttendanceRecord {
  id: string
  memberId: string
  memberName: string
  checkIn: string
  checkOut: string | null
  date: string
  type: "member" | "trainer"
}

export interface Invoice {
  id: string
  memberId: string
  memberName: string
  amount: number
  status: "paid" | "pending" | "overdue"
  date: string
  dueDate: string
  method: string
  description: string
  tax: number
  discount: number
}

export interface IncomeEntry {
  id: string
  category: "membership" | "personal_training" | "class_pass" | "merchandise" | "other"
  amount: number
  date: string
  notes: string
  source: string
}

export interface ExpenseEntry {
  id: string
  category: "rent" | "salaries" | "utilities" | "equipment" | "marketing" | "maintenance" | "misc"
  amount: number
  date: string
  vendor: string
  method: string
  notes: string
  recurring: boolean
}

export interface InventoryItem {
  id: string
  name: string
  category: string
  stock: number
  minStock: number
  price: number
  supplier: string
  lastRestocked: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "warning" | "info" | "success" | "error"
  date: string
  read: boolean
}

// ---------- MEMBERS ----------
export const members: Member[] = [
  { id: "M001", name: "Ahmed Al-Rashid", email: "ahmed@email.com", phone: "+966 50 123 4567", photo: "", status: "active", plan: "Premium Annual", joinDate: "2025-01-15", expiryDate: "2026-01-15", balance: 0, gender: "male", age: 28, weight: 82, height: 178, bmi: 25.9, notes: "Regular gym goer, prefers morning sessions", attendanceCount: 145 },
  { id: "M002", name: "Fatima Hassan", email: "fatima@email.com", phone: "+966 55 234 5678", photo: "", status: "active", plan: "Monthly Basic", joinDate: "2025-06-01", expiryDate: "2026-02-01", balance: 150, gender: "female", age: 24, weight: 58, height: 165, bmi: 21.3, notes: "Interested in yoga classes", attendanceCount: 67 },
  { id: "M003", name: "Omar Khaled", email: "omar@email.com", phone: "+966 54 345 6789", photo: "", status: "frozen", plan: "Quarterly Plus", joinDate: "2025-03-20", expiryDate: "2025-12-20", balance: 300, gender: "male", age: 35, weight: 95, height: 185, bmi: 27.8, notes: "Froze membership due to travel", attendanceCount: 42 },
  { id: "M004", name: "Sara Mahmoud", email: "sara@email.com", phone: "+966 50 987 6543", photo: "", status: "expired", plan: "Monthly Basic", joinDate: "2024-08-15", expiryDate: "2025-08-15", balance: 200, gender: "female", age: 29, weight: 62, height: 168, bmi: 22.0, notes: "Membership expired, needs renewal", attendanceCount: 89 },
  { id: "M005", name: "Khalid Ibrahim", email: "khalid@email.com", phone: "+966 55 876 5432", photo: "", status: "expired", plan: "Quarterly Plus", joinDate: "2024-12-01", expiryDate: "2025-03-01", balance: 0, gender: "male", age: 32, weight: 78, height: 175, bmi: 25.5, notes: "Former member, good attendance record", attendanceCount: 156 },
  { id: "M006", name: "Layla Rami", email: "layla@email.com", phone: "+966 54 765 4321", photo: "", status: "active", plan: "Premium Annual", joinDate: "2025-02-10", expiryDate: "2026-02-10", balance: 0, gender: "female", age: 26, weight: 55, height: 162, bmi: 20.9, notes: "Very active, attends daily", attendanceCount: 234 },
  { id: "M007", name: "Youssef Nasser", email: "youssef@email.com", phone: "+966 50 654 3210", photo: "", status: "cancelled", plan: "Monthly Basic", joinDate: "2024-05-20", expiryDate: "2025-01-20", balance: 500, gender: "male", age: 41, weight: 88, height: 180, bmi: 27.2, notes: "Cancelled due to relocation", attendanceCount: 78 },
  { id: "M008", name: "Mona Ali", email: "mona@email.com", phone: "+966 56 543 2109", photo: "", status: "expired", plan: "Day Pass", joinDate: "2025-01-05", expiryDate: "2025-01-06", balance: 0, gender: "female", age: 22, weight: 52, height: 158, bmi: 20.8, notes: "Single day pass expired", attendanceCount: 1 },
  { id: "M009", name: "Hassan Saeed", email: "hassan@email.com", phone: "+966 54 432 1098", photo: "", status: "active", plan: "Monthly Basic", joinDate: "2025-01-01", expiryDate: "2026-01-01", balance: 75, gender: "male", age: 38, weight: 85, height: 177, bmi: 27.1, notes: "Prefers evening workouts", attendanceCount: 198 },
  { id: "M010", name: "Ali Mansour", email: "ali@email.com", phone: "+966 50 321 0987", photo: "", status: "active", plan: "Premium Annual", joinDate: "2024-11-15", expiryDate: "2025-11-15", balance: 0, gender: "male", age: 45, weight: 92, height: 182, bmi: 27.8, notes: "Senior member, very consistent", attendanceCount: 289 },
  { id: "M011", name: "Nadia Khalid", email: "nadia@email.com", phone: "+966 55 210 9876", photo: "", status: "expired", plan: "Monthly Basic", joinDate: "2024-10-01", expiryDate: "2025-02-01", balance: 150, gender: "female", age: 33, weight: 68, height: 170, bmi: 23.5, notes: "Needs renewal for continued access", attendanceCount: 45 },
  { id: "M012", name: "Ali Mansour", email: "ali@email.com", phone: "+966 54 111 2222", photo: "", status: "active", plan: "Premium Annual", joinDate: "2025-03-01", expiryDate: "2026-03-01", balance: 0, gender: "male", age: 33, weight: 78, height: 176, bmi: 25.2, notes: "Morning session preferred", attendanceCount: 134 },
  { id: "M013", name: "Rania Tariq", email: "rania@email.com", phone: "+966 56 333 4444", photo: "", status: "active", plan: "Monthly Basic", joinDate: "2025-10-15", expiryDate: "2026-02-15", balance: 50, gender: "female", age: 23, weight: 54, height: 158, bmi: 21.6, notes: "New member, trial period", attendanceCount: 22 },
]

// ---------- MEMBERSHIP PLANS ----------
export const membershipPlans: MembershipPlan[] = [
  { id: "P001", name: "Monthly Basic", duration: "1 month", price: 200, features: ["Gym access", "Locker room", "Wi-Fi"], isActive: true, memberCount: 45, autoRenew: true, isTrial: false, isCorporate: false, tax: 15, discount: 0 },
  { id: "P002", name: "Quarterly Plus", duration: "3 months", price: 500, features: ["Gym access", "Group classes", "Locker room", "Towel service", "Wi-Fi"], isActive: true, memberCount: 32, autoRenew: true, isTrial: false, isCorporate: false, tax: 15, discount: 10 },
  { id: "P003", name: "Premium Annual", duration: "12 months", price: 1800, features: ["Full gym access", "All classes", "Personal locker", "Towel service", "Sauna", "Nutrition plan", "Wi-Fi"], isActive: true, memberCount: 28, autoRenew: false, isTrial: false, isCorporate: false, tax: 15, discount: 20 },
  { id: "P004", name: "Day Pass", duration: "1 day", price: 30, features: ["Gym access", "Locker room"], isActive: true, memberCount: 0, autoRenew: false, isTrial: true, isCorporate: false, tax: 15, discount: 0 },
  { id: "P005", name: "Corporate Gold", duration: "12 months", price: 1500, features: ["Full gym access", "All classes", "Priority booking", "Company billing"], isActive: true, memberCount: 15, autoRenew: true, isTrial: false, isCorporate: true, tax: 15, discount: 25 },
]

// ---------- TRAINERS ----------
export const trainers: Trainer[] = [
  { id: "T001", name: "Coach Faris", email: "faris@saqrgym.com", phone: "+966 50 100 0001", photo: "", role: "Head Trainer", salaryType: "fixed", salary: 8000, classesCount: 24, attendanceRate: 98, revenueGenerated: 45000, rating: 4.9, workingHours: "6AM - 2PM", specialization: "Strength & Conditioning" },
  { id: "T002", name: "Coach Amira", email: "amira@saqrgym.com", phone: "+966 55 100 0002", photo: "", role: "Yoga Instructor", salaryType: "commission", salary: 5500, classesCount: 18, attendanceRate: 95, revenueGenerated: 28000, rating: 4.8, workingHours: "8AM - 4PM", specialization: "Yoga & Pilates" },
  { id: "T003", name: "Coach Tariq", email: "tariq@saqrgym.com", phone: "+966 54 100 0003", photo: "", role: "CrossFit Coach", salaryType: "fixed", salary: 7000, classesCount: 20, attendanceRate: 96, revenueGenerated: 38000, rating: 4.7, workingHours: "7AM - 3PM", specialization: "CrossFit" },
  { id: "T004", name: "Coach Hana", email: "hana@saqrgym.com", phone: "+966 56 100 0004", photo: "", role: "Spinning Instructor", salaryType: "commission", salary: 4500, classesCount: 15, attendanceRate: 92, revenueGenerated: 22000, rating: 4.6, workingHours: "10AM - 6PM", specialization: "Spinning & Cardio" },
  { id: "T005", name: "Coach Bilal", email: "bilal@saqrgym.com", phone: "+966 50 100 0005", photo: "", role: "Personal Trainer", salaryType: "commission", salary: 6000, classesCount: 30, attendanceRate: 97, revenueGenerated: 52000, rating: 4.9, workingHours: "6AM - 2PM", specialization: "Personal Training" },
]

// ---------- CLASSES ----------
export const gymClasses: GymClass[] = [
  { id: "C001", name: "Morning Strength", trainerId: "T001", trainerName: "Coach Faris", day: "Monday", time: "06:00", duration: 60, capacity: 20, enrolled: 18, waitlist: 3, room: "Main Hall", color: "#3B82F6" },
  { id: "C002", name: "Power Yoga", trainerId: "T002", trainerName: "Coach Amira", day: "Monday", time: "08:00", duration: 75, capacity: 15, enrolled: 14, waitlist: 2, room: "Studio A", color: "#10B981" },
  { id: "C003", name: "CrossFit WOD", trainerId: "T003", trainerName: "Coach Tariq", day: "Tuesday", time: "07:00", duration: 60, capacity: 16, enrolled: 16, waitlist: 5, room: "CrossFit Zone", color: "#F59E0B" },
  { id: "C004", name: "Spin Class", trainerId: "T004", trainerName: "Coach Hana", day: "Tuesday", time: "10:00", duration: 45, capacity: 25, enrolled: 20, waitlist: 0, room: "Spin Room", color: "#EF4444" },
  { id: "C005", name: "HIIT Blast", trainerId: "T001", trainerName: "Coach Faris", day: "Wednesday", time: "06:00", duration: 45, capacity: 20, enrolled: 19, waitlist: 4, room: "Main Hall", color: "#8B5CF6" },
  { id: "C006", name: "Restorative Yoga", trainerId: "T002", trainerName: "Coach Amira", day: "Wednesday", time: "18:00", duration: 60, capacity: 15, enrolled: 10, waitlist: 0, room: "Studio A", color: "#10B981" },
  { id: "C007", name: "Functional Training", trainerId: "T003", trainerName: "Coach Tariq", day: "Thursday", time: "07:00", duration: 60, capacity: 16, enrolled: 14, waitlist: 1, room: "CrossFit Zone", color: "#F59E0B" },
  { id: "C008", name: "Spin & Burn", trainerId: "T004", trainerName: "Coach Hana", day: "Thursday", time: "17:00", duration: 45, capacity: 25, enrolled: 22, waitlist: 2, room: "Spin Room", color: "#EF4444" },
  { id: "C009", name: "Full Body Strength", trainerId: "T005", trainerName: "Coach Bilal", day: "Friday", time: "06:00", duration: 60, capacity: 12, enrolled: 12, waitlist: 6, room: "PT Studio", color: "#3B82F6" },
  { id: "C010", name: "Weekend Warriors", trainerId: "T001", trainerName: "Coach Faris", day: "Saturday", time: "09:00", duration: 90, capacity: 20, enrolled: 17, waitlist: 1, room: "Main Hall", color: "#3B82F6" },
]

// ---------- ATTENDANCE ----------
export const attendanceRecords: AttendanceRecord[] = [
  { id: "A001", memberId: "M001", memberName: "Ahmed Al-Rashid", checkIn: "06:15", checkOut: "08:30", date: "2026-02-06", type: "member" },
  { id: "A002", memberId: "M004", memberName: "Sara Mahmoud", checkIn: "07:00", checkOut: "09:15", date: "2026-02-06", type: "member" },
  { id: "A003", memberId: "M005", memberName: "Khalid Ibrahim", checkIn: "08:30", checkOut: "10:00", date: "2026-02-06", type: "member" },
  { id: "A004", memberId: "M007", memberName: "Youssef Nasser", checkIn: "06:00", checkOut: "07:45", date: "2026-02-06", type: "member" },
  { id: "A005", memberId: "M008", memberName: "Layla Rami", checkIn: "09:00", checkOut: null, date: "2026-02-06", type: "member" },
  { id: "A006", memberId: "T001", memberName: "Coach Faris", checkIn: "05:45", checkOut: "14:00", date: "2026-02-06", type: "trainer" },
  { id: "A007", memberId: "T002", memberName: "Coach Amira", checkIn: "07:45", checkOut: "16:00", date: "2026-02-06", type: "trainer" },
  { id: "A008", memberId: "M002", memberName: "Fatima Hassan", checkIn: "10:00", checkOut: "11:30", date: "2026-02-05", type: "member" },
  { id: "A009", memberId: "M009", memberName: "Hassan Saeed", checkIn: "16:00", checkOut: "17:30", date: "2026-02-05", type: "member" },
  { id: "A010", memberId: "M011", memberName: "Ali Mansour", checkIn: "06:30", checkOut: "08:00", date: "2026-02-05", type: "member" },
]

// ---------- INVOICES ----------
export const invoices: Invoice[] = [
  { id: "INV-001", memberId: "M001", memberName: "Ahmed Al-Rashid", amount: 1800, status: "paid", date: "2025-01-15", dueDate: "2025-01-15", method: "Credit Card", description: "Premium Annual Plan", tax: 270, discount: 360 },
  { id: "INV-002", memberId: "M002", memberName: "Fatima Hassan", amount: 200, status: "pending", date: "2026-01-01", dueDate: "2026-02-01", method: "Cash", description: "Monthly Basic Plan", tax: 30, discount: 0 },
  { id: "INV-003", memberId: "M003", memberName: "Omar Khaled", amount: 500, status: "overdue", date: "2025-09-20", dueDate: "2025-10-20", method: "Bank Transfer", description: "Quarterly Plus Plan", tax: 75, discount: 50 },
  { id: "INV-004", memberId: "M004", memberName: "Sara Mahmoud", amount: 1800, status: "paid", date: "2025-02-10", dueDate: "2025-02-10", method: "Credit Card", description: "Premium Annual Plan + PT Sessions", tax: 270, discount: 360 },
  { id: "INV-005", memberId: "M005", memberName: "Khalid Ibrahim", amount: 200, status: "paid", date: "2026-01-05", dueDate: "2026-01-05", method: "Apple Pay", description: "Monthly Basic Plan (Student)", tax: 30, discount: 20 },
  { id: "INV-006", memberId: "M006", memberName: "Nour Ali", amount: 200, status: "overdue", date: "2025-09-12", dueDate: "2025-10-12", method: "Cash", description: "Monthly Basic Plan", tax: 30, discount: 0 },
  { id: "INV-007", memberId: "M007", memberName: "Youssef Nasser", amount: 500, status: "paid", date: "2025-11-18", dueDate: "2025-11-18", method: "Credit Card", description: "Quarterly Plus Plan", tax: 75, discount: 50 },
  { id: "INV-008", memberId: "M008", memberName: "Layla Rami", amount: 1800, status: "paid", date: "2025-01-25", dueDate: "2025-01-25", method: "Bank Transfer", description: "Premium Annual Plan", tax: 270, discount: 360 },
  { id: "INV-009", memberId: "M009", memberName: "Hassan Saeed", amount: 200, status: "pending", date: "2026-01-01", dueDate: "2026-02-01", method: "Cash", description: "Monthly Basic Plan", tax: 30, discount: 0 },
  { id: "INV-010", memberId: "M012", memberName: "Rania Tariq", amount: 200, status: "pending", date: "2026-01-15", dueDate: "2026-02-15", method: "Apple Pay", description: "Monthly Basic Plan (Trial)", tax: 30, discount: 0 },
]

// ---------- INCOME ----------
export const incomeEntries: IncomeEntry[] = [
  // 2026 Data
  { id: "I001", category: "membership", amount: 24500, date: "2026-01-01", notes: "January membership renewals", source: "Membership Fees" },
  { id: "I002", category: "personal_training", amount: 8500, date: "2026-01-01", notes: "PT sessions revenue", source: "Personal Training" },
  { id: "I003", category: "class_pass", amount: 3200, date: "2026-01-01", notes: "Class pass sales", source: "Class Passes" },
  { id: "I004", category: "merchandise", amount: 1800, date: "2026-01-01", notes: "Protein, supplements, gear", source: "Merchandise" },
  { id: "I005", category: "other", amount: 500, date: "2026-01-01", notes: "Locker rentals", source: "Other Income" },
  { id: "I006", category: "membership", amount: 25000, date: "2026-02-01", notes: "February membership renewals", source: "Membership Fees" },
  { id: "I007", category: "personal_training", amount: 8800, date: "2026-02-01", notes: "February PT sessions", source: "Personal Training" },
  { id: "I008", category: "class_pass", amount: 3400, date: "2026-02-01", notes: "February class passes", source: "Class Passes" },
  { id: "I009", category: "merchandise", amount: 2100, date: "2026-02-01", notes: "February merchandise sales", source: "Merchandise" },
  { id: "I010", category: "other", amount: 600, date: "2026-02-01", notes: "February locker rentals", source: "Other Income" },
  
  // 2025 Data
  { id: "I011", category: "membership", amount: 22000, date: "2025-12-01", notes: "December memberships", source: "Membership Fees" },
  { id: "I012", category: "personal_training", amount: 7800, date: "2025-12-01", notes: "December PT sessions", source: "Personal Training" },
  { id: "I013", category: "class_pass", amount: 2900, date: "2025-12-01", notes: "December class passes", source: "Class Passes" },
  { id: "I014", category: "merchandise", amount: 2200, date: "2025-12-01", notes: "December merchandise", source: "Merchandise" },
  { id: "I015", category: "membership", amount: 25800, date: "2025-11-01", notes: "November memberships", source: "Membership Fees" },
  { id: "I016", category: "personal_training", amount: 9200, date: "2025-11-01", notes: "November PT sessions", source: "Personal Training" },
  { id: "I017", category: "membership", amount: 23500, date: "2025-10-01", notes: "October memberships", source: "Membership Fees" },
  { id: "I018", category: "personal_training", amount: 8000, date: "2025-10-01", notes: "October PT sessions", source: "Personal Training" },
  { id: "I019", category: "membership", amount: 21000, date: "2025-09-01", notes: "September memberships", source: "Membership Fees" },
  { id: "I020", category: "membership", amount: 20500, date: "2025-08-01", notes: "August memberships", source: "Membership Fees" },
  { id: "I021", category: "membership", amount: 19800, date: "2025-07-01", notes: "July memberships", source: "Membership Fees" },
  { id: "I022", category: "membership", amount: 22500, date: "2025-06-01", notes: "June memberships", source: "Membership Fees" },
  { id: "I023", category: "personal_training", amount: 7500, date: "2025-06-01", notes: "June PT sessions", source: "Personal Training" },
  { id: "I024", category: "membership", amount: 21800, date: "2025-05-01", notes: "May memberships", source: "Membership Fees" },
  { id: "I025", category: "membership", amount: 21200, date: "2025-04-01", notes: "April memberships", source: "Membership Fees" },
  { id: "I026", category: "personal_training", amount: 6800, date: "2025-04-01", notes: "April PT sessions", source: "Personal Training" },
  { id: "I027", category: "membership", amount: 20800, date: "2025-03-01", notes: "March memberships", source: "Membership Fees" },
  { id: "I028", category: "membership", amount: 19500, date: "2025-02-01", notes: "February memberships", source: "Membership Fees" },
  { id: "I029", category: "personal_training", amount: 6200, date: "2025-02-01", notes: "February PT sessions", source: "Personal Training" },
  { id: "I030", category: "membership", amount: 18800, date: "2025-01-01", notes: "January memberships", source: "Membership Fees" },
  
  // 2024 Data
  { id: "I031", category: "membership", amount: 18500, date: "2024-12-01", notes: "December memberships", source: "Membership Fees" },
  { id: "I032", category: "personal_training", amount: 5500, date: "2024-12-01", notes: "December PT sessions", source: "Personal Training" },
  { id: "I033", category: "membership", amount: 17800, date: "2024-11-01", notes: "November memberships", source: "Membership Fees" },
  { id: "I034", category: "membership", amount: 17200, date: "2024-10-01", notes: "October memberships", source: "Membership Fees" },
  { id: "I035", category: "personal_training", amount: 5800, date: "2024-10-01", notes: "October PT sessions", source: "Personal Training" },
  { id: "I036", category: "membership", amount: 16500, date: "2024-09-01", notes: "September memberships", source: "Membership Fees" },
  { id: "I037", category: "membership", amount: 15800, date: "2024-08-01", notes: "August memberships", source: "Membership Fees" },
  { id: "I038", category: "membership", amount: 15200, date: "2024-07-01", notes: "July memberships", source: "Membership Fees" },
  { id: "I039", category: "personal_training", amount: 5200, date: "2024-07-01", notes: "July PT sessions", source: "Personal Training" },
  { id: "I040", category: "membership", amount: 14800, date: "2024-06-01", notes: "June memberships", source: "Membership Fees" },
  { id: "I041", category: "membership", amount: 14200, date: "2024-05-01", notes: "May memberships", source: "Membership Fees" },
  { id: "I042", category: "personal_training", amount: 4800, date: "2024-05-01", notes: "May PT sessions", source: "Personal Training" },
  { id: "I043", category: "membership", amount: 13800, date: "2024-04-01", notes: "April memberships", source: "Membership Fees" },
  { id: "I044", category: "membership", amount: 13500, date: "2024-03-01", notes: "March memberships", source: "Membership Fees" },
  { id: "I045", category: "personal_training", amount: 4500, date: "2024-03-01", notes: "March PT sessions", source: "Personal Training" },
  { id: "I046", category: "membership", amount: 13200, date: "2024-02-01", notes: "February memberships", source: "Membership Fees" },
  { id: "I047", category: "membership", amount: 12800, date: "2024-01-01", notes: "January memberships", source: "Membership Fees" },
  
  // 2023 Data
  { id: "I048", category: "membership", amount: 12500, date: "2023-12-01", notes: "December memberships", source: "Membership Fees" },
  { id: "I049", category: "personal_training", amount: 3200, date: "2023-12-01", notes: "December PT sessions", source: "Personal Training" },
  { id: "I050", category: "membership", amount: 11800, date: "2023-11-01", notes: "November memberships", source: "Membership Fees" },
  { id: "I051", category: "membership", amount: 11200, date: "2023-10-01", notes: "October memberships", source: "Membership Fees" },
  { id: "I052", category: "personal_training", amount: 3500, date: "2023-10-01", notes: "October PT sessions", source: "Personal Training" },
  { id: "I053", category: "membership", amount: 10500, date: "2023-09-01", notes: "September memberships", source: "Membership Fees" },
  { id: "I054", category: "membership", amount: 9800, date: "2023-08-01", notes: "August memberships", source: "Membership Fees" },
  { id: "I055", category: "membership", amount: 9200, date: "2023-07-01", notes: "July memberships", source: "Membership Fees" },
  { id: "I056", category: "personal_training", amount: 2800, date: "2023-07-01", notes: "July PT sessions", source: "Personal Training" },
  { id: "I057", category: "membership", amount: 8800, date: "2023-06-01", notes: "June memberships", source: "Membership Fees" },
  { id: "I058", category: "membership", amount: 8200, date: "2023-05-01", notes: "May memberships", source: "Membership Fees" },
  { id: "I059", category: "personal_training", amount: 2500, date: "2023-05-01", notes: "May PT sessions", source: "Personal Training" },
  { id: "I060", category: "membership", amount: 7800, date: "2023-04-01", notes: "April memberships", source: "Membership Fees" },
  { id: "I061", category: "membership", amount: 7200, date: "2023-03-01", notes: "March memberships", source: "Membership Fees" },
  { id: "I062", category: "personal_training", amount: 2200, date: "2023-03-01", notes: "March PT sessions", source: "Personal Training" },
  { id: "I063", category: "membership", amount: 6800, date: "2023-02-01", notes: "February memberships", source: "Membership Fees" },
  { id: "I064", category: "membership", amount: 6500, date: "2023-01-01", notes: "January memberships", source: "Membership Fees" },
]

// ---------- EXPENSES ----------
export const expenseEntries: ExpenseEntry[] = [
  // 2026 Data
  { id: "E001", category: "rent", amount: 8000, date: "2026-01-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "Monthly rent", recurring: true },
  { id: "E002", category: "salaries", amount: 31000, date: "2026-01-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "5 trainers + 2 reception", recurring: true },
  { id: "E003", category: "utilities", amount: 2500, date: "2026-01-01", vendor: "SEC", method: "Auto Debit", notes: "Electricity + water", recurring: true },
  { id: "E004", category: "equipment", amount: 5000, date: "2026-01-15", vendor: "Gym Equipment Co", method: "Credit Card", notes: "New dumbbells set", recurring: false },
  { id: "E005", category: "marketing", amount: 3000, date: "2026-01-10", vendor: "Digital Agency", method: "Bank Transfer", notes: "Social media ads", recurring: true },
  { id: "E006", category: "maintenance", amount: 1500, date: "2026-01-20", vendor: "Fix It Services", method: "Cash", notes: "AC repair + treadmill maintenance", recurring: false },
  { id: "E007", category: "misc", amount: 800, date: "2026-01-05", vendor: "Various", method: "Cash", notes: "Cleaning supplies, towels", recurring: false },
  { id: "E008", category: "rent", amount: 8000, date: "2026-02-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "February rent", recurring: true },
  { id: "E009", category: "salaries", amount: 31000, date: "2026-02-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "February salaries", recurring: true },
  { id: "E010", category: "utilities", amount: 2600, date: "2026-02-01", vendor: "SEC", method: "Auto Debit", notes: "February utilities", recurring: true },
  { id: "E011", category: "marketing", amount: 3000, date: "2026-02-10", vendor: "Digital Agency", method: "Bank Transfer", notes: "February ads", recurring: true },
  { id: "E012", category: "misc", amount: 900, date: "2026-02-05", vendor: "Various", method: "Cash", notes: "February supplies", recurring: false },
  
  // 2025 Data
  { id: "E013", category: "rent", amount: 8000, date: "2025-12-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "December rent", recurring: true },
  { id: "E014", category: "salaries", amount: 31000, date: "2025-12-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "December salaries", recurring: true },
  { id: "E015", category: "utilities", amount: 2200, date: "2025-12-01", vendor: "SEC", method: "Auto Debit", notes: "December utilities", recurring: true },
  { id: "E016", category: "equipment", amount: 12000, date: "2025-12-15", vendor: "Gym Equipment Co", method: "Credit Card", notes: "New cable machine", recurring: false },
  { id: "E017", category: "marketing", amount: 3000, date: "2025-12-10", vendor: "Digital Agency", method: "Bank Transfer", notes: "December ads", recurring: true },
  { id: "E018", category: "rent", amount: 8000, date: "2025-11-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "November rent", recurring: true },
  { id: "E019", category: "salaries", amount: 31000, date: "2025-11-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "November salaries", recurring: true },
  { id: "E020", category: "utilities", amount: 2800, date: "2025-11-01", vendor: "SEC", method: "Auto Debit", notes: "November utilities", recurring: true },
  { id: "E021", category: "rent", amount: 8000, date: "2025-10-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "October rent", recurring: true },
  { id: "E022", category: "salaries", amount: 31000, date: "2025-10-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "October salaries", recurring: true },
  { id: "E023", category: "rent", amount: 8000, date: "2025-09-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "September rent", recurring: true },
  { id: "E024", category: "salaries", amount: 31000, date: "2025-09-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "September salaries", recurring: true },
  { id: "E025", category: "rent", amount: 8000, date: "2025-08-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "August rent", recurring: true },
  { id: "E026", category: "salaries", amount: 31000, date: "2025-08-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "August salaries", recurring: true },
  { id: "E027", category: "rent", amount: 8000, date: "2025-07-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "July rent", recurring: true },
  { id: "E028", category: "salaries", amount: 31000, date: "2025-07-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "July salaries", recurring: true },
  { id: "E029", category: "rent", amount: 8000, date: "2025-06-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "June rent", recurring: true },
  { id: "E030", category: "salaries", amount: 31000, date: "2025-06-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "June salaries", recurring: true },
  { id: "E031", category: "rent", amount: 8000, date: "2025-05-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "May rent", recurring: true },
  { id: "E032", category: "salaries", amount: 31000, date: "2025-05-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "May salaries", recurring: true },
  { id: "E033", category: "rent", amount: 8000, date: "2025-04-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "April rent", recurring: true },
  { id: "E034", category: "salaries", amount: 31000, date: "2025-04-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "April salaries", recurring: true },
  { id: "E035", category: "rent", amount: 8000, date: "2025-03-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "March rent", recurring: true },
  { id: "E036", category: "salaries", amount: 31000, date: "2025-03-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "March salaries", recurring: true },
  { id: "E037", category: "rent", amount: 8000, date: "2025-02-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "February rent", recurring: true },
  { id: "E038", category: "salaries", amount: 31000, date: "2025-02-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "February salaries", recurring: true },
  { id: "E039", category: "rent", amount: 8000, date: "2025-01-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "January rent", recurring: true },
  { id: "E040", category: "salaries", amount: 31000, date: "2025-01-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "January salaries", recurring: true },
  
  // 2024 Data
  { id: "E041", category: "rent", amount: 7500, date: "2024-12-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "December rent", recurring: true },
  { id: "E042", category: "salaries", amount: 28000, date: "2024-12-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "December salaries", recurring: true },
  { id: "E043", category: "rent", amount: 7500, date: "2024-11-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "November rent", recurring: true },
  { id: "E044", category: "salaries", amount: 28000, date: "2024-11-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "November salaries", recurring: true },
  { id: "E045", category: "rent", amount: 7500, date: "2024-10-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "October rent", recurring: true },
  { id: "E046", category: "salaries", amount: 28000, date: "2024-10-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "October salaries", recurring: true },
  { id: "E047", category: "rent", amount: 7500, date: "2024-09-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "September rent", recurring: true },
  { id: "E048", category: "salaries", amount: 28000, date: "2024-09-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "September salaries", recurring: true },
  { id: "E049", category: "rent", amount: 7500, date: "2024-08-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "August rent", recurring: true },
  { id: "E050", category: "salaries", amount: 28000, date: "2024-08-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "August salaries", recurring: true },
  { id: "E051", category: "rent", amount: 7500, date: "2024-07-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "July rent", recurring: true },
  { id: "E052", category: "salaries", amount: 28000, date: "2024-07-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "July salaries", recurring: true },
  { id: "E053", category: "rent", amount: 7500, date: "2024-06-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "June rent", recurring: true },
  { id: "E054", category: "salaries", amount: 28000, date: "2024-06-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "June salaries", recurring: true },
  { id: "E055", category: "rent", amount: 7500, date: "2024-05-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "May rent", recurring: true },
  { id: "E056", category: "salaries", amount: 28000, date: "2024-05-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "May salaries", recurring: true },
  { id: "E057", category: "rent", amount: 7500, date: "2024-04-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "April rent", recurring: true },
  { id: "E058", category: "salaries", amount: 28000, date: "2024-04-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "April salaries", recurring: true },
  { id: "E059", category: "rent", amount: 7500, date: "2024-03-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "March rent", recurring: true },
  { id: "E060", category: "salaries", amount: 28000, date: "2024-03-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "March salaries", recurring: true },
  { id: "E061", category: "rent", amount: 7500, date: "2024-02-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "February rent", recurring: true },
  { id: "E062", category: "salaries", amount: 28000, date: "2024-02-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "February salaries", recurring: true },
  { id: "E063", category: "rent", amount: 7500, date: "2024-01-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "January rent", recurring: true },
  { id: "E064", category: "salaries", amount: 28000, date: "2024-01-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "January salaries", recurring: true },
  
  // 2023 Data
  { id: "E065", category: "rent", amount: 7000, date: "2023-12-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "December rent", recurring: true },
  { id: "E066", category: "salaries", amount: 25000, date: "2023-12-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "December salaries", recurring: true },
  { id: "E067", category: "rent", amount: 7000, date: "2023-11-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "November rent", recurring: true },
  { id: "E068", category: "salaries", amount: 25000, date: "2023-11-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "November salaries", recurring: true },
  { id: "E069", category: "rent", amount: 7000, date: "2023-10-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "October rent", recurring: true },
  { id: "E070", category: "salaries", amount: 25000, date: "2023-10-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "October salaries", recurring: true },
  { id: "E071", category: "rent", amount: 7000, date: "2023-09-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "September rent", recurring: true },
  { id: "E072", category: "salaries", amount: 25000, date: "2023-09-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "September salaries", recurring: true },
  { id: "E073", category: "rent", amount: 7000, date: "2023-08-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "August rent", recurring: true },
  { id: "E074", category: "salaries", amount: 25000, date: "2023-08-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "August salaries", recurring: true },
  { id: "E075", category: "rent", amount: 7000, date: "2023-07-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "July rent", recurring: true },
  { id: "E076", category: "salaries", amount: 25000, date: "2023-07-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "July salaries", recurring: true },
  { id: "E077", category: "rent", amount: 7000, date: "2023-06-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "June rent", recurring: true },
  { id: "E078", category: "salaries", amount: 25000, date: "2023-06-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "June salaries", recurring: true },
  { id: "E079", category: "rent", amount: 7000, date: "2023-05-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "May rent", recurring: true },
  { id: "E080", category: "salaries", amount: 25000, date: "2023-05-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "May salaries", recurring: true },
  { id: "E081", category: "rent", amount: 7000, date: "2023-04-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "April rent", recurring: true },
  { id: "E082", category: "salaries", amount: 25000, date: "2023-04-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "April salaries", recurring: true },
  { id: "E083", category: "rent", amount: 7000, date: "2023-03-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "March rent", recurring: true },
  { id: "E084", category: "salaries", amount: 25000, date: "2023-03-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "March salaries", recurring: true },
  { id: "E085", category: "rent", amount: 7000, date: "2023-02-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "February rent", recurring: true },
  { id: "E086", category: "salaries", amount: 25000, date: "2023-02-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "February salaries", recurring: true },
  { id: "E087", category: "rent", amount: 7000, date: "2023-01-01", vendor: "Al-Noor Properties", method: "Bank Transfer", notes: "January rent", recurring: true },
  { id: "E088", category: "salaries", amount: 25000, date: "2023-01-01", vendor: "Staff Payroll", method: "Bank Transfer", notes: "January salaries", recurring: true },
]

// ---------- INVENTORY ----------
export const inventoryItems: InventoryItem[] = [
  { id: "INV-I001", name: "Whey Protein (2kg)", category: "Supplements", stock: 24, minStock: 10, price: 180, supplier: "NutriFit", lastRestocked: "2026-01-20" },
  { id: "INV-I002", name: "BCAA Powder", category: "Supplements", stock: 18, minStock: 8, price: 95, supplier: "NutriFit", lastRestocked: "2026-01-15" },
  { id: "INV-I003", name: "Gym Gloves (Pair)", category: "Accessories", stock: 35, minStock: 15, price: 45, supplier: "FitGear", lastRestocked: "2026-01-10" },
  { id: "INV-I004", name: "Resistance Bands Set", category: "Equipment", stock: 12, minStock: 5, price: 65, supplier: "FitGear", lastRestocked: "2025-12-20" },
  { id: "INV-I005", name: "Saqr Gym T-Shirt", category: "Apparel", stock: 50, minStock: 20, price: 75, supplier: "PrintHub", lastRestocked: "2026-01-25" },
  { id: "INV-I006", name: "Shaker Bottle", category: "Accessories", stock: 40, minStock: 15, price: 25, supplier: "FitGear", lastRestocked: "2026-01-18" },
  { id: "INV-I007", name: "Pre-Workout (300g)", category: "Supplements", stock: 8, minStock: 10, price: 120, supplier: "NutriFit", lastRestocked: "2025-12-10" },
  { id: "INV-I008", name: "Yoga Mat", category: "Equipment", stock: 3, minStock: 8, price: 55, supplier: "FitGear", lastRestocked: "2025-11-15" },
  { id: "INV-I009", name: "Lifting Belt", category: "Accessories", stock: 15, minStock: 5, price: 85, supplier: "FitGear", lastRestocked: "2026-01-05" },
  { id: "INV-I010", name: "Energy Bars (Box of 12)", category: "Supplements", stock: 20, minStock: 10, price: 60, supplier: "NutriFit", lastRestocked: "2026-01-22" },
]

// ---------- NOTIFICATIONS ----------
export const notifications: Notification[] = [
  { id: "N001", title: "Membership Expiring", message: "Omar Khaled's membership expires in 3 days", type: "warning", date: "2026-02-06", read: false },
  { id: "N002", title: "Payment Received", message: "Ahmed Al-Rashid paid AED 1,800 for annual renewal", type: "success", date: "2026-02-05", read: false },
  { id: "N003", title: "Low Stock Alert", message: "Pre-Workout stock is below minimum (8/10)", type: "error", date: "2026-02-05", read: false },
  { id: "N004", title: "New Member Registered", message: "Rania Tariq joined with Monthly Basic plan", type: "info", date: "2026-02-04", read: true },
  { id: "N005", title: "Class Full", message: "CrossFit WOD class is at full capacity with 5 on waitlist", type: "info", date: "2026-02-04", read: true },
  { id: "N006", title: "Payment Overdue", message: "Nour Ali has an overdue payment of AED 200", type: "error", date: "2026-02-03", read: true },
  { id: "N007", title: "Equipment Maintenance", message: "Treadmill #3 maintenance scheduled for tomorrow", type: "warning", date: "2026-02-03", read: true },
  { id: "N008", title: "Low Stock Alert", message: "Yoga Mat stock is critically low (3/8)", type: "error", date: "2026-02-02", read: true },
]

// ---------- MONTHLY DATA FOR CHARTS ----------
export const monthlyData = [
  { month: "Jul", revenue: 28300, expenses: 44000, members: 85, attendance: 1820, newMembers: 8 },
  { month: "Aug", revenue: 30500, expenses: 43500, members: 90, attendance: 1950, newMembers: 10 },
  { month: "Sep", revenue: 33000, expenses: 44200, members: 95, attendance: 2100, newMembers: 12 },
  { month: "Oct", revenue: 35500, expenses: 44500, members: 102, attendance: 2250, newMembers: 11 },
  { month: "Nov", revenue: 39000, expenses: 45800, members: 108, attendance: 2400, newMembers: 9 },
  { month: "Dec", revenue: 36900, expenses: 56200, members: 112, attendance: 2100, newMembers: 7 },
  { month: "Jan", revenue: 38500, expenses: 51800, members: 118, attendance: 2550, newMembers: 14 },
  { month: "Feb", revenue: 41200, expenses: 47000, members: 125, attendance: 2680, newMembers: 11 },
]

// ---------- HOURLY ATTENDANCE DATA FOR HEATMAP ----------
export const hourlyAttendance = [
  { hour: "5AM", mon: 8, tue: 6, wed: 9, thu: 7, fri: 10, sat: 12, sun: 4 },
  { hour: "6AM", mon: 22, tue: 18, wed: 24, thu: 20, fri: 25, sat: 28, sun: 8 },
  { hour: "7AM", mon: 30, tue: 28, wed: 32, thu: 26, fri: 35, sat: 30, sun: 12 },
  { hour: "8AM", mon: 25, tue: 22, wed: 28, thu: 24, fri: 20, sat: 32, sun: 15 },
  { hour: "9AM", mon: 18, tue: 20, wed: 16, thu: 18, fri: 15, sat: 35, sun: 20 },
  { hour: "10AM", mon: 15, tue: 16, wed: 14, thu: 15, fri: 12, sat: 30, sun: 22 },
  { hour: "11AM", mon: 12, tue: 14, wed: 10, thu: 12, fri: 10, sat: 25, sun: 18 },
  { hour: "12PM", mon: 10, tue: 8, wed: 10, thu: 8, fri: 8, sat: 15, sun: 10 },
  { hour: "1PM", mon: 8, tue: 10, wed: 8, thu: 10, fri: 6, sat: 10, sun: 8 },
  { hour: "2PM", mon: 12, tue: 14, wed: 10, thu: 12, fri: 8, sat: 8, sun: 6 },
  { hour: "3PM", mon: 15, tue: 16, wed: 14, thu: 15, fri: 12, sat: 6, sun: 4 },
  { hour: "4PM", mon: 20, tue: 22, wed: 18, thu: 20, fri: 16, sat: 5, sun: 3 },
  { hour: "5PM", mon: 28, tue: 30, wed: 25, thu: 28, fri: 22, sat: 4, sun: 2 },
  { hour: "6PM", mon: 32, tue: 35, wed: 30, thu: 32, fri: 25, sat: 3, sun: 2 },
  { hour: "7PM", mon: 28, tue: 30, wed: 26, thu: 28, fri: 20, sat: 2, sun: 1 },
  { hour: "8PM", mon: 20, tue: 22, wed: 18, thu: 20, fri: 15, sat: 2, sun: 1 },
  { hour: "9PM", mon: 12, tue: 14, wed: 10, thu: 12, fri: 8, sat: 0, sun: 0 },
  { hour: "10PM", mon: 5, tue: 6, wed: 4, thu: 5, fri: 4, sat: 0, sun: 0 },
]

// ---------- MEMBERSHIP DISTRIBUTION ----------
export const membershipDistribution = [
  { name: "Monthly Basic", value: 45, color: "#3B82F6" },
  { name: "Quarterly Plus", value: 32, color: "#10B981" },
  { name: "Premium Annual", value: 28, color: "#F59E0B" },
  { name: "Corporate Gold", value: 15, color: "#8B5CF6" },
  { name: "Day Pass", value: 5, color: "#EF4444" },
]
