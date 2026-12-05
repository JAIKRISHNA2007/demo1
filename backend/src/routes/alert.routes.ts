import { Router } from 'express';
import { mockAlerts, mockParcels } from '../data/mockData';

const router = Router();

router.get('/', (req, res) => {
  const { status, severity, limit = 50, offset = 0 } = req.query;
  
  let alerts = mockAlerts;
  
  if (status) {
    alerts = alerts.filter(a => a.status === status);
  }
  if (severity) {
    alerts = alerts.filter(a => a.severity === severity);
  }
  
  const limitNum = parseInt(limit as string);
  const offsetNum = parseInt(offset as string);
  
  const alertsData = alerts.slice(offsetNum, offsetNum + limitNum).map(a => ({
    ...a,
    parcel: mockParcels.find(p => p.id === a.parcelId)
  }));
  
  res.json({
    data: alertsData,
    pagination: {
      total: alerts.length,
      page: Math.floor(offsetNum / limitNum) + 1,
      limit: limitNum
    }
  });
});

router.get('/:id', (req, res) => {
  const alert = mockAlerts.find(a => a.id === req.params.id);
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  res.json({
    ...alert,
    parcel: mockParcels.find(p => p.id === alert.parcelId)
  });
});

router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const alertIndex = mockAlerts.findIndex(a => a.id === req.params.id);
  
  if (alertIndex === -1) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  mockAlerts[alertIndex].status = status;
  
  res.json({
    ...mockAlerts[alertIndex],
    parcel: mockParcels.find(p => p.id === mockAlerts[alertIndex].parcelId)
  });
});

export default router;
