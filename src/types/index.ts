export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  currency: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  address: Address;
  coordinates?: {
    lat: number;
    lng: number;
  };
  images: string[];
  features: string[];
  ownerId: string;
  tenantId?: string;
  createdAt: string;
  updatedAt: string;
  availableFrom?: string;
  leaseEndDate?: string;
}

export interface Owner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  dateOfBirth?: string;
  nationalId?: string;
  properties: string[];
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Tenant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentAddress: Address;
  emergencyContact: EmergencyContact;
  employmentInfo: EmploymentInfo;
  propertyId?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  monthlyRent?: number;
  depositAmount?: number;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: StaffRole;
  permissions: Permission[];
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Visit {
  id: string;
  propertyId: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  scheduledDate: string;
  duration: number; // in minutes
  status: VisitStatus;
  notes?: string;
  staffId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  propertyId?: string;
  tenantId?: string;
  amount: number;
  currency: string;
  type: PaymentType;
  status: PaymentStatus;
  dueDate: string;
  paidDate?: string;
  method?: PaymentMethod;
  transactionId?: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Supporting types
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface EmploymentInfo {
  employer: string;
  position: string;
  monthlyIncome: number;
  employmentStartDate: string;
}

// Enums
export const PropertyType = {
  APARTMENT: 'apartment',
  HOUSE: 'house',
  CONDO: 'condo',
  TOWNHOUSE: 'townhouse',
  STUDIO: 'studio',
  COMMERCIAL: 'commercial',
} as const;

export const PropertyStatus = {
  AVAILABLE: 'available',
  RENTED: 'rented',
  MAINTENANCE: 'maintenance',
  SOLD: 'sold',
  OFF_MARKET: 'off_market',
} as const;

export const VisitStatus = {
  SCHEDULED: 'scheduled',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
} as const;

export const PaymentType = {
  RENT: 'rent',
  DEPOSIT: 'deposit',
  UTILITY: 'utility',
  MAINTENANCE: 'maintenance',
  LATE_FEE: 'late_fee',
} as const;

export const PaymentStatus = {
  PENDING: 'pending',
  PAID: 'paid',
  OVERDUE: 'overdue',
  FAILED: 'failed',
} as const;

export const PaymentMethod = {
  CASH: 'cash',
  BANK_TRANSFER: 'bank_transfer',
  CREDIT_CARD: 'credit_card',
  CHECK: 'check',
  ONLINE: 'online',
} as const;

export const StaffRole = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  AGENT: 'agent',
  MAINTENANCE: 'maintenance',
  ACCOUNTANT: 'accountant',
} as const;

export const Permission = {
  CREATE_PROPERTY: 'create_property',
  UPDATE_PROPERTY: 'update_property',
  DELETE_PROPERTY: 'delete_property',
  VIEW_PROPERTY: 'view_property',
  CREATE_TENANT: 'create_tenant',
  UPDATE_TENANT: 'update_tenant',
  DELETE_TENANT: 'delete_tenant',
  VIEW_TENANT: 'view_tenant',
  CREATE_OWNER: 'create_owner',
  UPDATE_OWNER: 'update_owner',
  DELETE_OWNER: 'delete_owner',
  VIEW_OWNER: 'view_owner',
  SCHEDULE_VISIT: 'schedule_visit',
  MANAGE_PAYMENTS: 'manage_payments',
  VIEW_REPORTS: 'view_reports',
  MANAGE_STAFF: 'manage_staff',
} as const;

export type PropertyType = typeof PropertyType[keyof typeof PropertyType];
export type PropertyStatus = typeof PropertyStatus[keyof typeof PropertyStatus];
export type VisitStatus = typeof VisitStatus[keyof typeof VisitStatus];
export type PaymentType = typeof PaymentType[keyof typeof PaymentType];
export type PaymentStatus = typeof PaymentStatus[keyof typeof PaymentStatus];
export type PaymentMethod = typeof PaymentMethod[keyof typeof PaymentMethod];
export type StaffRole = typeof StaffRole[keyof typeof StaffRole];
export type Permission = typeof Permission[keyof typeof Permission];

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

// Form types
export interface PropertyFormData {
  title: string;
  description: string;
  type: PropertyType;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  address: Address;
  features: string[];
  ownerId: string;
  availableFrom?: string;
}

export interface TenantFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentAddress: Address;
  emergencyContact: EmergencyContact;
  employmentInfo: EmploymentInfo;
  propertyId?: string;
}

// Filter types
export interface PropertyFilters {
  type?: PropertyType;
  status?: PropertyStatus;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  bedrooms?: number;
  city?: string;
  search?: string;
}

export interface TenantFilters {
  propertyId?: string;
  search?: string;
  hasActiveLease?: boolean;
}