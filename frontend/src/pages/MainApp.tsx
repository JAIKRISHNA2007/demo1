import { useState, useEffect } from 'react'
import axios from 'axios'
import { Box, AppBar, Toolbar, Typography, Button, Card, CardContent, Grid, Chip, Alert as MuiAlert, Paper, Divider, LinearProgress } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import SatelliteAltIcon from '@mui/icons-material/SatelliteAlt'
import CompareArrowsIcon from '@mui/icons-material/CompareArrows'

const ML_API = 'http://localhost:5001'

const locationMetadata: any = {
  loc1: {
    name: 'Government Land - Plot 234, Rampur Village',
    coords: '28.7519°N, 77.4538°E',
    changeType: 'Construction',
    detectedDate: '2024-12-03',
    description: 'New construction structure detected on agricultural land'
  },
  loc2: {
    name: 'Government Land - Plot 891, Lakshmipur Village',
    coords: '25.4487°N, 81.8520°E',
    changeType: 'Deforestation',
    detectedDate: '2024-12-04',
    description: 'Tree clearing detected in forest reserve area'
  },
  loc3: {
    name: 'Government Land - Plot 567, Shivpur Village',
    coords: '25.3550°N, 83.0005°E',
    changeType: 'None',
    detectedDate: '2024-12-04',
    description: 'No significant changes detected'
  }
}

