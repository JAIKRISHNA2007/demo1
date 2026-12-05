import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Box, Card, CardContent, Typography, Chip, Button, Grid, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material'

export default function Cases() {
  const queryClient = useQueryClient()

  const { data: cases } = useQuery({
    queryKey: ['cases'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/cases')
      return res.data.data
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      axios.patch(`http://localhost:5000/api/cases/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cases'] })
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'detected': return 'default'
      case 'under_review': return 'primary'
      case 'verified': return 'success'
      case 'action_taken': return 'secondary'
      default: return 'default'
    }
  }

  const columns = [
    { status: 'detected', title: 'Detected' },
    { status: 'under_review', title: 'Under Review' },
    { status: 'verified', title: 'Verified' },
    { status: 'action_taken', title: 'Action Taken' }
  ]

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Case Management - Verification Workflow</Typography>
      
      <Grid container spacing={2}>
        {columns.map((column) => (
          <Grid item xs={12} md={3} key={column.status}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {column.title}
                </Typography>
                {(cases || []).filter((c: any) => c.status === column.status).map((caseItem: any) => (
                  <Card key={caseItem.id} variant="outlined" sx={{ mb: 1 }}>
                    <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                      <Typography variant="body2" fontWeight="bold">{caseItem.title}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {caseItem.parcel?.villageName || caseItem.parcelId}
                      </Typography>
                      <Typography variant="caption" display="block" sx={{ mt: 0.5 }}>
                        {caseItem.description?.substring(0, 60)}...
                      </Typography>
                      {caseItem.status === 'detected' && (
                        <Button 
                          size="small" 
                          variant="contained" 
                          sx={{ mt: 1 }}
                          onClick={() => updateMutation.mutate({ id: caseItem.id, status: 'under_review' })}
                        >
                          Review
                        </Button>
                      )}
                      {caseItem.status === 'under_review' && (
                        <Button 
                          size="small" 
                          variant="contained" 
                          color="success"
                          sx={{ mt: 1 }}
                          onClick={() => updateMutation.mutate({ id: caseItem.id, status: 'verified' })}
                        >
                          Verify
                        </Button>
                      )}
                      {caseItem.status === 'verified' && (
                        <Button 
                          size="small" 
                          variant="contained" 
                          color="secondary"
                          sx={{ mt: 1 }}
                          onClick={() => updateMutation.mutate({ id: caseItem.id, status: 'action_taken' })}
                        >
                          Complete
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
