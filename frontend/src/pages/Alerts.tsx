import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Box, Card, CardContent, Typography, List, ListItem, ListItemText, Chip, Button, Alert as MuiAlert } from '@mui/material'

export default function Alerts() {
  const queryClient = useQueryClient()

  const { data: alerts } = useQuery({
    queryKey: ['alerts'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/alerts')
      return res.data.data
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      axios.patch(`http://localhost:5000/api/alerts/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] })
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'info'
      default: return 'default'
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Encroachment Alerts</Typography>
      
      <List>
        {(alerts || []).map((alert: any) => (
          <Card key={alert.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="h6">{alert.description}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Parcel: {alert.parcelId} | Detected: {new Date(alert.detectedAt).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Change Area: {alert.changeArea} m² ({alert.changePercentage}%)
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Chip 
                    label={alert.severity.toUpperCase()} 
                    color={getSeverityColor(alert.severity)}
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <br />
                  <Chip 
                    label={alert.status.replace('_', ' ').toUpperCase()} 
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Box>
              
              {alert.status === 'new' && (
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button 
                    size="small" 
                    variant="contained" 
                    color="success"
                    onClick={() => updateMutation.mutate({ id: alert.id, status: 'reviewed' })}
                  >
                    Mark Reviewed
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined"
                    onClick={() => updateMutation.mutate({ id: alert.id, status: 'valid' })}
                  >
                    Mark Valid
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined" 
                    color="error"
                    onClick={() => updateMutation.mutate({ id: alert.id, status: 'false_positive' })}
                  >
                    False Positive
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </List>
    </Box>
  )
}
