import React, { useState, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom'; // Import navigation hook
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SearchIcon from '@mui/icons-material/Search';

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function ResponsiveAppBar() {
  const theme = useTheme();
  const navigate = useNavigate(); // Hook for navigation
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [userEmail, setUserEmail] = useState(''); // State to store the user email

  useEffect(() => {
    // Get the user email from localStorage
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUserEmail(storedEmail);
    }
  }, []); // [] means on init

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleMenuClick = (setting) => {
    if (setting === 'Logout') {
      localStorage.removeItem('userEmail'); // Clear stored user email
      navigate('/'); // Navigate to the main page
    }
    handleCloseUserMenu(); // Close the menu after action
  };

  return (
    <AppBar position="fixed" sx={{ width: '100%', top: 0, left: 0, zIndex: 1201, backgroundColor: theme.palette.background.default }}>
      <Toolbar sx={{ padding: 0, width: '100%' }} disableGutters>
        {/* Wallet Icon */}
        <AccountBalanceWalletIcon sx={{ color: theme.palette.secondary.main, fontSize: 40, mr: 2, ml: 2 }} />

        {/* App Name */}
        <Typography
          variant="h6"
          noWrap
          component="a"
          href="#"
          sx={{
            mr: 2,
            display: { xs: 'none', md: 'flex' },
            fontFamily: 'monospace',
            fontWeight: 700,
            letterSpacing: '.3rem',
            color: theme.palette.primary.main,
            textDecoration: 'none',
          }}
        >
          INVOICELY
        </Typography>

        {/* User Menu and Search Bar Container */}
        <Box sx={{ display: 'flex', alignItems: 'center', ml: 'auto' }}>
          {/* Search Bar Next to Avatar */}
          <TextField
            value={searchQuery}
            onChange={handleSearchChange}
            variant="standard"
            placeholder="Search..."
            sx={{
              width: 220, // Increase width to allow more space for typing
              height: '30px',
              mr: 2,
              mt: 1.5,
              '& .MuiInputBase-root': {
                paddingLeft: '4px', // Move the icon to the left
              },
              '& .MuiInput-root': {
                backgroundColor: 'transparent',
                borderBottom: `1px solid ${theme.palette.primary.main}`,
              },
              '& .MuiInput-input': {
                padding: '0px 8px', // Increase space for typing
                color: 'white', // Make the user input text white
              },
              '& .MuiInput-input::placeholder': {
                color: 'rgba(255, 255, 255, 0.6)', // Make the placeholder text brighter (adjust alpha for brightness)
              },
              '& .MuiInputAdornment-root': {
                marginLeft: '8px', // Adjust space between icon and text
              },
            }}
            InputProps={{
              startAdornment: (
                <SearchIcon sx={{ color: theme.palette.primary.main }} />
              ),
            }}
          />

          {/* User Menu (Avatar) */}
          {userEmail && (
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, mr: 2.5 }}>
                <Avatar alt="User Avatar" sx={{ color: theme.palette.primary.main, bgcolor: theme.palette.secondary.main }}>
                  {userEmail[0].toUpperCase()} {/* Display the first letter of the email */}
                </Avatar>
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Menu Options */}
        <Menu
          anchorEl={anchorElUser}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
          sx={{ mt: '45px' }}
        >
          {settings.map((setting) => (
            <MenuItem key={setting} onClick={() => handleMenuClick(setting)}>
              {setting}
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default ResponsiveAppBar;
