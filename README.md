# TaskFlow - Professional Task Management System

> A production-ready full-stack task management application showcasing modern web development practices.

## 🎯 Project Overview

TaskFlow is a comprehensive task management system that demonstrates enterprise-level development practices including authentication, authorization, API documentation, testing, and data export capabilities.

**Live Demo Features:**

- 📊 **API Documentation**: Interactive Swagger UI at `/api-docs`
- 🔐 **Role-Based Access Control**: Admin and User roles with different permissions
- ✅ **Comprehensive Testing**: Unit and integration tests with Jest
- 📤 **Data Export**: CSV export functionality for business users
- 🛡️ **Input Validation**: Robust validation with detailed error messages

## 🚀 Key Features

### 🔒 Authentication & Authorization

- **Secure Authentication** - bcrypt password hashing, session management
- **Role-Based Access Control** - Admin/User roles with different permissions
- **Protected Routes** - Frontend and backend route protection
- **Session Persistence** - PostgreSQL-backed session storage

### 📋 Task Management

- **Full CRUD Operations** - Create, read, update, delete tasks
- **Status Workflow** - Pending → In Progress → Completed
- **Advanced Filtering** - Search, filter by status, due date
- **Bulk Operations** - Mark all tasks as complete
- **Data Export** - Export tasks to CSV format

### 👥 User Management (Admin)

- **User Creation** - Admins can create new users
- **User Overview** - View all system users
- **System Statistics** - Total users, tasks, and analytics

### 🎨 User Experience

- **Responsive Design** - Mobile-first, works on all devices
- **Multiple Views** - Grid and list view modes
- **Real-time Updates** - Optimistic UI updates
- **Toast Notifications** - User feedback for all actions

## 🏗️ Technical Architecture

### Frontend Stack

```
├── React 18 (Hooks, Context)
├── TypeScript (Type Safety)
├── Tailwind CSS (Styling)
├── shadcn/ui (Component Library)
├── TanStack Query (State Management)
├── Wouter (Routing)
├── React Hook Form + Zod (Forms & Validation)
└── Vite (Build Tool)
```

### Backend Stack

```
├── Node.js + Express.js (REST API)
├── TypeScript (End-to-end Type Safety)
├── PostgreSQL (Database)
├── Drizzle ORM (Type-safe Database Operations)
├── Passport.js (Authentication)
├── bcrypt (Password Hashing)
├── Swagger (API Documentation)
└── Jest + Supertest (Testing)
```

### Development Tools

```
├── ESLint + Prettier (Code Quality)
├── Jest (Testing Framework)
├── Swagger UI (API Documentation)
├── Zod (Runtime Validation)
└── Cross-env (Environment Management)
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 20+**
- **PostgreSQL** (local or cloud)
- **Git**

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd TaskFlow

# 2. Install dependencies
npm install

# 3. Set up environment variables
# Create .env file with:
DATABASE_URL=postgresql://username:password@localhost:5432/taskflow
SESSION_SECRET=your-secret-key-here

# 4. Set up database
npm run db:push
node create-users.js  # Creates test accounts

# 5. Start development server
npm run dev
```

### 🎮 Demo Accounts

| Role      | Email                | Password   | Capabilities                        |
| --------- | -------------------- | ---------- | ----------------------------------- |
| **Admin** | `admin@taskflow.com` | `admin123` | Full system access, user management |
| **User**  | `user@taskflow.com`  | `user123`  | Personal task management only       |

### 📚 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run test suite
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
npm run db:push      # Push database schema
```

## 📖 API Documentation

### Interactive Documentation

**Swagger UI Available**: `http://localhost:5000/api-docs`

### Core Endpoints

#### Authentication

```http
POST /api/register    # Register new user
POST /api/login       # User login
POST /api/logout      # User logout
GET  /api/user        # Get current user
```

#### Task Management

```http
GET    /api/tasks              # Get user tasks
POST   /api/tasks              # Create task
PUT    /api/tasks/:id          # Update task
DELETE /api/tasks/:id          # Delete task
GET    /api/tasks/stats        # Task statistics
POST   /api/tasks/mark-all-done # Bulk complete
```

#### Admin Operations

```http
GET  /api/admin/users          # List all users
GET  /api/admin/stats          # System statistics
POST /api/admin/create-user    # Create new user
```

#### User Profile

```http
PUT /api/user/profile          # Update profile
PUT /api/user/password         # Change password
```

### Error Handling

- **400** - Validation errors with detailed field messages
- **401** - Authentication required
- **403** - Insufficient permissions (admin required)
- **404** - Resource not found
- **409** - Conflict (duplicate email/username)
- **500** - Server error

## 🎨 Application Features

### 🏠 Dashboard (`/`)

- **Task Statistics** - Visual cards showing pending, in-progress, completed counts
- **Quick Actions** - Create task, mark all done, filter options
- **Recent Tasks** - Grid/list view with status indicators

### 📋 Tasks Page (`/tasks`)

- **Advanced Filtering** - Search, status filter, sort options
- **Data Export** - CSV download functionality
- **Bulk Operations** - Multi-select and batch actions

