import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { Staff } from '../types';

// Authentication state
interface AuthState {
  user: Staff | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  refreshToken: string | null;
  login: (user: Staff, token: string, refreshToken: string) => void;
  logout: () => void;
  updateUser: (user: Partial<Staff>) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        token: null,
        refreshToken: null,
        
        login: (user, token, refreshToken) => {
          set({
            user,
            token,
            refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
        },
        
        logout: () => {
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
          // Clear tokens from localStorage
          localStorage.removeItem('auth_token');
          localStorage.removeItem('refresh_token');
        },
        
        updateUser: (userData) => {
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: { ...currentUser, ...userData },
            });
          }
        },
        
        setLoading: (loading) => {
          set({ isLoading: loading });
        },
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          refreshToken: state.refreshToken,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: 'auth-store',
    }
  )
);

// UI state for sidebar, theme, etc.
interface UIState {
  sidebarCollapsed: boolean;
  darkMode: boolean;
  notifications: boolean;
  language: string;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleDarkMode: () => void;
  setNotifications: (enabled: boolean) => void;
  setLanguage: (language: string) => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set) => ({
        sidebarCollapsed: false,
        darkMode: false,
        notifications: true,
        language: 'en',
        
        toggleSidebar: () => {
          set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
        },
        
        setSidebarCollapsed: (collapsed) => {
          set({ sidebarCollapsed: collapsed });
        },
        
        toggleDarkMode: () => {
          set((state) => ({ darkMode: !state.darkMode }));
        },
        
        setNotifications: (enabled) => {
          set({ notifications: enabled });
        },
        
        setLanguage: (language) => {
          set({ language });
        },
      }),
      {
        name: 'ui-storage',
      }
    ),
    {
      name: 'ui-store',
    }
  )
);

// Global loading and error state
interface AppState {
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSuccessMessage: (message: string | null) => void;
  clearMessages: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    (set) => ({
      isLoading: false,
      error: null,
      successMessage: null,
      
      setLoading: (loading) => {
        set({ isLoading: loading });
      },
      
      setError: (error) => {
        set({ error, successMessage: null });
      },
      
      setSuccessMessage: (message) => {
        set({ successMessage: message, error: null });
      },
      
      clearMessages: () => {
        set({ error: null, successMessage: null });
      },
    }),
    {
      name: 'app-store',
    }
  )
);

// Filters and search state
interface FiltersState {
  propertyFilters: {
    type?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    city?: string;
    search?: string;
  };
  tenantFilters: {
    propertyId?: string;
    search?: string;
    hasActiveLease?: boolean;
  };
  dateRange: {
    startDate?: string;
    endDate?: string;
  };
  setPropertyFilters: (filters: Partial<FiltersState['propertyFilters']>) => void;
  setTenantFilters: (filters: Partial<FiltersState['tenantFilters']>) => void;
  setDateRange: (range: Partial<FiltersState['dateRange']>) => void;
  clearAllFilters: () => void;
}

export const useFiltersStore = create<FiltersState>()(
  devtools(
    (set) => ({
      propertyFilters: {},
      tenantFilters: {},
      dateRange: {},
      
      setPropertyFilters: (filters) => {
        set((state) => ({
          propertyFilters: { ...state.propertyFilters, ...filters },
        }));
      },
      
      setTenantFilters: (filters) => {
        set((state) => ({
          tenantFilters: { ...state.tenantFilters, ...filters },
        }));
      },
      
      setDateRange: (range) => {
        set((state) => ({
          dateRange: { ...state.dateRange, ...range },
        }));
      },
      
      clearAllFilters: () => {
        set({
          propertyFilters: {},
          tenantFilters: {},
          dateRange: {},
        });
      },
    }),
    {
      name: 'filters-store',
    }
  )
);

// Recent activities and cache
interface CacheState {
  recentProperties: string[];
  recentTenants: string[];
  recentVisits: string[];
  dashboardCache: any;
  lastUpdated: number;
  addRecentProperty: (propertyId: string) => void;
  addRecentTenant: (tenantId: string) => void;
  addRecentVisit: (visitId: string) => void;
  updateDashboardCache: (data: any) => void;
  clearCache: () => void;
}

export const useCacheStore = create<CacheState>()(
  devtools(
    persist(
      (set, get) => ({
        recentProperties: [],
        recentTenants: [],
        recentVisits: [],
        dashboardCache: null,
        lastUpdated: 0,
        
        addRecentProperty: (propertyId) => {
          const { recentProperties } = get();
          const updated = [propertyId, ...recentProperties.filter(id => id !== propertyId)].slice(0, 10);
          set({ recentProperties: updated });
        },
        
        addRecentTenant: (tenantId) => {
          const { recentTenants } = get();
          const updated = [tenantId, ...recentTenants.filter(id => id !== tenantId)].slice(0, 10);
          set({ recentTenants: updated });
        },
        
        addRecentVisit: (visitId) => {
          const { recentVisits } = get();
          const updated = [visitId, ...recentVisits.filter(id => id !== visitId)].slice(0, 10);
          set({ recentVisits: updated });
        },
        
        updateDashboardCache: (data) => {
          set({
            dashboardCache: data,
            lastUpdated: Date.now(),
          });
        },
        
        clearCache: () => {
          set({
            recentProperties: [],
            recentTenants: [],
            recentVisits: [],
            dashboardCache: null,
            lastUpdated: 0,
          });
        },
      }),
      {
        name: 'cache-storage',
        partialize: (state) => ({
          recentProperties: state.recentProperties,
          recentTenants: state.recentTenants,
          recentVisits: state.recentVisits,
        }),
      }
    ),
    {
      name: 'cache-store',
    }
  )
);

// Notification store
export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
  read: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationState {
  notifications: NotificationItem[];
  unreadCount: number;
  addNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  devtools(
    persist(
      (set, get) => ({
        notifications: [],
        unreadCount: 0,
        
        addNotification: (notification) => {
          const id = crypto.randomUUID();
          const newNotification: NotificationItem = {
            ...notification,
            id,
            timestamp: Date.now(),
            read: false,
          };
          
          set((state) => ({
            notifications: [newNotification, ...state.notifications].slice(0, 100), // Keep last 100
            unreadCount: state.unreadCount + 1,
          }));
        },
        
        markAsRead: (id) => {
          set((state) => ({
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, read: true } : n
            ),
            unreadCount: Math.max(0, state.unreadCount - 1),
          }));
        },
        
        markAllAsRead: () => {
          set((state) => ({
            notifications: state.notifications.map((n) => ({ ...n, read: true })),
            unreadCount: 0,
          }));
        },
        
        removeNotification: (id) => {
          const { notifications } = get();
          const notification = notifications.find((n) => n.id === id);
          const wasUnread = notification && !notification.read;
          
          set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
            unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
          }));
        },
        
        clearAll: () => {
          set({
            notifications: [],
            unreadCount: 0,
          });
        },
      }),
      {
        name: 'notification-storage',
        partialize: (state) => ({
          notifications: state.notifications.slice(0, 50), // Persist only last 50
        }),
      }
    ),
    {
      name: 'notification-store',
    }
  )
);

// Export all stores for easy access
export const useStores = () => ({
  auth: useAuthStore(),
  ui: useUIStore(),
  app: useAppStore(),
  filters: useFiltersStore(),
  cache: useCacheStore(),
  notifications: useNotificationStore(),
});