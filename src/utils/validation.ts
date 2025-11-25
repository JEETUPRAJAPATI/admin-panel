import { z } from 'zod';
import { PropertyType, PropertyStatus, PaymentType, PaymentStatus, PaymentMethod, StaffRole, VisitStatus } from '../types';

// Common schemas
const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(1, 'ZIP code is required'),
  country: z.string().min(1, 'Country is required'),
});

const emergencyContactSchema = z.object({
  name: z.string().min(1, 'Emergency contact name is required'),
  phone: z.string().min(1, 'Emergency contact phone is required'),
  relationship: z.string().min(1, 'Relationship is required'),
});

const employmentInfoSchema = z.object({
  employer: z.string().min(1, 'Employer is required'),
  position: z.string().min(1, 'Position is required'),
  monthlyIncome: z.number().min(0, 'Monthly income must be positive'),
  employmentStartDate: z.string().min(1, 'Employment start date is required'),
});

// Property schemas
export const propertyFormSchema = z.object({
  title: z.string().min(1, 'Property title is required').max(200, 'Title too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000, 'Description too long'),
  type: z.nativeEnum(PropertyType, {
    errorMap: () => ({ message: 'Please select a valid property type' }),
  }),
  price: z.number().min(0, 'Price must be positive'),
  area: z.number().min(1, 'Area must be positive'),
  bedrooms: z.number().min(0, 'Bedrooms cannot be negative').max(50, 'Too many bedrooms'),
  bathrooms: z.number().min(0, 'Bathrooms cannot be negative').max(50, 'Too many bathrooms'),
  parkingSpaces: z.number().min(0, 'Parking spaces cannot be negative').max(50, 'Too many parking spaces'),
  address: addressSchema,
  features: z.array(z.string()).optional().default([]),
  ownerId: z.string().min(1, 'Owner is required'),
  availableFrom: z.string().optional(),
});

export const propertyUpdateSchema = propertyFormSchema.partial().extend({
  id: z.string().min(1, 'Property ID is required'),
});

export const propertyFiltersSchema = z.object({
  type: z.nativeEnum(PropertyType).optional(),
  status: z.nativeEnum(PropertyStatus).optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  minArea: z.number().min(1).optional(),
  maxArea: z.number().min(1).optional(),
  bedrooms: z.number().min(0).optional(),
  city: z.string().optional(),
  search: z.string().optional(),
});

// Owner schemas
export const ownerFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50, 'First name too long'),
  lastName: z.string().min(1, 'Last name is required').max(50, 'Last name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required').max(20, 'Phone number too long'),
  address: addressSchema,
  dateOfBirth: z.string().optional(),
  nationalId: z.string().optional(),
  notes: z.string().max(1000, 'Notes too long').optional(),
});

export const ownerUpdateSchema = ownerFormSchema.partial().extend({
  id: z.string().min(1, 'Owner ID is required'),
});

// Tenant schemas
export const tenantFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50, 'First name too long'),
  lastName: z.string().min(1, 'Last name is required').max(50, 'Last name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required').max(20, 'Phone number too long'),
  currentAddress: addressSchema,
  emergencyContact: emergencyContactSchema,
  employmentInfo: employmentInfoSchema,
  propertyId: z.string().optional(),
  notes: z.string().max(1000, 'Notes too long').optional(),
});

export const tenantUpdateSchema = tenantFormSchema.partial().extend({
  id: z.string().min(1, 'Tenant ID is required'),
});

export const tenantFiltersSchema = z.object({
  propertyId: z.string().optional(),
  search: z.string().optional(),
  hasActiveLease: z.boolean().optional(),
});

// Staff schemas
export const staffFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50, 'First name too long'),
  lastName: z.string().min(1, 'Last name is required').max(50, 'Last name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required').max(20, 'Phone number too long'),
  role: z.nativeEnum(StaffRole, {
    errorMap: () => ({ message: 'Please select a valid role' }),
  }),
  permissions: z.array(z.string()).min(1, 'At least one permission is required'),
});

export const staffUpdateSchema = staffFormSchema.partial().extend({
  id: z.string().min(1, 'Staff ID is required'),
});

