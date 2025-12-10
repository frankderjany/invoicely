import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container, IconButton, InputAdornment } from '@mui/material';
import { useTheme } from '@mui/material/styles'; // Use theme from MUI
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Visibility, VisibilityOff } from '@mui/icons-material'; // Import eye icons for password visibility toggle
import axios from "axios";

function Login() {
  const theme = useTheme(); // Use the theme from MUI
  const navigate = useNavigate(); // Initialize navigate function

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); // To show login errors

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = {};

    // Email validation
    if (!email) {
      validationErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      validationErrors.email = 'Email is invalid';
    }

    // Password validation
    if (!password) {
      validationErrors.password = 'Password is required';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/login', { email, password });

      if (response.data.success) {
        localStorage.setItem('userEmail',email);
        navigate('/main-dashboard'); // Redirect to the dashboard on successful login
      } else {
        setErrorMessage('Invalid email or password');
      }
    } catch (error) {
      // Enhanced error handling
      const errorResponse = error.response?.data?.message || "An error occurred during login";
      setErrorMessage(errorResponse);
    }
  };

  const handleBackClick = () => {
    navigate('/'); // Navigate back to the main page
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Container
        maxWidth="xs"
        sx={{
          backgroundColor: theme.palette.primary.main,
          padding: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" component="h1" align="center" gutterBottom sx={{ color: theme.palette.secondary.main, fontWeight: 'bold' }}>
          Welcome Back - Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email} // Show error if validation fails
            helperText={errors.email}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              },
            }}
          />
          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'} // Toggle password visibility
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)} // Toggle the visibility state
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />} {/* Show eye icon based on state */}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {errorMessage && (
            <Typography color="error" align="center" sx={{ mt: 1 }}>
              {errorMessage}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              color: theme.palette.primary.main,
              fontWeight: 'bold',
              backgroundColor: theme.palette.secondary.main,
              '&:hover': {
                backgroundColor: theme.palette.secondary.dark,
              },
            }}
          >
            Sign In
          </Button>
        </form>

        <Typography
          variant="body2"
          color="textSecondary"
          align="center"
          sx={{ mt: 2 }}
        >
          Don't have an account?{' '}
          <Button
            color="secondary"
            onClick={() => navigate('/signup')} // Navigate to the signup page
            sx={{ textTransform: 'none' }}
          >
            Signup
          </Button>
        </Typography>

        {/* Back Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button
            variant="outlined"
            onClick={handleBackClick}
            sx={{
              mb: 2,
              color: theme.palette.secondary.main,
              borderColor: theme.palette.secondary.main,
              '&:hover': {
                borderColor: theme.palette.secondary.dark,
                backgroundColor: theme.palette.secondary.light,
              },
            }}
          >
            Back to Main Page
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default Login;
