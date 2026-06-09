# Inventory Management System - Frontend

Modern inventory management system frontend built with Next.js and TypeScript.

## Overview

This project is the frontend application for an inventory and warehouse management system. It provides a responsive and modern user interface for managing products, inventory movements, suppliers, users, and operational reports.

The frontend communicates with a Spring Boot REST API and supports real-time updates through WebSockets.

## Features

* User authentication and authorization
* Dashboard with inventory metrics
* Product management
* Category management
* Supplier management
* Inventory entries and exits
* Stock monitoring
* Inventory movement history
* Search and filtering
* Responsive design
* Real-time notifications with WebSockets
* Form validation
* Protected routes
* REST API integration

## Technology Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Routing

* Next.js App Router
* Dynamic Routes
* Route Groups
* Layouts

### State Management

* React Context API
* Custom Hooks

### Data Handling

* Fetch API
* JSON Serialization / Deserialization
* DTO Mapping
* API Service Layer

### Authentication

* JWT Authentication
* Protected Routes
* Role-Based Access Control (RBAC)

### Real-Time Communication

* WebSocket Client
* Real-Time Notifications
* Live Inventory Updates

### Backend

Separate repository:

* Spring Boot
* Spring Security
* Spring Data JPA
* MySQL
* JWT Authentication
* REST API

## Project Structure

```text
src/
│
├── app/
├── components/
├── features/
│   ├── products/
│   ├── inventory/
│   ├── suppliers/
│   ├── users/
│   └── dashboard/
│
├── services/
├── hooks/
├── lib/
├── types/
├── utils/
└── middleware/
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

## Development Roadmap

* Authentication Module
* Dashboard Module
* Product Management
* Supplier Management
* Inventory Management
* Reporting Module
* Real-Time Notifications
* Audit Logs
* Deployment

## Author

Developed by Chaini404.
