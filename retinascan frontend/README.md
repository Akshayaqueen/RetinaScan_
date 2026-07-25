# RetinaAI - AI-Powered Retinal Disease Detection

A modern, production-ready React + Vite frontend for an AI-powered retinal disease detection system. Built with Tailwind CSS, Framer Motion, Recharts, and Lucide React.

## Tech Stack

- **React 19** with Vite
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router DOM** v7
- **Framer Motion** - animations
- **Recharts** - charts and analytics
- **Lucide React** - icons
- **React Hook Form** - forms

## Features

- Landing page with hero, features, testimonials, FAQ
- Role-based login (Hospital, Doctor, Technician, Patient)
- 4 role-specific dashboards with stats, charts, and tables
- Patient details with tabs (Overview, Scans, Reports, History, Notes)
- Drag & drop scan upload with progress
- AI Analysis page with disease prediction, confidence, severity meter, GradCAM heatmap, GPT summary
- Timeline-based patient history
- Searchable, filterable reports (table/card views)
- Full analytics suite with 5 chart types
- Settings (profile, hospital, users, API, notifications, security)
- **Disease Progression Tracking** - the flagship feature with visit timeline, severity tracking, treatment response

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/           # Static assets
├── components/
│   ├── layout/       # Sidebar, Navbar, Layout
│   └── ui/           # Reusable UI components
├── context/          # AuthContext
├── pages/            # All page components
├── routes/           # Route configuration
├── utils/            # Dummy data
├── App.jsx           # Root component
├── index.css         # Global styles + Tailwind
└── main.jsx          # Entry point
```

## Login Credentials

Select any role on the login page - credentials are pre-filled:
- **Hospital**: admin@retinacare.com
- **Doctor**: sarah.chen@retinacare.com
- **Technician**: emily.r@retinacare.com
- **Patient**: john.anderson@email.com

## Design

- Blue + Emerald theme
- White backgrounds with soft shadows
- Large rounded cards
- Smooth Framer Motion animations
- Responsive design
- Premium SaaS aesthetic
