import { Router } from 'express';
import { mockParcels, mockVillages } from '../data/mockData';

const router = Router();

router.get('/', (req, res) => {
  const { villageId, status, limit = 50, offset = 0 } = req.query;
  
  let parcels = mockParcels.map(p => ({
    ...p,
    villageName: mockVillages.find(v => v.id === p.villageId)?.name
  }));
  
  if (villageId) {
    parcels = parcels.filter(p => p.villageId === villageId);
  }
  if (status) {
    parcels = parcels.filter(p => p.status === status);
  }
  
  const limitNum = parseInt(limit as string);
  const offsetNum = parseInt(offset as string);
  
  res.json({
    data: parcels.slice(offsetNum, offsetNum + limitNum),
    pagination: {
      total: parcels.length,
      page: Math.floor(offsetNum / limitNum) + 1,
      limit: limitNum,
      totalPages: Math.ceil(parcels.length / limitNum)
    }
  });
});

router.get('/:id', (req, res) => {
  const parcel = mockParcels.find(p => p.id === req.params.id);
  if (!parcel) {
    return res.status(404).json({ error: 'Parcel not found' });
  }
  
  const village = mockVillages.find(v => v.id === parcel.villageId);
  
  // Mock imagery dates
  const imageryDates = [
    { date: '2023-01-15', url: `/mock-imagery/${parcel.id}/2023-01-15.jpg`, resolution: '0.5m' },
    { date: '2023-07-20', url: `/mock-imagery/${parcel.id}/2023-07-20.jpg`, resolution: '0.5m' },
    { date: '2024-01-10', url: `/mock-imagery/${parcel.id}/2024-01-10.jpg`, resolution: '0.5m' },
  ];
  
  res.json({
    ...parcel,
    villageName: village?.name,
    village,
    imageryDates
  });
});

router.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Query required' });
  }
  
  const parcels = mockParcels.filter(p => 
    p.name.toLowerCase().includes((q as string).toLowerCase()) ||
    p.id.toLowerCase().includes((q as string).toLowerCase())
  );
  
  res.json({ data: parcels });
});

export default router;
