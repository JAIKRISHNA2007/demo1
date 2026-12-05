import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// In-memory reports storage
const reports: any[] = [];

router.get('/', (req, res) => {
  res.json({ data: reports });
});

router.post('/', (req, res) => {
  const report = {
    id: `RPT-${uuidv4().substring(0, 8)}`,
    ...req.body,
    status: 'draft',
    createdAt: new Date()
  };
  
  reports.push(report);
  res.status(201).json(report);
});

router.post('/:id/generate', (req, res) => {
  const reportIndex = reports.findIndex(r => r.id === req.params.id);
  
  if (reportIndex === -1) {
    return res.status(404).json({ error: 'Report not found' });
  }
  
  reports[reportIndex].status = 'generated';
  reports[reportIndex].downloadUrl = `/downloads/report-${req.params.id}.pdf`;
  
  res.json(reports[reportIndex]);
});

router.get('/:id', (req, res) => {
  const report = reports.find(r => r.id === req.params.id);
  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }
  res.json(report);
});

export default router;
