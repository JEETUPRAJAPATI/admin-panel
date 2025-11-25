
import { 
  Building2, 
  CheckCircle, 
  Clock, 
  Calendar, 
  Handshake, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Building,
  CreditCard,
  Wrench,
  FileText,
  BarChart3,
  Map
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { cn } from '../utils';

// Mock data for KPIs with professional icons
const kpiData = [
  {
    title: 'Total Properties',
    value: '1,847',
    change: '+12%',
    trend: 'up' as const,
    icon: Building2,
    color: 'blue' as const,
  },
  {
    title: 'Active Rentals',
    value: '1,234',
    change: '+8.2%',
    trend: 'up' as const,
    icon: CheckCircle,
    color: 'green' as const,
  },
  {
    title: 'Pending Verification',
    value: '67',
    change: '-15%',
    trend: 'down' as const,
    icon: Clock,
    color: 'yellow' as const,
  },
  {
    title: 'Today\'s Visits',
    value: '23',
    change: '+5%',
    trend: 'up' as const,
    icon: Calendar,
    color: 'purple' as const,
  },
  {
    title: 'Deals Closed',
    value: '156',
    change: '+22%',
    trend: 'up' as const,
    icon: Handshake,
    color: 'indigo' as const,
  },
  {
    title: 'Revenue This Month',
    value: '$2.4M',
    change: '+18.5%',
    trend: 'up' as const,
    icon: DollarSign,
    color: 'emerald' as const,
  },
];

// Icon component mapping for activities
const getActivityIcon = (iconName: string) => {
  const icons = {
    Building,
    Calendar,
    CreditCard,
    Wrench,
    FileText
  };
  return icons[iconName as keyof typeof icons] || FileText;
};

// Updated recent activity data with icon references
const recentActivity: Array<{
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
}> = [
  {
    id: 1,
    type: 'property_added',
    title: 'New property listed',
    description: 'Luxury apartment in downtown area added by John Smith',
    time: '2 minutes ago',
    icon: 'Building',
    color: 'blue',
  },
  {
    id: 2,
    type: 'visit_scheduled',
    title: 'Visit scheduled',
    description: 'Property viewing booked for 123 Oak Street',
    time: '15 minutes ago',
    icon: 'Calendar',
    color: 'green',
  },
  {
    id: 3,
    type: 'payment_received',
    title: 'Payment received',
    description: '$3,200 rent payment from Sarah Johnson',
    time: '1 hour ago',
    icon: 'CreditCard',
    color: 'emerald',
  },
  {
    id: 4,
    type: 'maintenance_request',
    title: 'Maintenance request',
    description: 'AC repair needed at 456 Pine Avenue',
    time: '2 hours ago',
    icon: 'Wrench',
    color: 'yellow',
  },
  {
    id: 5,
    type: 'contract_signed',
    title: 'Contract signed',
    description: 'Lease agreement finalized for Mike Davis',
    time: '3 hours ago',
    icon: 'FileText',
    color: 'purple',
  },
];

// Quick actions data
const quickActions = [
  { title: 'Add Property', icon: Plus, href: '/properties/new', color: 'blue' },
  { title: 'Schedule Visit', icon: Calendar, href: '/visits/new', color: 'green' },
  { title: 'Process Payment', icon: CreditCard, href: '/payments', color: 'purple' },
  { title: 'Generate Report', icon: BarChart3, href: '/reports', color: 'indigo' },
];

const colorVariants = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    icon: 'text-blue-600',
    accent: 'border-blue-200',
  },
  green: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    icon: 'text-green-600',
    accent: 'border-green-200',
  },
  yellow: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    icon: 'text-yellow-600',
    accent: 'border-yellow-200',
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    icon: 'text-purple-600',
    accent: 'border-purple-200',
  },
  indigo: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    icon: 'text-indigo-600',
    accent: 'border-indigo-200',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    icon: 'text-emerald-600',
    accent: 'border-emerald-200',
  },
};

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Admin!</h1>
            <p className="text-blue-100 text-lg">
              Here's what's happening with your real estate business today.
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
              <BarChart3 className="h-16 w-16 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiData.map((kpi, index) => {
          const colors = colorVariants[kpi.color];
          return (
            <Card 
              key={index}
              className="relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {kpi.title}
                    </p>
                    <div className="flex items-baseline">
                      <p className="text-3xl font-bold text-gray-900">
                        {kpi.value}
                      </p>
                      <span className={cn(
                        'ml-2 text-sm font-medium px-2 py-1 rounded-full',
                        kpi.trend === 'up' 
                          ? 'text-green-700 bg-green-100' 
                          : 'text-red-700 bg-red-100'
                      )}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center',
                    colors.bg
                  )}>
                    <kpi.icon className={cn('h-6 w-6', colors.text)} />
                  </div>
                </div>
                
                {/* Trend indicator */}
                <div className="mt-4 flex items-center">
                  <div className={cn(
                    'flex items-center text-xs',
                    kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  )}>
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    vs last month
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Dashboard Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="p-6 pb-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View all
                </button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {recentActivity.map((activity) => {
                  const colors = colorVariants[activity.color as keyof typeof colorVariants];
                  const IconComponent = getActivityIcon(activity.icon);
                  return (
                    <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start space-x-4">
                        <div className={cn(
                          'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                          colors.bg
                        )}>
                          <IconComponent className={cn('h-5 w-5', colors.text)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {activity.description}
                          </p>
                          <p className="text-xs text-gray-400 mt-2">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => {
                const colors = colorVariants[action.color as keyof typeof colorVariants];
                return (
                  <button
                    key={index}
                    className={cn(
                      'w-full p-4 rounded-xl border-2 text-left transition-all duration-200',
                      'hover:shadow-md hover:-translate-y-0.5',
                      colors.bg,
                      colors.accent,
                      colors.text
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <action.icon className="h-6 w-6" />
                      <span className="font-medium">{action.title}</span>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Property Heatmap Placeholder */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">Property Heatmap</h3>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Map className="h-10 w-10 mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">Interactive map coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">API Status</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Database</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Healthy</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">File Storage</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-yellow-600">Warning</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Backup</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Up to date</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}