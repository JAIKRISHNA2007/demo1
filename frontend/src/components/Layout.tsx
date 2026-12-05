import { Outlet, useNavigate } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemIcon, ListItemText, Button, Box } from '@mui/material'
import MapIcon from '@mui/icons-material/Map'
import AlertIcon from '@mui/icons-material/Warning'
import CaseIcon from '@mui/icons-material/Folder'
import ReportIcon from '@mui/icons-material/Description'
import DashboardIcon from '@mui/icons-material/Dashboard'

const drawerWidth = 240

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'Map View', icon: <MapIcon />, path: '/map' },
  { text: 'Alerts', icon: <AlertIcon />, path: '/alerts' },
  { text: 'Cases', icon: <CaseIcon />, path: '/cases' },
  { text: 'Reports', icon: <ReportIcon />, path: '/reports' }
]

export default function Layout() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Land Monitoring System - Panchayat
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            {user.fullName || 'Officer'}
          </Typography>
          <Button color="inherit" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' }
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {menuItems.map((item) => (
              <ListItem button key={item.text} onClick={() => navigate(item.path)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  )
}
