import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom'; // For navigation
import { Link as ScrollLink } from 'react-scroll'; // For scrolling

const pages = ['How It Works', 'Pricing', 'Login', 'Signup'];

function Navbar() {
  const theme = useTheme();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  // Handle navigation and scrolling
  const handleButtonClick = (page) => {
    if (page === 'Signup') {
      navigate('/signup');
    } else if (page === 'Login') {
      navigate('/login');
    }
  };

  const list = () => (
    <Box
      sx={{ width: 250, backgroundColor: theme.palette.background.default }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {pages.map((page) => (
          <ListItem key={page} disablePadding>
            <ListItemButton>
              {page === 'How It Works' || page === 'Pricing' ? (
                <ScrollLink
                  to={page.toLowerCase().replace(/ /g, '')}
                  smooth={true}
                  duration={500}
                  offset={-50} // Adjust for navbar height
                >
                  <ListItemText primary={page} />
                </ScrollLink>
              ) : (
                <Button onClick={() => handleButtonClick(page)}>
                  <ListItemText primary={page} />
                </Button>
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </Box>
  );

  return (
    <AppBar position="fixed" sx={{ backgroundColor: theme.palette.primary.contrastText, width: '100%' }}>
      <Toolbar>
        {/* Wallet Icon and Company Name */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, textDecoration: 'none' }}>
          <AccountBalanceWalletIcon sx={{ color: theme.palette.secondary.main, fontSize: 40, marginRight: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#"
            sx={{
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: theme.palette.primary.main,
              textDecoration: 'none',
            }}
          >
            INVOICELY
          </Typography>
        </Box>

        {/* Desktop Navigation Links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          {pages.map((page) => (
            <Button
              key={page}
              sx={{
                my: 2,
                fontWeight: 'bold',
                display: 'block',
                ml: 2,
                textTransform: 'none',
                backgroundColor: page === 'Signup' ? theme.palette.secondary.main : 'transparent',
                color: theme.palette.primary.main,
                border: page === 'Login' ? `2px solid ${theme.palette.secondary.main}` : 'none',
                '&:hover': {
                  backgroundColor: page === 'Signup' ? theme.palette.secondary.dark : 'transparent',
                  borderColor: page === 'Login' ? theme.palette.secondary.dark : 'none',
                },
              }}
              variant={page === 'Signup' ? 'contained' : 'outlined'}
            >
              {page === 'How It Works' || page === 'Pricing' ? (
                <ScrollLink
                  to={page.toLowerCase().replace(/ /g, '')}
                  smooth={true}
                  duration={500}
                  offset={-50}
                >
                  {page}
                </ScrollLink>
              ) : (
                <span onClick={() => handleButtonClick(page)}>{page}</span>
              )}
            </Button>
          ))}
        </Box>

        {/* Hamburger Menu for Small Screens */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            size="large"
            aria-label="open drawer"
            onClick={toggleDrawer(true)}
            sx={{ color: theme.palette.secondary.main }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Drawer for Small Screens */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          sx={{
            '& .MuiDrawer-paper': {
              backgroundColor: theme.palette.background.default,
              color: theme.palette.primary.main,
            },
          }}
        >
          {list()}
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;