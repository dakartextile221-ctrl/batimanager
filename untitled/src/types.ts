export type UserRole = 'ADMIN' | 'DIRECTOR' | 'MANAGER' | 'ACCOUNTANT' | 'EMPLOYEE';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  siteId?: string; // If manager/employee, associated with a specific site
  avatar?: string;
}

export type SiteStatus = 'PREPARATION' | 'IN_PROGRESS' | 'SUSPENDED' | 'DONE' | 'DELIVERED';

export interface ConstructionSite {
  id: string;
  name: string;
  client: string;
  address: string;
  startDate: string;
  endDateExpected: string;
  budget: number;
  managerName: string;
  description: string;
  status: SiteStatus;
}

export interface SitePhase {
  id: string;
  siteId: string;
  name: string;
  progress: number; // 0 - 100
  dateExpected: string;
  dateReal?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  managerName: string;
  photoBeforeUrl?: string;
  photoAfterUrl?: string;
}

export type EmployeeCategory = 
  | 'MACON' 
  | 'ELECTRICIEN' 
  | 'PLOMBIER' 
  | 'CARRELEUR' 
  | 'PEINTRE' 
  | 'SOUDEUR' 
  | 'MANOEUVRE' 
  | 'CHAUFFEUR' 
  | 'GARDIEN';

export interface Employee {
  id: string;
  photo: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  category: EmployeeCategory;
  dailyWage: number;
  weeklyWage: number;
  monthlyWage: number;
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';

export interface Attendance {
  id: string;
  employeeId: string;
  siteId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface AdvancePayment {
  id: string;
  employeeId: string;
  employeeName: string;
  siteId: string;
  amount: number;
  date: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  description: string;
}

export interface SalaryPayment {
  id: string;
  employeeId: string;
  employeeName: string;
  siteId: string;
  date: string; // e.g., "June 2026" or "2026-06"
  daysWorked: number;
  grossPay: number;
  advancesDeducted: number;
  extraDeductions: number;
  netPay: number;
  status: 'PAID' | 'UNPAID' | 'PENDING';
}

export type MaterialCategory = 'CIMENT' | 'FER' | 'SABLE' | 'GRAVIER' | 'BOIS' | 'PEINTURE' | 'CARRELEUR' | 'AUTRE';

export interface InventoryMaterial {
  id: string;
  siteId: string;
  category: MaterialCategory;
  name: string;
  stockRemaining: number;
  minStockAlert: number;
  unit: string;
}

export interface MaterialTransaction {
  id: string;
  materialId: string;
  siteId: string;
  type: 'ENTRY' | 'EXIT';
  quantity: number;
  date: string;
  user: string;
}

export type ExpenseCategory = 'MAIN_DOEUVRE' | 'MATERIAUX' | 'TRANSPORT' | 'LOCATION_MATERIEL' | 'CARBURANT' | 'DIVERS';

export interface SiteExpense {
  id: string;
  siteId: string;
  category: ExpenseCategory;
  amount: number;
  description: string;
  date: string;
  receiptUrl?: string;
}

export type ReportType = 'DAILY' | 'WEEKLY' | 'MONTHLY';

export interface ConstructionReport {
  id: string;
  siteId: string;
  type: ReportType;
  authorName: string;
  date: string;
  progressPercentage: number;
  expensesTotal: number;
  issuesEncountered: string;
  proposedSolutions: string;
  activeWorkersCount: number;
  forecastNextWeek: string;
  approvedByDirector: boolean;
}

export interface SitePhoto {
  id: string;
  siteId: string;
  title: string;
  category: 'AVANT' | 'APRES' | 'PROGRESS';
  imageUrl: string;
  date: string;
  coordinates?: string;
}

export type DocumentType = 'CONTRACT' | 'PLAN' | 'DEVIS' | 'INVOICE' | 'REPORT';

export interface SiteDocument {
  id: string;
  siteId: string;
  name: string;
  type: DocumentType;
  fileSize: string;
  uploadedAt: string;
  url: string;
}

export interface SiteActivityLog {
  id: string;
  siteId: string;
  user: string;
  action: string;
  date: string;
}

export interface AppNotification {
  id: string;
  content: string;
  type: 'INFO' | 'WARNING' | 'SUCCESS' | 'CRITICAL';
  date: string;
  read: boolean;
}

export interface CompanySettings {
  name: string;
  logo: string;
  currency: string;
  taxRate: number;
  address: string;
}
