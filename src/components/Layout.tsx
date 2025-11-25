
import { useState } from 'react';
import { Outlet, Navigate, useLocation, Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  Users,
  UserCheck,
  Calendar,
  Users2,
  MapPin,
  Bell,
  CreditCard,
  TrendingUp,
  FileText,
  Settings,
  HelpCircle,
  Menu,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Search
} from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';
import { cn } from '../utils';

// Professional navigation items with Lucide icons
const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3, badge: null },
  { name: 'Properties', href: '/properties', icon: Building2, badge: null },
  { name: 'Owners', href: '/owners', icon: Users, badge: null },
  { name: 'Tenants', href: '/tenants', icon: UserCheck, badge: null },
  { name: 'Visits', href: '/visits', icon: Calendar, badge: 3 },
  { name: 'Staff', href: '/staff', icon: Users2, badge: null },
  { name: 'Field Manager', href: '/field-manager', icon: MapPin, badge: null },
  { name: 'Notifications', href: '/notifications', icon: Bell, badge: 12 },
  { name: 'Payments', href: '/payments', icon: CreditCard, badge: 5 },
  { name: 'Reports', href: '/reports', icon: TrendingUp, badge: null },
  { name: 'CMS', href: '/cms', icon: FileText, badge: null },
  { name: 'Settings', href: '/settings', icon: Settings, badge: null },
  { name: 'Support', href: '/support', icon: HelpCircle, badge: null },
];

export function Layout() {
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        'fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 transition-all duration-300 lg:relative lg:z-auto',
        'flex flex-col shadow-xl lg:shadow-sm',
        sidebarCollapsed ? 'w-16' : 'w-64',
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          {!sidebarCollapsed && (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                RealEstate
              </span>
            </div>
          )}
          
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors hidden lg:flex"
          >
            <span className="text-gray-500">
              {sidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <div className={cn('text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4', 
            sidebarCollapsed && 'sr-only')}>
            Main Menu
          </div>
          
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                  'hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50',
                  isActive 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-500/25' 
                    : 'text-gray-700 hover:text-blue-700',
                  sidebarCollapsed && 'justify-center px-3'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className={cn(
                  "h-5 w-5 flex-shrink-0",
                  isActive ? "text-white" : "text-gray-500 group-hover:text-blue-600"
                )} />
                {!sidebarCollapsed && (
                  <>
                    <span className="ml-3 flex-1">{item.name}</span>
                    {item.badge && (
                      <span className={cn(
                        'ml-2 px-2 py-1 text-xs font-medium rounded-full',
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : 'bg-blue-100 text-blue-700 group-hover:bg-blue-200'
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {sidebarCollapsed && item.badge && (
                  <span className="absolute left-8 top-2 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Menu */}
        <div className="p-4 border-t border-gray-200">
          {!sidebarCollapsed ? (
            <div className="flex items-center">
              <img
                className="h-10 w-10 rounded-xl object-cover"
                src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                alt={`${user?.firstName} ${user?.lastName}`}
              />
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.role}
                </p>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <img
                className="h-8 w-8 rounded-lg object-cover"
                src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                alt="User"
              />
              <button
                onClick={logout}
                className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
            >
              <Menu className="h-5 w-5 text-gray-500" />
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Quick search properties, tenants, or owners..."
                  className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 -mt-1 -mr-1 px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full">
                  12
                </span>
              </button>

              {/* User Avatar */}
              <div className="relative">
                <img
                  className="h-10 w-10 rounded-xl object-cover cursor-pointer hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all"
                  src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'}
                  alt={`${user?.firstName} ${user?.lastName}`}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-200 px-6 py-3">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">
                  🏠 Dashboard
                </Link>
              </li>
              {location.pathname !== '/dashboard' && (
                <>
                  <span className="text-gray-300">›</span>
                  <li className="text-sm font-medium text-gray-900 capitalize">
                    {location.pathname.split('/')[1]?.replace('-', ' ')}
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}