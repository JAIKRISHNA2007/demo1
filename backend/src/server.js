const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const mockVillages = [
  { id: 'VIL-001', name: 'Rampur', district: 'Ghaziabad', state: 'Uttar Pradesh', coordinates: { lat: 28.75, lng: 77.45 }, population: 5200 },
  { id: 'VIL-002', name: 'Shivpur', district: 'Varanasi', state: 'Uttar Pradesh', coordinates: { lat: 25.35, lng: 83.00 }, population: 3800 },
  { id: 'VIL-003', name: 'Lakshmipur', district: 'Prayagraj', state: 'Uttar Pradesh', coordinates: { lat: 25.45, lng: 81.85 }, population: 4100 },
];

const mockParcels = [];
for (let v = 1; v <= 3; v++) {
  for (let i = 1; i <= 5; i++) {
    const village = mockVillages[v-1];
    mockParcels.push({
      id: `VIL-00${v}-PRC-00${i}`,
      villageId: village.id,
      villageName: village.name,
      name: `Government Land ${i}`,
      area: Math.round(1000 + Math.random() * 9000),
      areaUnit: 'sq_meters',
      classification: ['agricultural', 'forest', 'grazing'][i % 3],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [village.coordinates.lng - 0.005, village.coordinates.lat - 0.005 + (i * 0.001)],
          [village.coordinates.lng + 0.005, village.coordinates.lat - 0.005 + (i * 0.001)],
          [village.coordinates.lng + 0.005, village.coordinates.lat + 0.005 + (i * 0.001)],
          [village.coordinates.lng - 0.005, village.coordinates.lat + 0.005 + (i * 0.001)],
          [village.coordinates.lng - 0.005, village.coordinates.lat - 0.005 + (i * 0.001)]
        ]]
      },
      status: i <= 2 ? 'encroached' : i <= 4 ? 'clear' : 'under_review'
    });
  }
}

const mockAlerts = [
  { id: 'ALT-001', parcelId: 'VIL-001-PRC-001', severity: 'high', status: 'new', detectedAt: '2024-01-10', description: 'New construction detected on agricultural land', changeArea: 450, changePercentage: 8.5 },
  { id: 'ALT-002', parcelId: 'VIL-001-PRC-003', severity: 'medium', status: 'reviewed', detectedAt: '2024-01-09', description: 'Boundary extension detected', changeArea: 200, changePercentage: 4.2 },
  { id: 'ALT-003', parcelId: 'VIL-002-PRC-002', severity: 'low', status: 'new', detectedAt: '2024-01-08', description: 'Minor vegetation clearing', changeArea: 100, changePercentage: 2.1 },
];

const mockCases = [
  { id: 'CASE-001', parcelId: 'VIL-001-PRC-001', alertId: 'ALT-001', status: 'detected', title: 'Construction on Agricultural Land', description: 'New structure detected via satellite imagery', createdBy: 'USR-001', createdAt: '2024-01-10', updatedAt: '2024-01-10' },
  { id: 'CASE-002', parcelId: 'VIL-003-PRC-001', alertId: 'ALT-001', status: 'verified', title: 'Confirmed Encroachment', description: 'Field verification completed', assignedTo: 'USR-002', createdBy: 'USR-001', createdAt: '2024-01-07', updatedAt: '2024-01-09' },
];

const mockUsers = [
  { id: 'USR-001', username: 'admin', email: 'admin@panchayat.gov', role: 'admin', fullName: 'System Administrator', isActive: true },
  { id: 'USR-002', username: 'officer1', email: 'officer1@panchayat.gov', role: 'officer', fullName: 'Rajesh Kumar', phone: '9876543210', isActive: true },
];

const users = {
  admin: { password: 'admin123', user: mockUsers[0] },
  officer1: { password: 'officer123', user: mockUsers[1] }
};

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const userData = users[username];
  
  if (!userData || userData.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({ user: userData.user, token: 'mock-jwt-token-' + username });
});

app.get('/api/auth/me', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  res.json(mockUsers[0]);
});

// Parcel routes
app.get('/api/parcels', (req, res) => {
  res.json({ data: mockParcels, pagination: { total: mockParcels.length, page: 1, limit: 50 } });
});

app.get('/api/parcels/:id', (req, res) => {
  const parcel = mockParcels.find(p => p.id === req.params.id);
  if (!parcel) return res.status(404).json({ error: 'Not found' });
  res.json({ ...parcel, imageryDates: [
    { date: '2023-01-15', url: `/mock-imagery/${parcel.id}/2023-01-15.jpg` },
    { date: '2024-01-10', url: `/mock-imagery/${parcel.id}/2024-01-10.jpg` }
  ]});
});

// Alert routes
app.get('/api/alerts', (req, res) => {
  res.json({ data: mockAlerts.map(a => ({ ...a, parcel: mockParcels.find(p => p.id === a.parcelId) })), pagination: { total: mockAlerts.length } });
});

app.patch('/api/alerts/:id/status', (req, res) => {
  const alert = mockAlerts.find(a => a.id === req.params.id);
  if (alert) alert.status = req.body.status;
  res.json(alert);
});

// Case routes
app.get('/api/cases', (req, res) => {
  res.json({ data: mockCases.map(c => ({ ...c, parcel: mockParcels.find(p => p.id === c.parcelId) })) });
});

app.patch('/api/cases/:id/status', (req, res) => {
  const caseItem = mockCases.find(c => c.id === req.params.id);
  if (caseItem) caseItem.status = req.body.status;
  res.json(caseItem);
});

// Dashboard
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalVillages: mockVillages.length,
    totalParcels: mockParcels.length,
    totalAlerts: mockAlerts.length,
    newAlerts: mockAlerts.filter(a => a.status === 'new').length,
    highSeverityAlerts: mockAlerts.filter(a => a.severity === 'high').length,
    totalCases: mockCases.length,
    casesByStatus: {
      detected: mockCases.filter(c => c.status === 'detected').length,
      under_review: mockCases.filter(c => c.status === 'under_review').length,
      verified: mockCases.filter(c => c.status === 'verified').length,
      action_taken: mockCases.filter(c => c.status === 'action_taken').length
    },
    parcelsByStatus: {
      clear: mockParcels.filter(p => p.status === 'clear').length,
      encroached: mockParcels.filter(p => p.status === 'encroached').length,
      under_review: mockParcels.filter(p => p.status === 'under_review').length
    }
  });
});

// Reports
const reports = [];
app.get('/api/reports', (req, res) => res.json({ data: reports }));
app.post('/api/reports', (req, res) => {
  const report = { id: 'RPT-' + Date.now(), ...req.body, status: 'draft', createdAt: new Date() };
  reports.push(report);
  res.status(201).json(report);
});
app.post('/api/reports/:id/generate', (req, res) => {
  const report = reports.find(r => r.id === req.params.id);
  if (report) {
    report.status = 'generated';
    report.downloadUrl = `/downloads/report-${req.params.id}.pdf`;
  }
  res.json(report);
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/health`);
});
