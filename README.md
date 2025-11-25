# Real Estate Admin Panel

A modern, production-ready React admin panel for real estate rental & sales platform management. Built with cutting-edge technologies and best practices for enterprise-level applications.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Client App    │────│   API Gateway    │────│   Database      │
│   (React SPA)   │    │   (Mock/Real)    │    │   (PostgreSQL)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                        │                       │
         │                        │                       │
    ┌────▼────┐              ┌────▼────┐            ┌────▼────┐
    │ UI/UX   │              │ Business│            │ Data    │
    │ Layer   │              │ Logic   │            │ Layer   │
    └─────────┘              └─────────┘            └─────────┘
```

### Tech Stack

- **Frontend**: React 19.2, TypeScript, Vite
- **Styling**: TailwindCSS, Headless UI
- **State Management**: Zustand, TanStack Query
- **Routing**: React Router v6
- **API Client**: Axios with interceptors
- **Validation**: Zod schemas
- **Testing**: Vitest, React Testing Library
- **Docs**: Storybook
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint, Prettier, Husky

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd admin-panel

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Import seed data
npm run seed

# Start mock server (in another terminal)
npm run mock-server

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Available Scripts

### Development
```bash
npm run dev           # Start development server
npm run mock-server   # Start mock API server
npm run seed          # Import seed data
```

### Building & Testing
```bash
npm run build         # Build for production
npm run preview       # Preview production build
npm run test          # Run tests in watch mode
npm run test:run      # Run tests once
npm run test:ui       # Run tests with UI
npm run typecheck     # Check TypeScript types
```

### Code Quality
```bash
npm run lint          # Run ESLint
npm run format        # Format code with Prettier
```

## 🏢 Features

### Core Modules

1. **Dashboard**
   - Overview statistics
   - Recent activity feed
   - Quick actions

2. **Properties Management**
   - Property listing with filters
   - Add/edit/delete properties
   - Image gallery management
   - Availability tracking

3. **People Management**
   - Property owners directory
   - Tenant management
   - Contact information
   - Lease tracking

4. **Operations**
   - Visit scheduling
   - Maintenance requests
   - Payment tracking
   - Report generation

### Key Features

- 🔐 **Authentication**: JWT-based auth with refresh tokens
- 🎨 **Modern UI**: Responsive design with TailwindCSS
- 📱 **Mobile-First**: Optimized for all device sizes
- 🔍 **Advanced Search**: Full-text search with filters
- 📊 **Analytics**: Built-in reporting and charts
- 🔔 **Notifications**: Real-time updates

## 🗂️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components
│   └── Layout.tsx      # App layout wrapper
├── pages/              # Page components
├── services/           # API layer
├── stores/             # Zustand state stores
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── test/               # Test utilities & setup

mock/                   # Mock API server
seed/                   # Database seed files
.github/workflows/      # CI/CD pipelines
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` from `.env.example`:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api

# Authentication
VITE_AUTH_TOKEN_KEY=real_estate_auth_token

# External Services (replace with real keys)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key

# Feature Flags
VITE_MOCK_API=true
```

## 🧪 Testing Strategy

- Component testing with React Testing Library
- Hook testing with custom utilities
- Utility function testing
- API integration testing

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/login     # User login
POST /api/auth/refresh   # Token refresh
```

### Resource Endpoints
```
GET    /api/properties        # List properties
GET    /api/owners            # List owners
GET    /api/tenants           # List tenants
GET    /api/visits            # List visits
GET    /api/reports/dashboard # Dashboard data
```

## 🚀 Deployment

### Build Process
```bash
npm run build
npm run preview  # Test production build locally
```

### CI/CD Pipeline

GitHub Actions automatically:
1. **Code Quality**: Lint, format, type check
2. **Testing**: Run test suite
3. **Build**: Create optimized bundle
4. **Deploy**: Staging and production deployments

## 🤝 Development Workflow

1. Create feature branch from `develop`
2. Make changes with descriptive commits
3. Run pre-commit hooks (lint, test)
4. Create pull request to `develop`
5. Code review and merge

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Change port in `vite.config.ts`
2. **API connection errors**: Check mock server is running
3. **Build failures**: Clear `node_modules` and reinstall

### Debug Mode
```bash
VITE_LOG_LEVEL=debug npm run dev
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

---

**Demo Login**: admin@realestate.com / any password

**Happy coding! 🚀**
