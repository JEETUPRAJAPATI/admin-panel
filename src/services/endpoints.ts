/**
 * Centralized API endpoints for the Real Estate Admin Panel
 * All API endpoints are defined here to maintain consistency and ease of maintenance
 */

export const API_ENDPOINTS = {
  // Authentication & Authorization
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
  },

  // Properties Management
  PROPERTIES: {
    BASE: '/properties',
    BY_ID: (id: string) => `/properties/${id}`,
    SEARCH: '/properties/search',
    FILTERS: '/properties/filters',
    IMAGES: (id: string) => `/properties/${id}/images`,
    UPLOAD_IMAGE: (id: string) => `/properties/${id}/upload-image`,
    DELETE_IMAGE: (id: string, imageId: string) => `/properties/${id}/images/${imageId}`,
    AVAILABILITY: (id: string) => `/properties/${id}/availability`,
    FEATURES: '/properties/features', // Get available features list
    BY_OWNER: (ownerId: string) => `/properties/owner/${ownerId}`,
    NEARBY: (id: string) => `/properties/${id}/nearby`,
    STATISTICS: '/properties/statistics',
  },

  // Owners Management
  OWNERS: {
    BASE: '/owners',
    BY_ID: (id: string) => `/owners/${id}`,
    SEARCH: '/owners/search',
    PROPERTIES: (id: string) => `/owners/${id}/properties`,
    DOCUMENTS: (id: string) => `/owners/${id}/documents`,
    UPLOAD_DOCUMENT: (id: string) => `/owners/${id}/upload-document`,
    STATISTICS: '/owners/statistics',
  },

  // Tenants Management
  TENANTS: {
    BASE: '/tenants',
    BY_ID: (id: string) => `/tenants/${id}`,
    SEARCH: '/tenants/search',
    LEASE_HISTORY: (id: string) => `/tenants/${id}/lease-history`,
    PAYMENT_HISTORY: (id: string) => `/tenants/${id}/payment-history`,
    DOCUMENTS: (id: string) => `/tenants/${id}/documents`,
    UPLOAD_DOCUMENT: (id: string) => `/tenants/${id}/upload-document`,
    BACKGROUND_CHECK: (id: string) => `/tenants/${id}/background-check`,
    CREDIT_CHECK: (id: string) => `/tenants/${id}/credit-check`,
    ACTIVE_LEASES: '/tenants/active-leases',
    EXPIRING_LEASES: '/tenants/expiring-leases',
    STATISTICS: '/tenants/statistics',
  },

  // Staff Management
  STAFF: {
    BASE: '/staff',
    BY_ID: (id: string) => `/staff/${id}`,
    PERMISSIONS: '/staff/permissions',
    ROLES: '/staff/roles',
    INVITE: '/staff/invite',
    ACTIVATE: (id: string) => `/staff/${id}/activate`,
    DEACTIVATE: (id: string) => `/staff/${id}/deactivate`,
    UPLOAD_AVATAR: (id: string) => `/staff/${id}/upload-avatar`,
  },

  // Visits & Appointments
  VISITS: {
    BASE: '/visits',
    BY_ID: (id: string) => `/visits/${id}`,
    BY_PROPERTY: (propertyId: string) => `/visits/property/${propertyId}`,
    SCHEDULE: '/visits/schedule',
    RESCHEDULE: (id: string) => `/visits/${id}/reschedule`,
    CANCEL: (id: string) => `/visits/${id}/cancel`,
    COMPLETE: (id: string) => `/visits/${id}/complete`,
    UPCOMING: '/visits/upcoming',
    TODAY: '/visits/today',
    CALENDAR: '/visits/calendar',
    AVAILABILITY: '/visits/availability',
  },

  // Payments Management
  PAYMENTS: {
    BASE: '/payments',
    BY_ID: (id: string) => `/payments/${id}`,
    BY_PROPERTY: (propertyId: string) => `/payments/property/${propertyId}`,
    BY_TENANT: (tenantId: string) => `/payments/tenant/${tenantId}`,
    PENDING: '/payments/pending',
    OVERDUE: '/payments/overdue',
    RECENT: '/payments/recent',
    RECORD: '/payments/record',
    PROCESS: (id: string) => `/payments/${id}/process`,
    REFUND: (id: string) => `/payments/${id}/refund`,
    SEND_REMINDER: (id: string) => `/payments/${id}/send-reminder`,
    GENERATE_INVOICE: (id: string) => `/payments/${id}/generate-invoice`,
    STATISTICS: '/payments/statistics',
    REPORTS: '/payments/reports',
  },

  // Reports & Analytics
  REPORTS: {
    DASHBOARD: '/reports/dashboard',
    PROPERTIES: '/reports/properties',
    FINANCIAL: '/reports/financial',
    OCCUPANCY: '/reports/occupancy',
    MAINTENANCE: '/reports/maintenance',
    TENANT_RETENTION: '/reports/tenant-retention',
    REVENUE: '/reports/revenue',
    EXPENSES: '/reports/expenses',
    EXPORT: (type: string) => `/reports/export/${type}`, // pdf, excel, csv
    CUSTOM: '/reports/custom',
  },

  // Maintenance Management
  MAINTENANCE: {
    BASE: '/maintenance',
    BY_ID: (id: string) => `/maintenance/${id}`,
    BY_PROPERTY: (propertyId: string) => `/maintenance/property/${propertyId}`,
    REQUESTS: '/maintenance/requests',
    SCHEDULE: '/maintenance/schedule',
    ASSIGN: (id: string) => `/maintenance/${id}/assign`,
    COMPLETE: (id: string) => `/maintenance/${id}/complete`,
    PRIORITY: '/maintenance/priority',
    CATEGORIES: '/maintenance/categories',
    VENDORS: '/maintenance/vendors',
  },

  // Notifications
  NOTIFICATIONS: {
    BASE: '/notifications',
    UNREAD: '/notifications/unread',
    MARK_READ: (id: string) => `/notifications/${id}/mark-read`,
    MARK_ALL_READ: '/notifications/mark-all-read',
    PREFERENCES: '/notifications/preferences',
    SEND: '/notifications/send',
    BULK_SEND: '/notifications/bulk-send',
  },

  // File Management
  FILES: {
    UPLOAD: '/files/upload',
    DELETE: (id: string) => `/files/${id}`,
    DOWNLOAD: (id: string) => `/files/${id}/download`,
    GENERATE_SIGNED_URL: '/files/generate-signed-url',
    BULK_DELETE: '/files/bulk-delete',
  },

  // Settings & Configuration
  SETTINGS: {
    COMPANY: '/settings/company',
    SYSTEM: '/settings/system',
    EMAIL_TEMPLATES: '/settings/email-templates',
    INTEGRATIONS: '/settings/integrations',
    API_KEYS: '/settings/api-keys',
    BACKUP: '/settings/backup',
    RESTORE: '/settings/restore',
  },

  // External Integrations
  INTEGRATIONS: {
    GOOGLE_MAPS: '/integrations/google-maps',
    PAYMENT_GATEWAYS: '/integrations/payment-gateways',
    EMAIL_SERVICE: '/integrations/email-service',
    SMS_SERVICE: '/integrations/sms-service',
    ACCOUNTING: '/integrations/accounting',
    BACKGROUND_CHECK: '/integrations/background-check',
  },

  // Webhooks
  WEBHOOKS: {
    BASE: '/webhooks',
    PAYMENT_SUCCESS: '/webhooks/payment/success',
    PAYMENT_FAILED: '/webhooks/payment/failed',
    TENANT_APPLICATION: '/webhooks/tenant/application',
    MAINTENANCE_COMPLETED: '/webhooks/maintenance/completed',
    LEASE_EXPIRING: '/webhooks/lease/expiring',
  },
} as const;

// Helper function to build query parameters
export const buildQueryString = (params: Record<string, any>): string => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, String(item)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
};

// Helper function to build URL with query parameters
export const buildUrlWithParams = (endpoint: string, params?: Record<string, any>): string => {
  if (!params) return endpoint;
  return `${endpoint}${buildQueryString(params)}`;
};

// Common query parameter interfaces
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DateRangeParams {
  startDate?: string;
  endDate?: string;
}

export interface SearchParams {
  search?: string;
  filters?: Record<string, any>;
}

// Export types for better TypeScript support
export type ApiEndpoint = typeof API_ENDPOINTS;

export default API_ENDPOINTS;