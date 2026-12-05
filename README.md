# Land Monitoring System for Panchayat Officers

A prototype system for monitoring government land encroachment using satellite imagery comparison and interactive mapping.

## Features

- **Interactive Map**: Google Maps-like interface to explore village land parcels
- **Satellite Imagery Comparison**: Compare images from different dates to detect changes
- **Automated Alerts**: Get notified when potential encroachment is detected
- **Case Management**: Multi-step verification workflow (Detected → Under Review → Verified → Action Taken)
- **Report Generation**: Create and export PDF reports with imagery comparisons
- **User Authentication**: Role-based access control for officers and admins

## Tech Stack

- **Frontend**: React 18 + TypeScript, Material-UI, Leaflet.js, React Query
- **Backend**: Node.js + Express, JWT Authentication
- **Database**: In-memory mock data (no database setup required for prototype)

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:3000

### Login Credentials

- **Admin**: username: `admin`, password: `admin123`
- **Officer 1**: username: `officer1`, password: `officer123`
- **Officer 2**: username: `officer2`, password: `officer123`

## Project Structure

```
demo1/
├── backend/
│   ├── src/
│   │   ├── server.ts          # Express server entry point
│   │   ├── routes/            # API route handlers
│   │   │   ├── auth.routes.ts
│   │   │   ├── parcel.routes.ts
│   │   │   ├── alert.routes.ts
│   │   │   ├── case.routes.ts
│   │   │   ├── report.routes.ts
│   │   │   └── dashboard.routes.ts
│   │   ├── data/
│   │   │   └── mockData.ts    # Mock data for prototype
│   │   └── types/
│   │       └── index.ts       # TypeScript interfaces
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Main app component
│   │   ├── main.tsx           # React entry point
│   │   ├── pages/             # Page components
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MapView.tsx
│   │   │   ├── Alerts.tsx
│   │   │   ├── Cases.tsx
│   │   │   └── Reports.tsx
│   │   └── components/
│   │       └── Layout.tsx     # App layout with sidebar
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Land Parcels
- `GET /api/parcels` - List all parcels
- `GET /api/parcels/:id` - Get parcel details

### Alerts
- `GET /api/alerts` - List alerts
- `GET /api/alerts/:id` - Get alert details
- `PATCH /api/alerts/:id/status` - Update alert status

### Cases
- `GET /api/cases` - List cases
- `GET /api/cases/:id` - Get case details
- `PATCH /api/cases/:id/status` - Update case status
- `POST /api/cases/:id/assign` - Assign case to officer

### Reports
- `GET /api/reports` - List reports
- `POST /api/reports` - Create report
- `POST /api/reports/:id/generate` - Generate PDF

### Dashboard
- `GET /api/dashboard/stats` - Get statistics

## Mock Data

The prototype uses realistic mock data:
- 5 villages in different states of India
- 15 land parcels across villages
- 5 alerts with different severity levels
- 3 cases in various workflow states
- 3 user accounts

## License

MIT

## Note

This is a prototype system with mock data. For production use:
- Add PostgreSQL database with PostGIS
- Integrate real satellite imagery APIs
- Implement actual change detection algorithms
- Add proper authentication and authorization
- Set up file storage for reports and images
