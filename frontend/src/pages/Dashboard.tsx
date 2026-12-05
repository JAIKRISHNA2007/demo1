import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Box, Card, CardContent, Typography, Grid, Chip } from '@mui/material'
import MapIcon from '@mui/icons-material/Map'
import WarningIcon from '@mui/icons-material/Warning'
import FolderIcon from '@mui/icons-material/Folder'

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/dashboard/stats')
      return res.data
    }
  })

  const statCards = [
    { title: 'Total Villages', value: stats?.totalVillages || 0, icon: <MapIcon color="primary" /> },
    { title: 'Land Parcels', value: stats?.totalParcels || 0, icon: <MapIcon color="secondary" /> },
    { title: 'New Alerts', value: stats?.newAlerts || 0, icon: <WarningIcon color="warning" /> },
    { title: 'Total Cases', value: stats?.totalCases || 0, icon: <FolderIcon color="info" /> }
  ]

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {statCards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography color="textSecondary" variant="body2">{card.title}</Typography>
                    <Typography variant="h4">{card.value}</Typography>
                  </Box>
                  {card.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {stats && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Case Distribution</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip label={`Detected: ${stats.casesByStatus.detected}`} color="default" />
                  <Chip label={`Under Review: ${stats.casesByStatus.under_review}`} color="primary" />
                  <Chip label={`Verified: ${stats.casesByStatus.verified}`} color="success" />
                  <Chip label={`Action Taken: ${stats.casesByStatus.action_taken}`} color="secondary" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Parcel Status</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip label={`Clear: ${stats.parcelsByStatus.clear}`} color="success" />
                  <Chip label={`Encroached: ${stats.parcelsByStatus.encroached}`} color="error" />
                  <Chip label={`Under Review: ${stats.parcelsByStatus.under_review}`} color="warning" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  )
}
