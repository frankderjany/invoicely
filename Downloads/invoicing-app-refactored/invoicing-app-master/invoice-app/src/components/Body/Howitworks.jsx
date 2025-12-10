import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle'; // Check circle icon for steps

const StepBox = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderLeft: `3px solid ${theme.palette.primary.main}`,
  marginLeft: '20px',
  paddingLeft: '20px',
  paddingTop: '20px',
  paddingBottom: '20px',
  marginBottom: '40px',
  '&:before': {
    content: '""',
    position: 'absolute',
    top: '15px',
    left: '-9px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    backgroundColor: theme.palette.primary.main,
  },
}));

const StepTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  color: theme.palette.primary.main,
  fontSize: '1.5rem',
  marginBottom: '10px',
}));

const StepDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.contrastText,
  fontSize: '1rem',
  lineHeight: 1.6,
}));

const IconCircle = styled(CheckCircleIcon)(({ theme }) => ({
  position: 'absolute',
  left: '-30px',
  top: '10px',
  fontSize: '30px',
  color: theme.palette.secondary.main,
}));

export default function HowItWorks() {
  const theme = useTheme();

  return (
    <Box
      id="howitworks"
      sx={{
        flexGrow: 1,
        backgroundColor: theme.palette.background.default,
        padding: '80px 20px',
      }}
    >
      <Grid container spacing={6} justifyContent="center" alignItems="center">
        {/* Title Section */}
        <Grid item xs={12} textAlign="center" sx={{ marginBottom: '40px' }}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontWeight: 'bold',
              color: theme.palette.primary.main,
              marginBottom: '20px',
            }}
          >
            <span style={{ color: theme.palette.secondary.main }}>How It Works</span>
          </Typography>
          <Typography
            variant="h6"
            component="p"
            sx={{
              color: theme.palette.primary.main,
              fontSize: '1.2rem',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.5,
              marginBottom: '50px',
            }}
          >
            Welcome to <strong>Invoicely</strong>, your trusted solution for managing invoices efficiently.
            Here’s how we simplify your workflow with intuitive tools.
          </Typography>
        </Grid>

        {/* Steps Section (Timeline Style) */}
        <Grid item xs={12} md={8}>
          <StepBox>
            <StepTitle>Step 1</StepTitle>
            <StepDescription style={{ color: 'white' }}>
              Create an account and set up your business profile.
            </StepDescription>
          </StepBox>

          <StepBox>
            <StepTitle>Step 2</StepTitle>
            <StepDescription style={{ color: 'white' }}>
              Start creating and managing your invoices with ease.
            </StepDescription>
          </StepBox>

          <StepBox>
            <StepTitle>Step 3</StepTitle>
            <StepDescription style={{ color: 'white' }}>
              Share and track your invoices seamlessly with clients.
            </StepDescription>
          </StepBox>
        </Grid>
      </Grid>
    </Box>
  );
}