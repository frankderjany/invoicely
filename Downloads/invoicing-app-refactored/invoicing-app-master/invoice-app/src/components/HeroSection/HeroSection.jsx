import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

// Example image for invoice management (You can replace it with your actual image)
import invoiceImage from '../../assets/invoice-laptop.png';
import { useTheme } from '@mui/material/styles';

function HeroSection() {
  const theme = useTheme();

  const navigate = useNavigate();

  const handleGetStartedClick = () => {
    navigate('/signup');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column',sm:'column', md: 'row' }, // Stack vertically on small screens, row on larger ones
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        height: '100vh', // Full screen height
        padding: { xs: 2, sm: 4 }, // More padding on larger screens
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Hero Text */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: { xs: 'center', sm: 'flex-start' }, // Center text on small screens
          justifyContent: 'center',
          maxWidth: { xs: '100%', sm: '100%', md:'50%' }, // Allow it to take full width on small screens
          paddingRight: { sm: 4 },
          textAlign: { xs: 'center', sm: 'center',md:'left' }, // Center text on small screens, left-align on larger ones
          marginBottom: { xs: 3, sm: 0 }, // Add space below on small screens
          marginTop:{xs:5,sm:5,md:5}
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700, marginBottom: 2, marginTop:6 }}>
          Simplify Your Invoice Management
        </Typography>
        <Typography variant="h6" sx={{ marginBottom: 3 }}>
          Keep track of your invoices, manage payments, and streamline your financial operations.
        </Typography>

        {/* Call to Action Button */}
        <Button
            variant="contained"
            onClick={handleGetStartedClick}
            sx={{
                fontSize: '1rem',
                padding: '10px 20px',
                alignSelf: { xs: 'center', sm: 'center', md: 'flex-start' }, // Center the button on small screens, left on larger ones
                marginTop: { xs: 2, sm: 2, md: 0 }, // Add space above button on small screens
                marginBottom: 2,
                backgroundColor: (theme) => theme.palette.secondary.main, // Apply background color from theme
                color: (theme) => theme.palette.primary.main, // Apply text color from theme
                fontWeight: 'bold',
                '&:hover': {
                backgroundColor: (theme) => theme.palette.secondary.dark, // Apply hover effect from theme
                }
            }}
            >
            Get Started
        </Button>
      </Box>

      {/* Hero Image */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          maxWidth: { xs: '100%', sm: '100%',md:'50%' }, // Make image take full width on small screens
          minWidth: { xs: '100%', sm: '600px' }, // Prevent the image from shrinking too much on larger screens
          marginBottom: { xs: 3, sm: 0 }, // Space between text and image on small screens
        }}
      >
        <img
          src={invoiceImage}
          alt="Invoice Management"
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
            objectFit: 'cover', // Ensures the image covers the container without distortion
          }}
        />
      </Box>
    </Box>
  );
}

export default HeroSection;
