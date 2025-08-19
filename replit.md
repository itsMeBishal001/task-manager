# TaskFlow Task Management App

## Overview

TaskFlow is a feature-rich task management application built with a modern full-stack architecture. The app provides comprehensive task management capabilities including user authentication, CRUD operations for tasks, filtering and search functionality, and role-based access control. It features a clean, responsive user interface with real-time statistics and supports both regular users and administrators with different permission levels.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built using **React 18** with TypeScript and modern hooks-based architecture. The application uses **Wouter** for lightweight client-side routing and **TanStack Query** for server state management and caching. The UI is constructed with **shadcn/ui** components built on top of **Radix UI** primitives, providing accessible and customizable interface elements. **Tailwind CSS** handles styling with a custom design system using CSS variables for theming.

Key architectural decisions:
- **Component-based architecture**: Modular, reusable components with clear separation of concerns
- **Custom hooks**: Centralized authentication and UI state management (useAuth, useToast)
- **Protected routes**: Route-level authentication guards ensuring secure access
- **Form validation**: React Hook Form with Zod schema validation for type-safe forms
- **Responsive design**: Mobile-first approach with consistent UI across devices

### Backend Architecture
The server is built on **Node.js** with **Express.js** providing a RESTful API. Authentication is handled through **Passport.js** with local strategy using session-based authentication stored in PostgreSQL. The application implements **bcrypt** for secure password hashing and uses **express-session** with PostgreSQL session storage for persistent login sessions.

API endpoints follow REST conventions:
- `/api/auth/*` - Authentication routes (register, login, logout, user)
- `/api/tasks` - CRUD operations for tasks
- `/api/tasks/stats` - Task statistics endpoint
- `/api/tasks/mark-all-done` - Bulk operations endpoint

Security features:
- **Password hashing**: Secure password storage using bcrypt
- **Session management**: Server-side session storage with PostgreSQL
- **Role-based access**: User and admin role differentiation
- **Input validation**: Server-side validation using Zod schemas
- **CORS protection**: Configured for secure cross-origin requests

### Data Storage
The application uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database operations. The database schema includes two main entities with proper relationships and constraints:

**Users table**:
- UUID primary keys for security
- Unique constraints on username and email
- Role-based permissions (user/admin)
- Timestamps for audit trails

**Tasks table**:
- Foreign key relationship to users with cascade delete
- Status enum (pending, in-progress, done)
- Optional due dates for scheduling
- Automatic timestamp tracking for created/updated times

Database migrations are managed through Drizzle Kit, ensuring consistent schema updates across environments.

### Authentication & Authorization
The application implements session-based authentication with role-based access control:

**Authentication flow**:
- User registration with email/username validation
- Secure login with bcrypt password verification
- Persistent sessions stored in PostgreSQL
- Automatic session cleanup and expiration

**Authorization levels**:
- **Regular users**: Can only view and manage their own tasks
- **Admin users**: Can view all users' tasks and perform administrative functions
- **Protected routes**: Client-side route guards prevent unauthorized access
- **API protection**: Server-side middleware ensures authenticated requests

### Development & Build Configuration
The application uses **Vite** for fast development builds and **TypeScript** for type safety. The build process includes:

- **Hot module replacement**: Fast development iteration with Vite
- **Type checking**: Comprehensive TypeScript configuration
- **Path aliases**: Clean import statements with @ and @shared aliases
- **Environment configuration**: Separate development and production settings
- **Static file serving**: Optimized asset delivery in production

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Database URL**: Environment-configured connection string for flexibility

### UI Component Libraries
- **shadcn/ui**: Pre-built accessible components with consistent design
- **Radix UI**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Comprehensive icon library for consistent iconography

### Development Tools
- **Replit Integration**: Development environment optimizations and runtime error handling
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **ESBuild**: Fast bundling for server-side code in production

### Authentication & Security
- **bcryptjs**: Password hashing and verification
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Passport.js**: Authentication middleware with local strategy

### Form Management & Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: TypeScript-first schema validation for forms and API
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### State Management & Data Fetching
- **TanStack Query**: Server state management with caching and synchronization
- **React Context**: Client-side authentication state management

## Recent Changes

**January 2024 - Complete TaskFlow Implementation**
- Built full-stack task management application with React + Express.js + PostgreSQL
- Implemented session-based authentication with admin/user roles
- Created comprehensive task CRUD operations with status workflow (pending/in-progress/done)
- Added advanced filtering, search, and dashboard statistics
- Built responsive UI with grid/list view modes and mobile support
- Set up database with proper schema migrations and seed data
- Created test accounts: admin@taskflow.com/admin123 and user@taskflow.com/user123
- Fixed date handling issues in task creation and display
- Application is fully functional and ready for production deployment