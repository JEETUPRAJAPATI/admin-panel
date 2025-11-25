import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (load from seed data)
let database: Record<string, any[]> = {};

// Load data from JSON files
async function loadData() {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    
    // Check if data directory exists, if not use seed directory
    let sourceDir = dataDir;
    try {
      await fs.access(dataDir);
    } catch {
      sourceDir = path.join(process.cwd(), 'seed');
      console.log('📁 Using seed data (run npm run seed to generate data files)');
    }
    
    const files = ['properties.json', 'owners.json', 'tenants.json', 'staff.json', 'visits.json'];
    
    for (const file of files) {
      try {
        const content = await fs.readFile(path.join(sourceDir, file), 'utf-8');
        const tableName = file.replace('.json', '');
        database[tableName] = JSON.parse(content);
        console.log(`✅ Loaded ${database[tableName].length} ${tableName}`);
      } catch (error) {
        console.warn(`⚠️ Could not load ${file}:`, error.message);
        database[file.replace('.json', '')] = [];
      }
    }
  } catch (error) {
    console.error('❌ Failed to load data:', error);
  }
}

// Utility functions
function paginate<T>(array: T[], page: number = 1, pageSize: number = 20) {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const items = array.slice(startIndex, endIndex);
  
  return {
    data: items,
    total: array.length,
    page,
    pageSize,
    totalPages: Math.ceil(array.length / pageSize),
  };
}

function filterAndSearch<T extends Record<string, any>>(
  array: T[],
  searchFields: (keyof T)[],
  query?: string,
  filters?: Record<string, any>
): T[] {
  let filtered = [...array];
  
  // Apply filters
  if (filters) {
    filtered = filtered.filter(item => {
      return Object.entries(filters).every(([key, value]) => {
        if (value === undefined || value === null || value === '') return true;
        
        if (key.startsWith('min') && key.includes('Price')) {
          return item.price >= value;
        }
        if (key.startsWith('max') && key.includes('Price')) {
          return item.price <= value;
        }
        if (key.startsWith('min') && key.includes('Area')) {
          return item.area >= value;
        }
        if (key.startsWith('max') && key.includes('Area')) {
          return item.area <= value;
        }
        
        return item[key] === value || (item.address && item.address[key] === value);
      });
    });
  }
  
  // Apply search
  if (query) {
    const searchTerm = query.toLowerCase();
    filtered = filtered.filter(item =>
      searchFields.some(field => {
        const value = item[field];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(searchTerm);
        }
        if (typeof value === 'object' && value !== null) {
          return JSON.stringify(value).toLowerCase().includes(searchTerm);
        }
        return false;
      })
    );
  }
  
  return filtered;
}

// Mock Authentication Middleware
const mockAuth = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  // Mock user based on token
  req.user = {
    id: 'staff-001',
    role: 'admin',
    permissions: ['*']
  };
  
  next();
};

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Authentication
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication
  const user = database.staff?.find(s => s.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = 'mock_jwt_token_' + Math.random().toString(36);
  const refreshToken = 'mock_refresh_token_' + Math.random().toString(36);
  
  res.json({
    user,
    accessToken: token,
    refreshToken: refreshToken,
    expiresIn: 3600
  });
});

app.post('/api/auth/refresh', (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken || !refreshToken.startsWith('mock_refresh_token')) {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }
  
  const newToken = 'mock_jwt_token_' + Math.random().toString(36);
  const newRefreshToken = 'mock_refresh_token_' + Math.random().toString(36);
  
  res.json({
    accessToken: newToken,
    refreshToken: newRefreshToken,
    expiresIn: 3600
  });
});

// Properties
app.get('/api/properties', (req, res) => {
  const { page = 1, pageSize = 20, search, type, status, minPrice, maxPrice, city } = req.query;
  
  const filters = {
    type: type as string,
    status: status as string,
    minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
    city: city as string,
  };
  
  const filtered = filterAndSearch(
    database.properties || [],
    ['title', 'description', 'address'],
    search as string,
    filters
  );
  
  const result = paginate(filtered, parseInt(page as string), parseInt(pageSize as string));
  res.json(result);
});

app.get('/api/properties/:id', (req, res) => {
  const property = database.properties?.find(p => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }
  res.json(property);
});

