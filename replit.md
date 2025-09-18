# Replit.md

## Overview

This is a modern personal portfolio website built for Keshav Yadav, a Computer Science student and Full Stack Developer. The application is a full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js) with a modern glassmorphism design, featuring dark/light mode toggle, responsive design across all devices, and interactive components. The portfolio showcases personal projects, skills, experience, and provides a contact form for potential employers or collaborators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes
- **Component Library**: Radix UI components with shadcn/ui for consistent, accessible UI components
- **State Management**: React Context API for theme management and React Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **Design System**: Glassmorphism design with smooth transitions and hover effects

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for both client and server code
- **API Design**: RESTful API architecture with middleware for logging and error handling
- **Development Setup**: Hot reloading in development with Vite integration
- **Storage Interface**: Abstracted storage layer with in-memory implementation (prepared for database integration)

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Management**: Type-safe database schemas with Zod validation
- **Migration Support**: Database migrations managed through Drizzle Kit
- **Development Storage**: In-memory storage implementation for development
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Authentication and Authorization
- **User Schema**: Prepared user management system with username/password authentication
- **Session Support**: Express session management configured for PostgreSQL
- **Type Safety**: Full type safety from database to API responses using shared schema definitions

### External Service Integrations
- **Email Service**: EmailJS integration for contact form submissions
- **Font Services**: Google Fonts integration for typography (Inter, Poppins, Fira Code)
- **Development Tools**: Replit-specific plugins for error overlay and development banner
- **Asset Management**: Static asset serving with proper path resolution

### Project Structure
The application follows a monorepo structure with clear separation of concerns:
- `/client` - React frontend application with component-based architecture
- `/server` - Express.js backend with route handling and middleware
- `/shared` - Shared TypeScript types and database schemas
- Modern tooling configuration (Vite, TypeScript, Tailwind, PostCSS)

## External Dependencies

- **Database**: PostgreSQL with Neon Database serverless integration
- **ORM**: Drizzle ORM for type-safe database operations
- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack React Query for server state and caching
- **Form Handling**: React Hook Form with Hookform Resolvers for validation
- **Email Service**: EmailJS for client-side email sending
- **Development Tools**: Vite with React plugin and Replit-specific development enhancements
- **Type Safety**: Zod for runtime type validation and schema generation
- **Session Storage**: Connect-pg-simple for PostgreSQL session management
- **Date Handling**: date-fns for date manipulation and formatting