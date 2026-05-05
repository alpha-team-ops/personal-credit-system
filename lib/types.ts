// Account Types
export type AccountType = 'bank' | 'ewallet' | 'cash' | 'virtual';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  lastSyncedAt: Date;
  recentTransactions: Transaction[];
}

// Transaction Types
export type TransactionState = 'UNBILLED' | 'BILLED' | 'DUE' | 'OVERDUE' | 'LOCKED' | 'PAID';
export type TransactionType = 'debit' | 'credit';

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  sourceAccount: string;
  state: TransactionState;
  type: TransactionType;
  installmentId?: string;
}

// Bill Types
export type BillStatus = 'BILLED' | 'OVERDUE' | 'PAID';

export interface Installment {
  id: string;
  name: string;
  principal: number;
  interestRate: number;
  adminFee: number;
  months: number;
  currentMonth: number;
  schedule: InstallmentSchedule[];
}

export interface InstallmentSchedule {
  month: number;
  dueDate: Date;
  principal: number;
  interest: number;
  adminFee: number;
  totalAmount: number;
  paid: boolean;
}

export interface Bill {
  id: string;
  period: string;
  totalAmount: number;
  dueDate: Date;
  status: BillStatus;
  transactions: Transaction[];
  installments: Installment[];
  createdAt: Date;
  overdueData?: {
    daysOverdue: number;
    dailyPenalty: number;
    totalDenda: number;
    isFrozen: boolean;
    frozenReason?: string;
  };
}

// Bot Collector Types
export type BotMode = 'FRIENDLY' | 'REMINDER' | 'STRICT' | 'AGGRESSIVE' | 'RECOVERY';
export type BotChannel = 'SMS' | 'WHATSAPP' | 'EMAIL' | 'PHONE' | 'CHAT';

export interface BotLog {
  id: string;
  timestamp: Date;
  mode: BotMode;
  channel: BotChannel;
  message: string;
  trigger: string;
  userId: string;
  targetBillId?: string;
}

export interface BotTask {
  id: string;
  userId: string;
  scheduledTime: Date;
  actionType: string;
  messagePreview: string;
  status: 'scheduled' | 'sent' | 'failed';
}

export interface BotStatus {
  isActive: boolean;
  currentMode: BotMode;
  totalRemindersSent: number;
  lastActivityAt: Date;
}

// User Profile Types
export interface User {
  id: string;
  email: string;
  password?: string; // Only for registration/login, never stored in context
  fullName: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
  identityNumber?: string; // KTP/ID number
  emergencyContact?: string;
  emergencyContactPhone?: string;
  avatarUrl?: string;
  totalAssets: number;
  totalDebt: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
}