app.post('/api/properties', mockAuth, (req, res) => {
  const newProperty = {
    id: 'prop-' + Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  database.properties = database.properties || [];
  database.properties.push(newProperty);
  
  res.status(201).json(newProperty);
});

app.put('/api/properties/:id', mockAuth, (req, res) => {
  const index = database.properties?.findIndex(p => p.id === req.params.id);
  if (index === -1 || index === undefined) {
    return res.status(404).json({ error: 'Property not found' });
  }
  
  database.properties[index] = {
    ...database.properties[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  
  res.json(database.properties[index]);
});

// Owners
app.get('/api/owners', (req, res) => {
  const { page = 1, pageSize = 20, search } = req.query;
  
  const filtered = filterAndSearch(
    database.owners || [],
    ['firstName', 'lastName', 'email'],
    search as string
  );
  
  const result = paginate(filtered, parseInt(page as string), parseInt(pageSize as string));
  res.json(result);
});

app.get('/api/owners/:id', (req, res) => {
  const owner = database.owners?.find(o => o.id === req.params.id);
  if (!owner) {
    return res.status(404).json({ error: 'Owner not found' });
  }
  res.json(owner);
});

// Tenants
app.get('/api/tenants', (req, res) => {
  const { page = 1, pageSize = 20, search, propertyId, hasActiveLease } = req.query;
  
  const filters = {
    propertyId: propertyId as string,
    hasActiveLease: hasActiveLease === 'true' ? true : hasActiveLease === 'false' ? false : undefined,
  };
  
  const filtered = filterAndSearch(
    database.tenants || [],
    ['firstName', 'lastName', 'email'],
    search as string,
    filters
  );
  
  const result = paginate(filtered, parseInt(page as string), parseInt(pageSize as string));
  res.json(result);
});

app.get('/api/tenants/:id', (req, res) => {
  const tenant = database.tenants?.find(t => t.id === req.params.id);
  if (!tenant) {
    return res.status(404).json({ error: 'Tenant not found' });
  }
  res.json(tenant);
});

// Visits
app.get('/api/visits', (req, res) => {
  const { page = 1, pageSize = 20, propertyId, status } = req.query;
  
  let filtered = database.visits || [];
  
  if (propertyId) {
    filtered = filtered.filter(v => v.propertyId === propertyId);
  }
  
  if (status) {
    filtered = filtered.filter(v => v.status === status);
  }
  
  // Sort by scheduled date
  filtered.sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime());
  
  const result = paginate(filtered, parseInt(page as string), parseInt(pageSize as string));
  res.json(result);
});

app.post('/api/visits', mockAuth, (req, res) => {
  const newVisit = {
    id: 'visit-' + Date.now(),
    ...req.body,
    status: 'scheduled',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  database.visits = database.visits || [];
  database.visits.push(newVisit);
  
  res.status(201).json(newVisit);
});

// Staff
app.get('/api/staff', mockAuth, (req, res) => {
  const { page = 1, pageSize = 20 } = req.query;
  
  const result = paginate(database.staff || [], parseInt(page as string), parseInt(pageSize as string));
  res.json(result);
});

// Dashboard data
app.get('/api/reports/dashboard', mockAuth, (req, res) => {
  const properties = database.properties || [];
  const tenants = database.tenants || [];
  const visits = database.visits || [];
  
  const stats = {
    totalProperties: properties.length,
    availableProperties: properties.filter(p => p.status === 'available').length,
    rentedProperties: properties.filter(p => p.status === 'rented').length,
    totalTenants: tenants.length,
    activeLeases: tenants.filter(t => t.propertyId).length,
    scheduledVisits: visits.filter(v => v.status === 'scheduled').length,
    monthlyRevenue: properties
      .filter(p => p.status === 'rented')
      .reduce((sum, p) => sum + (p.price || 0), 0),
  };
  
  const recentActivities = [
    ...visits.slice(0, 5).map(v => ({
      id: v.id,
      type: 'visit',
      title: `Visit scheduled for ${v.visitorName}`,
      timestamp: v.scheduledDate,
    })),
    ...properties.slice(0, 3).map(p => ({
      id: p.id,
      type: 'property',
      title: `Property ${p.title} updated`,
      timestamp: p.updatedAt,
    })),
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 10);
  
  res.json({
    stats,
    recentActivities,
    chartData: {
      monthlyRevenue: [
        { month: 'Jan', revenue: 45000 },
        { month: 'Feb', revenue: 47000 },
        { month: 'Mar', revenue: 48000 },
        { month: 'Apr', revenue: 52000 },
        { month: 'May', revenue: 51000 },
        { month: 'Jun', revenue: 54000 },
      ],
      propertyTypes: [
        { type: 'apartment', count: properties.filter(p => p.type === 'apartment').length },
        { type: 'house', count: properties.filter(p => p.type === 'house').length },
        { type: 'condo', count: properties.filter(p => p.type === 'condo').length },
        { type: 'commercial', count: properties.filter(p => p.type === 'commercial').length },
      ],
    },
  });
});

// Error handling
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
async function startServer() {
  await loadData();
  
  app.listen(PORT, () => {
    console.log(`🚀 Mock API Server running on http://localhost:${PORT}`);
    console.log(`📊 Loaded data:`);
    Object.entries(database).forEach(([key, value]) => {
      console.log(`  ${key}: ${value.length} records`);
    });
    console.log(`\n🔗 Available endpoints:`);
    console.log(`  GET  /health - Health check`);
    console.log(`  POST /api/auth/login - Authentication`);
    console.log(`  GET  /api/properties - List properties`);
    console.log(`  GET  /api/owners - List owners`);
    console.log(`  GET  /api/tenants - List tenants`);
    console.log(`  GET  /api/visits - List visits`);
    console.log(`  GET  /api/reports/dashboard - Dashboard data`);
    console.log(`\n💡 Test login: admin@realestate.com / any password`);
  });
}

startServer().catch(console.error);