export default function MainApp() {
  const [locations, setLocations] = useState<any[]>([])
  const [selectedLocation, setSelectedLocation] = useState<any>(null)
  const [reviewed, setReviewed] = useState<string[]>([])
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [mlStatus, setMlStatus] = useState('Connecting...')
  const navigate = useNavigate()

  useEffect(() => {
    // Check ML backend status
    axios.get(`${ML_API}/api/health`)
      .then(res => {
        setMlStatus(`✅ ${res.data.model}`)
        return axios.get(`${ML_API}/api/locations`)
      })
      .then(res => {
        const locs = res.data.locations
          .filter((l: any) => l.changed)
          .map((l: any) => ({
            ...l,
            ...locationMetadata[l.id],
            beforeImage: `${ML_API}/api/image/${l.id}/before?t=${Date.now()}`,
            afterImage: `${ML_API}/api/image/${l.id}/after?t=${Date.now()}`,
            analysisImage: `${ML_API}/api/image/${l.id}/analysis?t=${Date.now()}`,
            maskImage: `${ML_API}/api/image/${l.id}/mask?t=${Date.now()}`
          }))
        setLocations(locs)
        if (locs.length > 0) setSelectedLocation(locs[0])
      })
      .catch(err => {
        console.error(err)
        setMlStatus('❌ ML Backend Offline')
      })
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const handleReview = (decision: 'legal' | 'illegal') => {
    setReviewed([...reviewed, selectedLocation.id])
    alert(`✅ Marked as ${decision.toUpperCase()}\n\n📍 Location: ${selectedLocation.name}\n📅 Field visit will be scheduled\n👮 Local officer will verify on ground`)
  }

  const alertsCount = locations.filter(l => !reviewed.includes(l.id)).length

  if (!selectedLocation) return <Box sx={{ p: 4 }}><Typography>Loading ML Model...</Typography></Box>

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <AppBar position="static" sx={{ bgcolor: '#1b5e20', boxShadow: 3 }}>
        <Toolbar>
          <SatelliteAltIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Low-Cost Satellite Monitoring System
          </Typography>
          <Chip label={mlStatus} size="small" sx={{ mr: 2, bgcolor: 'white', color: '#1b5e20' }} />
          <Chip 
            icon={<NotificationsActiveIcon />}
            label={`${alertsCount} New Alerts`} 
            color="warning" 
            sx={{ mr: 2, fontWeight: 'bold', fontSize: '0.9rem' }}
          />
          <Button color="inherit" onClick={handleLogout} variant="outlined">Logout</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Paper elevation={2} sx={{ p: 2.5, mb: 3, bgcolor: '#e3f2fd', borderLeft: '4px solid #1976d2' }}>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>🛰️ How it works:</strong> AI-powered system compares satellite images from <strong>LAST WEEK vs THIS WEEK</strong>. 
            When changes detected on government land → Automatic alert sent to Panchayat → Officer reviews and schedules field verification.
          </Typography>
          <Typography variant="body2" sx={{ color: '#d32f2f', fontWeight: 600 }}>
            <strong>💡 Project Specialty:</strong> Uses <strong>LOW-RESOLUTION</strong> satellite images (10m-30m resolution) - 
            Much cheaper than high-res alternatives, making it affordable for rural areas!
          </Typography>
        </Paper>

        <Grid container spacing={3}>
          {/* Left: Alert List */}
          <Grid item xs={12} md={4}>
            <Card sx={{ boxShadow: 3 }}>
              <CardContent sx={{ bgcolor: '#fff3e0', borderBottom: '2px solid #ff9800' }}>
                <Typography variant="h6" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                  <NotificationsActiveIcon sx={{ mr: 1, color: '#f57c00' }} />
                  Encroachment Alerts
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Only locations with detected changes
                </Typography>
              </CardContent>
              <CardContent>
                {locations.map(loc => (
                  <Card 
                    key={loc.id}
                    variant="outlined" 
                    sx={{ 
                      mb: 2, 
                      p: 2, 
                      cursor: 'pointer',
                      bgcolor: selectedLocation?.id === loc.id ? '#e8f5e9' : 'white',
                      border: selectedLocation?.id === loc.id ? '3px solid #2e7d32' : reviewed.includes(loc.id) ? '2px solid #4caf50' : '2px solid #f44336',
                      transition: 'all 0.3s',
                      '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }
                    }}
                    onClick={() => setSelectedLocation(loc)}
                  >
                    <Typography variant="body2" fontWeight="bold" sx={{ mb: 1 }}>
                      {loc.name}
                    </Typography>
                    <Typography variant="caption" display="block" color="textSecondary" sx={{ mb: 1 }}>
                      📍 {loc.coords}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                      {reviewed.includes(loc.id) ? (
                        <Chip label="✅ Reviewed" size="small" color="success" />
                      ) : (
                        <Chip label="🚨 Needs Review" size="small" color="error" />
                      )}
                      <Chip label={loc.changeType} size="small" variant="outlined" />
                    </Box>
                    <Typography variant="caption" sx={{ color: '#d32f2f', fontWeight: 600 }}>
                      {loc.changed_pixels} pixels • {loc.confidence}% confidence
                    </Typography>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* Right: Analysis */}
          <Grid item xs={12} md={8}>
            <Card sx={{ boxShadow: 3, mb: 2 }}>
              <CardContent sx={{ bgcolor: '#f5f5f5', borderBottom: '2px solid #1976d2' }}>
                <Typography variant="h6" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                  <CompareArrowsIcon sx={{ mr: 1, color: '#1976d2' }} />
                  Satellite Image Analysis
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {selectedLocation.name}
                </Typography>
              </CardContent>
              <CardContent>
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Paper elevation={3} sx={{ p: 1, bgcolor: '#fafafa' }}>
                      <Typography variant="subtitle2" gutterBottom align="center" sx={{ fontWeight: 600, bgcolor: '#1976d2', color: 'white', py: 1, borderRadius: 1 }}>
                        📅 LAST WEEK (Baseline)
                      </Typography>
                      <Box sx={{ position: 'relative', mt: 1 }}>
                        <img 
                          src={selectedLocation?.beforeImage} 
                          alt="Before" 
                          style={{ width: '100%', borderRadius: 8, border: '3px solid #757575' }}
                        />
                        <Chip 
                          label="ML Processed" 
                          size="small" 
                          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(0,0,0,0.7)', color: 'white', fontWeight: 'bold' }}
                        />
                      </Box>
                      <Typography variant="caption" display="block" align="center" sx={{ mt: 1, color: '#666' }}>
                        Baseline Satellite Image
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={6}>
                    <Paper elevation={3} sx={{ p: 1, bgcolor: '#fafafa' }}>
                      <Typography variant="subtitle2" gutterBottom align="center" sx={{ fontWeight: 600, bgcolor: '#f57c00', color: 'white', py: 1, borderRadius: 1 }}>
                        📅 THIS WEEK (Current)
                      </Typography>
                      <Box sx={{ position: 'relative', mt: 1 }}>
                        <img 
                          src={selectedLocation?.afterImage} 
                          alt="After" 
                          style={{ width: '100%', borderRadius: 8, border: '3px solid #f57c00' }}
                        />
                        <Chip 
                          label="ML Processed" 
                          size="small" 
                          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(255,87,34,0.9)', color: 'white', fontWeight: 'bold' }}
                        />
                      </Box>
                      <Typography variant="caption" display="block" align="center" sx={{ mt: 1, color: '#666' }}>
                        Current Week Scan
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <MuiAlert severity="error" sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" fontWeight="bold">
                    🚨 CHANGE DETECTED - {selectedLocation?.changeType?.toUpperCase()}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Changed Pixels:</strong> {selectedLocation?.changed_pixels} pixels ({selectedLocation?.change_percentage}% of area)<br/>
                    <strong>Detection Date:</strong> {new Date(selectedLocation?.detectedDate).toLocaleDateString('en-IN')}<br/>
                    <strong>ML Confidence:</strong> {selectedLocation?.confidence}%<br/>
                    <strong>SSIM Score:</strong> {selectedLocation?.ssim_score}<br/>
                    <strong>Details:</strong> {selectedLocation?.description}
                  </Typography>
                </MuiAlert>

                <Button 
                  variant="outlined" 
                  fullWidth 
                  onClick={() => setShowAnalysis(!showAnalysis)}
                  sx={{ mb: 2 }}
                >
                  {showAnalysis ? '🔼 Hide' : '🔍 Show'} AI Change Detection Process
                </Button>

                {showAnalysis && (
                  <Paper sx={{ p: 2, bgcolor: '#fff9c4', mb: 2 }}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      🤖 How AI Detects Changes in Low-Resolution Images:
                    </Typography>
                    <Typography variant="body2" component="div" sx={{ lineHeight: 1.8 }}>
                      <strong>Step 1:</strong> Image Preprocessing<br/>
                      <LinearProgress variant="determinate" value={100} sx={{ my: 0.5, height: 8, borderRadius: 4 }} /><br/>
                      
                      <strong>Step 2:</strong> Pixel-by-Pixel Comparison (Registered alignment)<br/>
                      <LinearProgress variant="determinate" value={100} sx={{ my: 0.5, height: 8, borderRadius: 4 }} color="success" /><br/>
                      
                      <strong>Step 3:</strong> Vegetation Index Analysis (NDVI calculation)<br/>
                      <LinearProgress variant="determinate" value={87} sx={{ my: 0.5, height: 8, borderRadius: 4 }} color="warning" /><br/>
                      
                      <strong>Step 4:</strong> Change Mask Generation ({selectedLocation?.changed_pixels} pixels flagged)<br/>
                      <LinearProgress variant="determinate" value={94} sx={{ my: 0.5, height: 8, borderRadius: 4 }} color="error" /><br/>
                      
                      <strong>Step 5:</strong> Confidence Score: <strong>{selectedLocation?.confidence}%</strong><br/>
                      
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 2 }}>
                        🖼️ ML Output Visualizations:
                      </Typography>
                      <Grid container spacing={1} sx={{ mt: 1 }}>
                        <Grid item xs={6}>
                          <Typography variant="caption" fontWeight="bold">Change Detection Result:</Typography>
                          <img src={selectedLocation?.analysisImage} alt="Analysis" style={{ width: '100%', borderRadius: 4, border: '2px solid red' }} />
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" fontWeight="bold">Binary Change Mask:</Typography>
                          <img src={selectedLocation?.maskImage} alt="Mask" style={{ width: '100%', borderRadius: 4, border: '2px solid black' }} />
                        </Grid>
                      </Grid>
                      <br/>
                      <Typography variant="caption" color="textSecondary" sx={{ fontStyle: 'italic', display: 'block', mt: 1 }}>
                        * This model uses <strong>OpenCV + SSIM (Structural Similarity Index)</strong> to detect changes.
                        Real implementation would use deep learning models like U-Net or Siamese Networks for better accuracy.
                        Even with low-resolution images, change detection is highly effective for rural land monitoring.
                      </Typography>
                    </Typography>
                  </Paper>
                )}

                {!reviewed.includes(selectedLocation?.id) && (
                  <Paper sx={{ p: 3, bgcolor: '#fff3e0', border: '2px solid #ff9800' }}>
                    <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ color: '#e65100' }}>
                      👨‍💼 Panchayat Officer Action Required
                    </Typography>
                    <Typography variant="body2" gutterBottom sx={{ mb: 2 }}>
                      Review the satellite evidence and make a decision:
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Button 
                          variant="contained" 
                          color="success" 
                          fullWidth
                          size="large"
                          onClick={() => handleReview('legal')}
                          sx={{ py: 1.5 }}
                        >
                          ✅ LEGAL<br/>
                          <Typography variant="caption">(Govt Project)</Typography>
                        </Button>
                      </Grid>
                      <Grid item xs={6}>
                        <Button 
                          variant="contained" 
                          color="error" 
                          fullWidth
                          size="large"
                          onClick={() => handleReview('illegal')}
                          sx={{ py: 1.5 }}
                        >
                          🚫 ILLEGAL<br/>
                          <Typography variant="caption">(Encroachment)</Typography>
                        </Button>
                      </Grid>
                    </Grid>
                    <Typography variant="caption" display="block" sx={{ mt: 2, textAlign: 'center', fontStyle: 'italic' }}>
                      After marking, field officer will be notified for physical verification
                    </Typography>
                  </Paper>
                )}

                {reviewed.includes(selectedLocation?.id) && (
                  <MuiAlert severity="success" sx={{ fontWeight: 600 }}>
                    ✅ <strong>Reviewed!</strong> Field visit scheduled. Officer will verify on ground and submit final report.
                  </MuiAlert>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}
