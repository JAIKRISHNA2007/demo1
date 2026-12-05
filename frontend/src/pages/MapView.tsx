import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Box, Card, CardContent, Typography, List, ListItem, ListItemText, Chip } from '@mui/material'
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

export default function MapView() {
  const [selectedParcel, setSelectedParcel] = useState<any>(null)

  const { data: parcels } = useQuery({
    queryKey: ['parcels'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/api/parcels')
      return res.data.data
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'clear': return '#4caf50'
      case 'encroached': return '#f44336'
      case 'under_review': return '#ff9800'
      default: return '#2196f3'
    }
  }

  const style = (feature: any) => ({
    fillColor: getStatusColor(feature.properties.status),
    weight: 2,
    opacity: 1,
    color: 'white',
    fillOpacity: 0.6
  })

  const onEachFeature = (feature: any, layer: L.Layer) => {
    layer.on({
      click: () => setSelectedParcel(feature.properties)
    })
    layer.bindPopup(`<b>${feature.properties.name}</b><br/>Status: ${feature.properties.status}`)
  }

  const geojsonData = {
    type: 'FeatureCollection' as const,
    features: (parcels || []).map((p: any) => ({
      type: 'Feature' as const,
      properties: { ...p },
      geometry: p.geometry
    }))
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Village Map - Government Land Parcels</Typography>
      
      <Box sx={{ display: 'flex', gap: 2, height: 'calc(100vh - 180px)' }}>
        <Card sx={{ flex: 1 }}>
          <MapContainer center={[25.35, 80.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {parcels && (
              <GeoJSON data={geojsonData} style={style} onEachFeature={onEachFeature} />
            )}
          </MapContainer>
        </Card>
        
        <Card sx={{ width: 300, overflow: 'auto' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Parcels List</Typography>
            <List dense>
              {(parcels || []).slice(0, 10).map((parcel: any) => (
                <ListItem 
                  key={parcel.id} 
                  button 
                  onClick={() => setSelectedParcel(parcel)}
                  selected={selectedParcel?.id === parcel.id}
                >
                  <ListItemText
                    primary={parcel.name}
                    secondary={
                      <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                        <Chip 
                          label={parcel.status} 
                          size="small" 
                          style={{ 
                            backgroundColor: getStatusColor(parcel.status),
                            color: 'white',
                            fontSize: '0.7rem'
                          }}
                        />
                        <Typography variant="caption">{parcel.area} m²</Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
