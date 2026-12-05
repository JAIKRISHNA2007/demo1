# 🛰️ Rural Land Monitoring System

**AI-Powered Satellite Monitoring for Panchayat Officials**

A low-cost system using satellite imagery, AI and GIS to monitor rural public lands, detect potential encroachment and alert Panchayat officials for verification.

---

## 🎯 Core Concept

This system protects public resources by:
1. **Monitoring** government land using satellite imagery
2. **Detecting** unauthorized changes with AI comparison
3. **Alerting** Panchayat officers automatically
4. **Enabling** quick field verification and action

---

## 🚀 Quick Start

### Run the Application

**Double-click `start.bat`** or run manually:

```bash
# Terminal 1 - Backend
cd backend
node src/server.js

# Terminal 2 - Frontend  
cd frontend
npx vite --port 5173
```

**Access:** http://localhost:5173

**Login:** 
- Username: `admin` Password: `admin123`
- Username: `officer1` Password: `officer123`

---

## ✨ Two Simple Sections

### 1️⃣ **Monitoring System**
- Interactive village map with government land boundaries
- Color-coded parcels: Green (Clear), Red (Encroached), Orange (Under Review)
- Shows how satellite AI detects changes and generates alerts
- Real-time status of monitored lands

### 2️⃣ **Panchayat Portal**
- Incoming alerts with location, affected area and detection date
- Review alerts and schedule field visits
- Update status: Reviewed / Confirmed Encroachment
- Download reports for official records

---

## 🔄 Simple Workflow

```
Satellite Image → AI Detects Change → Alert Generated → 
Officer Reviews → Field Visit → Status Update → Report
```

---

## 🛠️ Tech Stack

- **Frontend:** React + Material-UI + Leaflet Maps
- **Backend:** Node.js + Express
- **Data:** Mock satellite data (no database needed)

---

## 📦 What's Included

- 15 government land parcels across 3 Indian villages
- 3 AI-generated encroachment alerts 
- Simple 2-section interface
- Professional, easy-to-understand UI

---

## 🎓 For Demonstration

This prototype shows:
- How satellite monitoring works
- How AI detects unauthorized land use
- How Panchayat officers receive and act on alerts
- Complete workflow from detection to action

**Purpose:** Promote social justice and protect public resources (LSDG Theme 7)

---

## 📝 Project Structure

```
demo1/
├── backend/src/server.js       # API with mock data
├── frontend/src/
│   ├── App.tsx                 # Main app
│   └── pages/
│       ├── Login.tsx           # Login page
│       └── MainApp.tsx         # 2-section interface
└── start.bat                   # Quick launcher
```

---

**Built for:** Panchayat Land Protection & Social Justice 🌾
