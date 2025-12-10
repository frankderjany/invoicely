import React, { useState, useEffect } from 'react';
import { Drawer, List, ListItem, ListItemText, ListItemIcon, IconButton, Box, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Dashboard, People, Description } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

function Sidebar({ setIsWide }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const [isWideLocal, setIsWideLocal] = useState(true); // Manage local state for sidebar width

  // Log the updated value of isWideLocal after it changes
  useEffect(() => {
    console.log('Updated isWideLocal:', isWideLocal);
    setIsWide(isWideLocal); // Pass the updated value to the parent component
  }, [isWideLocal, setIsWide]);

  // Toggle between wide and narrow states (for the sidebar width)
  const toggleWidth = () => {
    setIsWideLocal(prev => !prev); // Toggle the local state
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsWideLocal(true); // Ensure it's wide again when navigating
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar Drawer */}
      <Drawer
        anchor="left"
        open={true} // Sidebar is always open
        variant="persistent"
        sx={{
          width: isWideLocal ? 250 : 70, // Toggle between wide and narrow width
          flexShrink: 0,
          height: '100vh',
          position: 'fixed', // Keep sidebar fixed to the left
          top: '64px', // Sidebar starts below the AppBar
          left: 0,
          '& .MuiDrawer-paper': {
            width: isWideLocal ? 250 : 70,
            backgroundColor: theme.palette.primary.contrastText,
            color: theme.palette.primary.main,
            transition: 'width 0.3s ease',
            height: '100vh', // Sidebar should take full height minus the AppBar
            mt: 8.05,
          },
        }}
      >
        {/* Sidebar Links */}
        <List sx={{ ml: 1 }}>
          {/* Main Dashboard */}
          <ListItem
            button
            onClick={() => handleNavigation('/main-dashboard')}
            sx={{
              transition: 'background-color 0.3s ease, color 0.3s ease',
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
                '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                  color: theme.palette.secondary.main,
                  transition: 'color 0.3s ease',
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: theme.palette.primary.main }}>
              <Dashboard />
            </ListItemIcon>
            <ListItemText
              primary={isWideLocal ? 'Main Dashboard' : ''}
              sx={{ color: theme.palette.primary.main }}
            />
          </ListItem>
          <Divider />
          {/* Clients */}
          <ListItem
            button
            onClick={() => handleNavigation('/client-partners-dashboard')}
            sx={{
              transition: 'background-color 0.3s ease, color 0.3s ease',
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
                '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                  color: theme.palette.secondary.main,
                  transition: 'color 0.3s ease',
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: theme.palette.primary.main }}>
              <People />
            </ListItemIcon>
            <ListItemText
              primary={isWideLocal ? 'Clients' : ''}
              sx={{ color: theme.palette.primary.main }}
            />
          </ListItem>
          <Divider />
          {/* Invoices */}
          <ListItem
            button
            onClick={() => handleNavigation('/invoices-dashboard')}
            sx={{
              transition: 'background-color 0.3s ease, color 0.3s ease',
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
                '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                  color: theme.palette.secondary.main,
                  transition: 'color 0.3s ease',
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: theme.palette.primary.main }}>
              <Description />
            </ListItemIcon>
            <ListItemText
              primary={isWideLocal ? 'Invoices' : ''}
              sx={{ color: theme.palette.primary.main }}
            />
          </ListItem>
          <Divider />
          {/* Chevron Toggle */}
          <ListItem
            button
            onClick={toggleWidth}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              '&:hover': {
                '& .MuiSvgIcon-root': {
                  color: theme.palette.secondary.main,
                  transition: 'color 0.3s ease',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 'unset', justifyContent: 'center' }}>
              <IconButton
                color="primary"
                aria-label="toggle sidebar width"
                sx={{
                  ml: isWideLocal ? 25 : '-10px',
                  transition: 'margin 0.3s ease',
                }}
              >
                {isWideLocal ? <ChevronLeft /> : <ChevronRight />}
              </IconButton>
            </ListItemIcon>
          </ListItem>
        </List>
      </Drawer>
    </Box>
  );
}

export default Sidebar;
