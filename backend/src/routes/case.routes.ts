import { Router } from 'express';
import { mockCases, mockParcels, mockUsers } from '../data/mockData';

const router = Router();

router.get('/', (req, res) => {
  const { status, assignedTo } = req.query;
  
  let cases = mockCases;
  
  if (status) {
    cases = cases.filter(c => c.status === status);
  }
  if (assignedTo) {
    cases = cases.filter(c => c.assignedTo === assignedTo);
  }
  
  const casesData = cases.map(c => ({
    ...c,
    parcel: mockParcels.find(p => p.id === c.parcelId),
    assignedUser: c.assignedTo ? mockUsers.find(u => u.id === c.assignedTo) : null
  }));
  
  res.json({ data: casesData });
});

router.get('/:id', (req, res) => {
  const caseItem = mockCases.find(c => c.id === req.params.id);
  if (!caseItem) {
    return res.status(404).json({ error: 'Case not found' });
  }
  
  res.json({
    ...caseItem,
    parcel: mockParcels.find(p => p.id === caseItem.parcelId),
    assignedUser: caseItem.assignedTo ? mockUsers.find(u => u.id === caseItem.assignedTo) : null,
    timeline: [
      { status: 'detected', timestamp: caseItem.createdAt, user: 'System' },
      ...(caseItem.status !== 'detected' ? [{ status: caseItem.status, timestamp: caseItem.updatedAt, user: 'Officer' }] : [])
    ]
  });
});

router.patch('/:id/status', (req, res) => {
  const { status, comment } = req.body;
  const caseIndex = mockCases.findIndex(c => c.id === req.params.id);
  
  if (caseIndex === -1) {
    return res.status(404).json({ error: 'Case not found' });
  }
  
  mockCases[caseIndex].status = status;
  mockCases[caseIndex].updatedAt = new Date();
  
  res.json({
    ...mockCases[caseIndex],
    parcel: mockParcels.find(p => p.id === mockCases[caseIndex].parcelId)
  });
});

router.post('/:id/assign', (req, res) => {
  const { officerId } = req.body;
  const caseIndex = mockCases.findIndex(c => c.id === req.params.id);
  
  if (caseIndex === -1) {
    return res.status(404).json({ error: 'Case not found' });
  }
  
  mockCases[caseIndex].assignedTo = officerId;
  mockCases[caseIndex].status = 'under_review';
  mockCases[caseIndex].updatedAt = new Date();
  
  res.json({
    ...mockCases[caseIndex],
    assignedUser: mockUsers.find(u => u.id === officerId)
  });
});

export default router;