// Visit schemas
export const visitFormSchema = z.object({
  propertyId: z.string().min(1, 'Property is required'),
  visitorName: z.string().min(1, 'Visitor name is required').max(100, 'Name too long'),
  visitorEmail: z.string().email('Invalid email address'),
  visitorPhone: z.string().min(1, 'Phone number is required').max(20, 'Phone number too long'),
  scheduledDate: z.string().min(1, 'Scheduled date is required'),
  duration: z.number().min(15, 'Minimum duration is 15 minutes').max(480, 'Maximum duration is 8 hours'),
  notes: z.string().max(500, 'Notes too long').optional(),
  staffId: z.string().optional(),
});

export const visitUpdateSchema = z.object({
  id: z.string().min(1, 'Visit ID is required'),
  scheduledDate: z.string().optional(),
  duration: z.number().min(15).max(480).optional(),
  status: z.nativeEnum(VisitStatus).optional(),
  notes: z.string().max(500).optional(),
  staffId: z.string().optional(),
});

// Payment schemas
export const paymentFormSchema = z.object({
  propertyId: z.string().optional(),
  tenantId: z.string().optional(),
  amount: z.number().min(0.01, 'Amount must be greater than 0'),
  currency: z.string().min(3, 'Currency is required').max(3, 'Invalid currency code'),
  type: z.nativeEnum(PaymentType, {
    errorMap: () => ({ message: 'Please select a valid payment type' }),
  }),
  dueDate: z.string().min(1, 'Due date is required'),
  description: z.string().min(1, 'Description is required').max(200, 'Description too long'),
  method: z.nativeEnum(PaymentMethod).optional(),
});

export const paymentUpdateSchema = z.object({
  id: z.string().min(1, 'Payment ID is required'),
  amount: z.number().min(0.01).optional(),
  status: z.nativeEnum(PaymentStatus).optional(),
  paidDate: z.string().optional(),
  method: z.nativeEnum(PaymentMethod).optional(),
  transactionId: z.string().optional(),
});

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50, 'First name too long'),
  lastName: z.string().min(1, 'Last name is required').max(50, 'Last name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required').max(20, 'Phone number too long'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
  role: z.nativeEnum(StaffRole).optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Pagination and search schemas
export const paginationSchema = z.object({
  page: z.number().min(1).optional().default(1),
  pageSize: z.number().min(1).max(100).optional().default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export const searchSchema = z.object({
  search: z.string().optional(),
  filters: z.record(z.any()).optional(),
});

export const dateRangeSchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
}).refine((data) => {
  if (data.startDate && data.endDate) {
    return new Date(data.startDate) <= new Date(data.endDate);
  }
  return true;
}, {
  message: "End date must be after start date",
  path: ["endDate"],
});

// File upload schemas
export const fileUploadSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size <= 10 * 1024 * 1024, {
    message: "File size must be less than 10MB",
  }),
  category: z.string().optional(),
  description: z.string().max(200).optional(),
});

export const multipleFileUploadSchema = z.object({
  files: z.array(z.instanceof(File)).min(1, 'At least one file is required').max(10, 'Maximum 10 files allowed'),
  category: z.string().optional(),
});

// Export type inference helpers
export type PropertyFormData = z.infer<typeof propertyFormSchema>;
export type PropertyUpdateData = z.infer<typeof propertyUpdateSchema>;
export type PropertyFiltersData = z.infer<typeof propertyFiltersSchema>;
export type OwnerFormData = z.infer<typeof ownerFormSchema>;
export type OwnerUpdateData = z.infer<typeof ownerUpdateSchema>;
export type TenantFormData = z.infer<typeof tenantFormSchema>;
export type TenantUpdateData = z.infer<typeof tenantUpdateSchema>;
export type TenantFiltersData = z.infer<typeof tenantFiltersSchema>;
export type StaffFormData = z.infer<typeof staffFormSchema>;
export type StaffUpdateData = z.infer<typeof staffUpdateSchema>;
export type VisitFormData = z.infer<typeof visitFormSchema>;
export type VisitUpdateData = z.infer<typeof visitUpdateSchema>;
export type PaymentFormData = z.infer<typeof paymentFormSchema>;
export type PaymentUpdateData = z.infer<typeof paymentUpdateSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;
export type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordData = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordData = z.infer<typeof changePasswordSchema>;
export type PaginationData = z.infer<typeof paginationSchema>;
export type SearchData = z.infer<typeof searchSchema>;
export type DateRangeData = z.infer<typeof dateRangeSchema>;