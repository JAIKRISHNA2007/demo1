import { Village, LandParcel, Alert, Case, User } from '../types';

// Mock villages (Indian village names)
export const mockVillages: Village[] = [
  { id: 'VIL-001', name: 'Rampur', district: 'Ghaziabad', state: 'Uttar Pradesh', coordinates: { lat: 28.75, lng: 77.45 }, population: 5200 },
  { id: 'VIL-002', name: 'Shivpur', district: 'Varanasi', state: 'Uttar Pradesh', coordinates: { lat: 25.35, lng: 83.00 }, population: 3800 },
  { id: 'VIL-003', name: 'Lakshmipur', district: 'Prayagraj', state: 'Uttar Pradesh', coordinates: { lat: 25.45, lng: 81.85 }, population: 4100 },
  { id: 'VIL-004', name: 'Krishnapuram', district: 'Kanchipuram', state: 'Tamil Nadu', coordinates: { lat: 12.85, lng: 79.70 }, population: 2900 },
  { id: 'VIL-005', name: 'Rajapur', district: 'Ranchi', state: 'Jharkhand', coordinates: { lat: 23.35, lng: 85.30 }, population: 4500 },
];

// Generate land parcels
function generateParcels(villageId: string, count: number): LandParcel[] {
  const parcels: LandParcel[] = [];
  const classifications = ['agricultural', 'forest', 'grazing', 'water_body'] as const;
  
  for (let i = 1; i <= count; i++) {
    const baseLat = mockVillages.find(v => v.id === villageId)?.coordinates.lat || 20;
    const baseLng = mockVillages.find(v => v.id === villageId)?.coordinates.lng || 77;
    const offset = 0.005;
    
    parcels.push({
      id: `${villageId}-PRC-${String(i).padStart(3, '0')}`,
      villageId,
      name: `Government Land ${i}`,
      area: Math.round(1000 + Math.random() * 9000),
      areaUnit: 'sq_meters',
      classification: classifications[Math.floor(Math.random() * classifications.length)],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [baseLng - offset, baseLat - offset + (i * 0.001)],
          [baseLng + offset, baseLat - offset + (i * 0.001)],
          [baseLng + offset, baseLat + offset + (i * 0.001)],
          [baseLng - offset, baseLat + offset + (i * 0.001)],
          [baseLng - offset, baseLat - offset + (i * 0.001)]
        ]]
      },
      status: Math.random() > 0.7 ? 'encroached' : Math.random() > 0.5 ? 'under_review' : 'clear'
    });
  }
  return parcels;
}

export const mockParcels: LandParcel[] = [
  ...generateParcels('VIL-001', 5),
  ...generateParcels('VIL-002', 5),
  ...generateParcels('VIL-003', 5),
];

// Mock alerts
export const mockAlerts: Alert[] = [
  { id: 'ALT-001', parcelId: 'VIL-001-PRC-001', severity: 'high', status: 'new', detectedAt: new Date('2024-01-10'), description: 'New construction detected on agricultural land', changeArea: 450, changePercentage: 8.5 },
  { id: 'ALT-002', parcelId: 'VIL-001-PRC-003', severity: 'medium', status: 'reviewed', detectedAt: new Date('2024-01-09'), description: 'Boundary extension detected', changeArea: 200, changePercentage: 4.2 },
  { id: 'ALT-003', parcelId: 'VIL-002-PRC-002', severity: 'low', status: 'new', detectedAt: new Date('2024-01-08'), description: 'Minor vegetation clearing', changeArea: 100, changePercentage: 2.1 },
  { id: 'ALT-004', parcelId: 'VIL-003-PRC-001', severity: 'high', status: 'valid', detectedAt: new Date('2024-01-07'), description: 'Encroachment confirmed - structure built', changeArea: 600, changePercentage: 12.3 },
  { id: 'ALT-005', parcelId: 'VIL-002-PRC-004', severity: 'medium', status: 'false_positive', detectedAt: new Date('2024-01-06'), description: 'Seasonal agricultural activity', changeArea: 150, changePercentage: 3.0 },
];

// Mock cases
export const mockCases: Case[] = [
  { id: 'CASE-001', parcelId: 'VIL-001-PRC-001', alertId: 'ALT-001', status: 'detected', title: 'Construction on Agricultural Land', description: 'New structure detected via satellite imagery', createdBy: 'USR-001', createdAt: new Date('2024-01-10'), updatedAt: new Date('2024-01-10') },
  { id: 'CASE-002', parcelId: 'VIL-003-PRC-001', alertId: 'ALT-004', status: 'verified', title: 'Confirmed Encroachment', description: 'Field verification completed. Structure confirmed.', assignedTo: 'USR-002', createdBy: 'USR-001', createdAt: new Date('2024-01-07'), updatedAt: new Date('2024-01-09') },
  { id: 'CASE-003', parcelId: 'VIL-002-PRC-002', alertId: 'ALT-003', status: 'under_review', title: 'Vegetation Clearing Investigation', description: 'Checking if permitted agricultural activity', assignedTo: 'USR-002', createdBy: 'USR-001', createdAt: new Date('2024-01-08'), updatedAt: new Date('2024-01-09') },
];

// Mock users
export const mockUsers: User[] = [
  { id: 'USR-001', username: 'admin', email: 'admin@panchayat.gov', role: 'admin', fullName: 'System Administrator', isActive: true, createdAt: new Date() },
  { id: 'USR-002', username: 'officer1', email: 'officer1@panchayat.gov', role: 'officer', fullName: 'Rajesh Kumar', phone: '9876543210', isActive: true, createdAt: new Date() },
  { id: 'USR-003', username: 'officer2', email: 'officer2@panchayat.gov', role: 'officer', fullName: 'Priya Singh', phone: '9876543211', isActive: true, createdAt: new Date() },
];

// User credentials (plain text for demo - in production use bcrypt)
export const mockUserCredentials: Record<string, string> = {
  'admin': 'admin123',
  'officer1': 'officer123',
  'officer2': 'officer123'
};
