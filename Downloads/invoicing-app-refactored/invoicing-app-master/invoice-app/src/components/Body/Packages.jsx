import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle'; // Check icon
import CancelIcon from '@mui/icons-material/Cancel'; // Cross icon

const PackageCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)', // Semi-transparent for glassmorphism
  backdropFilter: 'blur(10px)', // Glass effect
  borderRadius: '16px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
  padding: '24px',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
  },
}));

const FeatureItem = styled(Box)(({ available }) => ({
  display: 'flex',
  alignItems: 'center',
  fontSize: '16px',
  color: 'white', // Feature text in white
  '& .checkIcon': {
    color: 'green',
  },
  '& .crossIcon': {
    color: 'red',
  },
  marginBottom: '8px', // Add spacing between features
}));

const PriceSection = styled(Box)(({ theme }) => ({
  marginTop: '16px',
  textAlign: 'center',
  '& .oldPrice': {
    textDecoration: 'line-through',
    color: theme.palette.primary.main,
    marginRight: '8px',
    fontSize: '14px',
  },
  '& .newPrice': {
    color: theme.palette.secondary.main,
    fontWeight: 'bold',
    fontSize: '18px',
  },
}));

const CustomButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.primary.main,
  fontWeight: 'bold',
  borderRadius: '30px',
  padding: '10px 20px',
  transition: 'background-color 0.3s ease, transform 0.3s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.secondary.main,
    transform: 'scale(1.1)',
  },
}));

const packages = [
  {
    title: 'Starter',
    price: { old: 99, new: 49 },
    features: [true, true, true, false, false, false],
  },
  {
    title: 'Pro',
    price: { old: 199, new: 99 },
    features: [true, true, true, true, true, false],
  },
  {
    title: 'Premium',
    price: { old: 299, new: 149 },
    features: [true, true, true, true, true, true],
  },
];

const featureList = [
  'Basic Features',
  'Email Support',
  'Single User Access',
  'Customizable Templates',
  'Priority Support',
  'Dedicated Account Manager',
];

export default function Packages() {
  return (
    <Box
      id="pricing"
      sx={{
        flexGrow: 1,
        padding: '80px 16px', // Increased spacing at the top and bottom
        background: theme => `linear-gradient(135deg, ${theme.palette.background.default}, #1a1a1a)`,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: 'center',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '40px',
        }}
      >
        Our Packages
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {/* Package Titles */}
        {packages.map((pkg, index) => (
          <Grid item xs={12} sm={6} md={4} key={index} marginBottom={6}>
            <PackageCard>
              <Typography
                variant="h5"
                sx={{
                  textAlign: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '30px',
                  marginTop: '20px',
                }}
              >
                {pkg.title}
              </Typography>
              {/* Features Table */}
              <Box sx={{ margin: '24px 0', textAlign: 'left' }}>
                {featureList.map((feature, i) => (
                  <FeatureItem key={i} available={pkg.features[i]}>
                    {pkg.features[i] ? (
                      <CheckCircleIcon className="checkIcon" fontSize="small" />
                    ) : (
                      <CancelIcon className="crossIcon" fontSize="small" />
                    )}
                    <Typography variant="body2" sx={{ marginLeft: '8px' }}>
                      {feature}
                    </Typography>
                  </FeatureItem>
                ))}
              </Box>
              {/* Pricing Section */}
              <PriceSection>
                <Typography component="span" className="oldPrice">
                  ${pkg.price.old}
                </Typography>
                <Typography component="span" className="newPrice">
                  ${pkg.price.new}
                </Typography>
              </PriceSection>
              <CustomButton>Get Package</CustomButton>
            </PackageCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}