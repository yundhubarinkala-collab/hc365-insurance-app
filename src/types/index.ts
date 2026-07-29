export type ScreenRoute =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'forgot_password'
  | 'otp'
  | 'dashboard'
  | 'policies'
  | 'policy_details'
  | 'buy_insurance'
  | 'claims'
  | 'claim_details'
  | 'wallet'
  | 'payments'
  | 'rewards'
  | 'notifications'
  | 'ai_assistant'
  | 'analytics'
  | 'reports'
  | 'hospitals'
  | 'doctors'
  | 'appointments'
  | 'profile'
  | 'settings'
  | 'help_center'
  | 'faq'
  | 'contact_us'
  | 'privacy_policy'
  | 'terms'
  | 'about';

export interface Policy {
  id: string;
  policyNumber: string;
  title: string;
  category: 'Health' | 'Life' | 'Motor' | 'Travel' | 'Family';
  sumInsured: number;
  premiumAmount: number;
  paymentFrequency: 'Monthly' | 'Annual' | 'Quarterly';
  dueDate: string;
  expiryDate: string;
  status: 'Active' | 'Due Soon' | 'Expired' | 'Claim Processing';
  insurerName: string;
  coveredMembers: string[];
  icon: string;
  claimPercentageUsed: number;
  features: string[];
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyTitle: string;
  patientName: string;
  hospitalName: string;
  claimedAmount: number;
  approvedAmount: number;
  filedDate: string;
  status: 'Submitted' | 'Under Review' | 'Inspection' | 'Approved' | 'Disbursed' | 'Rejected';
  currentStep: number;
  documents: { name: string; size: string; type: string }[];
  timeline: { step: string; date: string; completed: boolean; desc: string }[];
}

export interface WalletTransaction {
  id: string;
  type: 'Cashback' | 'Topup' | 'Premium Paid' | 'Claim Settlement' | 'Reward Voucher';
  amount: number;
  isCredit: boolean;
  date: string;
  status: 'Completed' | 'Pending';
  description: string;
}

export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  cashlessAvailable: boolean;
  specialties: string[];
  distanceKm: number;
  phone: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  hospitalName: string;
  rating: number;
  consultationFee: number;
  availableDays: string[];
  image: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  hospitalName: string;
  date: string;
  time: string;
  type: 'In-Clinic' | 'Video Call';
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface RewardItem {
  id: string;
  title: string;
  brand: string;
  discountVal: string;
  coinsRequired: number;
  category: 'Pharmacy' | 'Fitness' | 'Diagnostic' | 'Lifestyle';
  expiryDate: string;
  code: string;
  isUnlocked: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Claims' | 'Reminders' | 'Offers' | 'System';
  timestamp: string;
  read: boolean;
}

export interface ReportItem {
  id: string;
  title: string;
  financialYear: string;
  category: 'Tax 80D' | 'Annual Summary' | 'Claim History' | 'Policy Schedule';
  generatedDate: string;
  fileSize: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestions?: string[];
}
