# 🚀 Land Monitoring System - Quick Start

## Status: ✅ Code Complete & Pushed to GitHub

**Repository:** https://github.com/JAIKRISHNA2007/demo1

---

## 🎯 To Run the Application

### Option 1: Double-click `start.bat` (Easiest)
Just double-click the `start.bat` file in the project root. It will:
- Start backend on port 5000
- Start frontend on port 5173
- Show you the URLs

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
node src/server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npx vite --port 5173
```

---

## 🌐 Access the Application

- **Frontend URL:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

---

## 🔐 Login Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Officer | officer1 | officer123 |

---

## ✨ Features Implemented

### ✅ Core Features
- **Dashboard** - Statistics overview with cases, alerts, and parcels
- **Interactive Map** - Google Maps-like interface with Leaflet.js showing land parcels
- **Alerts Management** - View and manage encroachment alerts (High/Medium/Low severity)
- **Case Workflow** - 4-stage verification: Detected → Under Review → Verified → Action Taken
- **Reports** - Create and generate PDF reports for land parcels
- **Authentication** - JWT-based login with role-based access

### 🗺️ Map Features
- View 15 government land parcels across 3 Indian villages
- Color-coded status: Green (Clear), Red (Encroached), Orange (Under Review)
- Click parcels to see details
- Interactive zoom and pan

### 🚨 Alerts System
- 3 pre-configured alerts with different severity levels
- Change status: New → Reviewed → Valid/False Positive
- Real-time updates

### 📋 Case Management
- Kanban-style workflow board
- Drag cases through verification stages
- Assignment to officers
- Timeline tracking

---

## 📦 Project Structure

```
demo1/
├── backend/
│   ├── src/
│   │   └── server.js          # Express server with all routes
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Main app
│   │   ├── pages/             # Dashboard, Map, Alerts, Cases, Reports
│   │   └── components/        # Layout components
│   ├── package.json
│   └── node_modules/
│
├── start.bat                   # Quick start script
├── README.md                   # Full documentation
└── QUICK_START.md             # This file
```

---

## 🔧 Tech Stack

- **Frontend:** React 18 + TypeScript + Material-UI + Leaflet.js
- **Backend:** Node.js + Express (pure JavaScript, no database)
- **Data:** In-memory mock data (no setup required)

---

## 📝 Mock Data Included

- **Villages:** 3 Indian villages (Rampur, Shivpur, Lakshmipur)
- **Land Parcels:** 15 parcels with realistic coordinates
- **Alerts:** 3 encroachment alerts
- **Cases:** 2 active cases
- **Users:** 2 user accounts (admin + officer)

---

## 🐛 Troubleshooting

### Backend won't start
```bash
cd backend
npm install
node src/server.js
```

### Frontend won't start
```bash
cd frontend
npm install
npx vite --port 5173
```

### Port already in use
- Change backend port in `backend/src/server.js` (line 5)
- Change frontend port in `frontend/vite.config.ts`

---

## 🎓 Next Steps

1. **Run the application** using `start.bat`
2. **Login** with admin/admin123
3. **Explore** Dashboard → Map → Alerts → Cases → Reports
4. **Test workflows:**
   - Mark alerts as reviewed
   - Move cases through workflow stages
   - Create new reports

---

## 📄 Notes

- This is a **prototype** with mock data
- No database required
- No real satellite imagery (uses mock coordinates)
- Perfect for demonstration and UI/UX testing
- For production: Add PostgreSQL, real satellite APIs, and authentication

---

**Built with ❤️ for Panchayat Land Monitoring**
