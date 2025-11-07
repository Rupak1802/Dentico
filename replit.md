# Dentico - Modern Dental Clinic Website

A beautiful, modern dental clinic website featuring appointment booking, treatment showcases, and product displays.

## Overview

Dentico is a responsive landing page for a dental clinic that emphasizes health benefits of straight teeth and promotes modern dental care services. The site features smooth animations, a professional design, and a fully functional appointment booking system.

## Features

### Completed
- **Hero Section**: Eye-catching gradient background with "Smile with Confidence" headline, patient stats, and prominent CTAs
- **Treatments Showcase**: Four treatment cards (Invisalign, Space Maintainers, Lingual Braces, Ceramic Braces) with hover effects
- **Health Benefits Section**: Highlights the advantages of straight teeth with checkmark lists
- **Featured Products**: Product cards displaying orthodontic items with prices and add-to-cart functionality
- **Appointment Booking**: Fully functional form that saves appointments to in-memory storage
  - Form validation
  - Success/error notifications
  - Backend API integration
- **Sticky Navigation**: Responsive navbar with dropdown for treatments
- **Footer**: Complete contact information, quick links, office hours, and social media

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TreatmentsSection.tsx
│   │   ├── HealthBenefitsSection.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── AppointmentSection.tsx
│   │   ├── Footer.tsx
│   │   └── examples/       # Component examples for previewing
│   ├── pages/
│   │   └── Home.tsx
│   └── App.tsx
│
server/
├── routes.ts              # API endpoints
├── storage.ts             # In-memory data storage
└── index.ts

shared/
└── schema.ts              # Shared types and schemas
```

## Tech Stack

- **Frontend**: React, Wouter (routing), TanStack Query
- **Styling**: Tailwind CSS, Shadcn UI components
- **Backend**: Express.js
- **Storage**: In-memory (MemStorage)
- **Validation**: Zod
- **TypeScript**: Full type safety across frontend and backend

## API Endpoints

### POST /api/appointments
Creates a new appointment booking.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "date": "string (YYYY-MM-DD)",
  "time": "string (HH:MM)",
  "treatment": "string",
  "message": "string (optional)"
}
```

**Response (201):**
```json
{
  "success": true,
  "appointment": {
    "id": "string",
    "name": "string",
    "date": "string",
    "time": "string",
    "treatment": "string"
  }
}
```

### GET /api/appointments
Retrieves all appointments sorted by creation date (newest first).

**Response (200):**
```json
{
  "appointments": [...]
}
```

## Design System

### Colors
- **Primary (Deep Red)**: #B0303B - Used for CTAs, accents, and branding
- **Secondary (Cream)**: #FBEDE3 - Background sections, soft accents
- **Accent (Green)**: #2E8B75 - Trust indicators, success states
- **Text (Dark Gray)**: #2D2D2D - Primary text color

### Typography
- **Headings**: Poppins (Bold, 700)
- **Body**: Inter (Regular, 400)
- Loaded via Google Fonts

### Components
- Rounded buttons with 12px border-radius
- Cards with 16px border-radius
- Hover effects using the built-in `hover-elevate` utility class
- Smooth transitions and animations

## Running the Project

The application is configured to run with:
```bash
npm run dev
```

This starts both the Express backend and Vite frontend on port 5000.

## Recent Changes

- ✅ Created appointment schema and storage interface
- ✅ Implemented POST /api/appointments endpoint with validation
- ✅ Implemented GET /api/appointments endpoint
- ✅ Connected frontend form to backend API
- ✅ Added loading states and error handling
- ✅ Tested end-to-end appointment booking flow

## User Preferences

None specified yet.

## Future Enhancements

Potential additions for future phases:
- Database persistence (PostgreSQL migration ready)
- Email notifications when appointments are booked
- Admin dashboard to manage appointments
- Multi-page routing (Our Practice, Contact pages)
- Shopping cart functionality for products
- Patient testimonials section
- Real-time appointment availability calendar