### 👑 Admin Panel (`/admin`) - Admin Only

- **User Management** - View all users, create new accounts
- **System Analytics** - User count, task statistics
- **Role Assignment** - Create admin or regular users

### ⚙️ Settings (`/settings`)

- **Profile Management** - Update username, view account info
- **Security** - Change password with validation
- **Account Details** - Role, creation date, email

## 🧪 Testing & Quality Assurance

### Test Coverage

```bash
# Run all tests
npm test

# Watch mode for development
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Categories

- **Unit Tests** - Individual function validation
- **Integration Tests** - API endpoint testing
- **Validation Tests** - Input validation schemas
- **Authentication Tests** - Login/register flows

### Code Quality

- **TypeScript** - 100% type coverage
- **ESLint** - Code style enforcement
- **Zod Validation** - Runtime type checking
- **Error Handling** - Comprehensive error management

## 🏗️ Project Structure

```
TaskFlow/
├── 📁 client/              # React Frontend
│   ├── 📁 src/
│   │   ├── 📁 components/   # Reusable UI components
│   │   ├── 📁 pages/        # Route components
│   │   ├── 📁 hooks/        # Custom React hooks
│   │   └── 📁 lib/          # Utilities & config
│   └── 📄 index.html
├── 📁 server/              # Express.js Backend
│   ├── 📄 auth.ts          # Authentication logic
│   ├── 📄 routes.ts        # API endpoints
│   ├── 📄 storage.ts       # Database operations
│   ├── 📄 validation.ts    # Input validation
│   └── 📄 swagger.ts       # API documentation
├── 📁 shared/              # Shared TypeScript types
│   └── 📄 schema.ts        # Database schema
├── 📁 tests/               # Test suite
│   ├── 📄 auth.test.ts     # Authentication tests
│   ├── 📄 api.test.ts      # API endpoint tests
│   └── 📄 validation.test.ts # Validation tests
└── 📄 package.json
```

## 🗄️ Database Schema

### Users Table

```sql
users {
  id: UUID (Primary Key)
  username: VARCHAR(50) UNIQUE
  email: VARCHAR(255) UNIQUE
  password: VARCHAR(255) (bcrypt hashed)
  role: ENUM('user', 'admin')
  created_at: TIMESTAMP
}
```

### Tasks Table

```sql
tasks {
  id: UUID (Primary Key)
  title: VARCHAR(200)
  description: TEXT
  status: ENUM('pending', 'in-progress', 'done')
  due_date: TIMESTAMP (nullable)
  user_id: UUID (Foreign Key → users.id)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
}
```

## 🔐 Security Implementation

### Authentication & Authorization

- ✅ **bcrypt Password Hashing** - Salted password storage
- ✅ **Session Management** - PostgreSQL-backed sessions
- ✅ **Role-Based Access Control** - Admin/User permissions
- ✅ **Route Protection** - Frontend and backend guards

### Data Security

- ✅ **Input Validation** - Zod schemas on all endpoints
- ✅ **SQL Injection Prevention** - Parameterized queries
- ✅ **XSS Protection** - Input sanitization
- ✅ **Error Handling** - No sensitive data in error messages

## 🚀 Production Considerations

### Performance

- **Database Indexing** - Optimized queries
- **Caching Strategy** - TanStack Query client-side caching
- **Bundle Optimization** - Vite build optimization

### Monitoring

- **Error Logging** - Comprehensive error tracking
- **API Documentation** - Swagger for API monitoring
- **Health Checks** - Database connection monitoring

### Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL/TLS certificates installed
- [ ] Session secret rotated
- [ ] CORS policies configured

## 💼 Interview Highlights

### Technical Skills Demonstrated

- **Full-Stack Development** - React + Node.js + PostgreSQL
- **TypeScript Proficiency** - End-to-end type safety
- **API Design** - RESTful APIs with proper HTTP status codes
- **Database Design** - Normalized schema with relationships
- **Testing** - Unit and integration test coverage
- **Documentation** - Comprehensive API docs with Swagger

### Best Practices Implemented

- **Security First** - Authentication, authorization, input validation
- **Error Handling** - Graceful error management with user feedback
- **Code Quality** - TypeScript, ESLint, consistent patterns
- **User Experience** - Responsive design, loading states, notifications
- **Developer Experience** - Hot reload, type safety, clear project structure

### Business Features

- **Role Management** - Multi-user system with permissions
- **Data Export** - CSV export for business reporting
- **Audit Trail** - Created/updated timestamps
- **Bulk Operations** - Efficient task management

---

## 📞 Contact

**Project Author**: [Your Name]  
**Role**: Full-Stack Developer (2+ Years Experience)  
**Tech Stack**: React, Node.js, TypeScript, PostgreSQL

**Key Strengths Demonstrated**:

- Modern React development with hooks and context
- RESTful API design with proper authentication
- Database design and ORM usage
- Testing and documentation practices
- Security-first development approach

---

_This project showcases production-ready development practices suitable for enterprise applications._
