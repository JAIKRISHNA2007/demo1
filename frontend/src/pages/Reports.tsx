import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Box, Card, CardContent, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel, Alert, Grid } from '@mui/material'

export default function Reports() {
  const queryClient = useQueryClient()
  const [selectedParcel, setSelectedParcel] = useState('')
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')

  const { data: parcels } = useQuery({
    queryKey: ['parcels'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/parcels')
      return res.data.data
    }
  })

  const { data: reports } = useQuery({
    queryKey: ['reports'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/reports')
      return res.data.data
    }
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => axios.post('http://localhost:5000/api/reports', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] })
      setSelectedParcel('')
      setTitle('')
      setNotes('')
    }
  })

  const generateMutation = useMutation({
    mutationFn: (id: string) => axios.post(`http://localhost:5000/api/reports/${id}/generate`)
  })

  const handleCreate = () => {
    if (!selectedParcel || !title) return
    
    createMutation.mutate({
      parcelId: selectedParcel,
      title,
      notes,
      comparisonImages: { before: '2023-01-15', after: '2024-01-10' },
      metrics: { affectedArea: 250, changePercentage: 5.0 },
      createdBy: 'USR-001'
    })
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Report Generation</Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Create New Report</Typography>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Select Parcel</InputLabel>
                <Select
                  value={selectedParcel}
                  onChange={(e) => setSelectedParcel(e.target.value)}
                  label="Select Parcel"
                >
                  {(parcels || []).map((p: any) => (
                    <MenuItem key={p.id} value={p.id}>{p.name} - {p.villageName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              
              <TextField
                fullWidth
                label="Report Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Notes & Observations"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <Button 
                variant="contained" 
                onClick={handleCreate}
                disabled={!selectedParcel || !title}
              >
                Save Draft
              </Button>
              
              {createMutation.isSuccess && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  Report created successfully!
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Saved Reports</Typography>
              
              {(reports || []).length === 0 && (
                <Typography color="textSecondary">No reports yet. Create one on the left.</Typography>
              )}
              
              {(reports || []).map((report: any) => (
                <Card key={report.id} variant="outlined" sx={{ mb: 2 }}>
                  <CardContent sx={{ py: 1 }}>
                    <Typography variant="body2" fontWeight="bold">{report.title}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      Parcel: {report.parcelId}
                    </Typography>
                    <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                      <Chip 
                        label={report.status} 
                        size="small" 
                        color={report.status === 'generated' ? 'success' : 'default'}
                      />
                      {report.status === 'draft' && (
                        <Button 
                          size="small" 
                          variant="contained"
                          onClick={() => generateMutation.mutate(report.id)}
                        >
                          Generate PDF
                        </Button>
                      )}
                      {report.downloadUrl && (
                        <Button size="small" variant="outlined" color="success">
                          Download
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
