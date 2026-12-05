import { Router } from 'express';
import { mockAlerts, mockCases, mockParcels, mockVillages } from '../data/mockData';

const router = Router();

router.get('/stats', (req, res) => {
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

router.get('/case-distribution', (req, res) => {
  res.json({
    data: [
      { status: 'detected', count: mockCases.filter(c => c.status === 'detected').length },
      { status: 'under_review', count: mockCases.filter(c => c.status === 'under_review').length },
      { status: 'verified', count: mockCases.filter(c => c.status === 'verified').length },
      { status: 'action_taken', count: mockCases.filter(c => c.status === 'action_taken').length }
    ]
  });
});

router.get('/recent-activity', (req, res) => {
  const activities = [
    ...mockAlerts.map(a => ({
      type: 'alert',
      id: a.id,
      description: a.description,
      timestamp: a.detectedAt,
      severity: a.severity
    })),
    ...mockCases.map(c => ({
      type: 'case',
      id: c.id,
      description: c.title,
      timestamp: c.createdAt,
      status: c.status
    }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
   .slice(0, 10);
  
  res.json({ data: activities });
});

export default router;
