import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container, IconButton, InputAdornment } from '@mui/material';
import { useTheme } from '@mui/material/styles'; 
import { useNavigate } from 'react-router-dom'; 
import { Visibility, VisibilityOff } from '@mui/icons-material';
import axios from 'axios';

function SignUp() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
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
      validationErrors.password = "Password is required";
    } else if (password.length < 6) {
      validationErrors.password = "Password should be at least 6 characters";
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      validationErrors.password = "Password should contain at least one special character";
    }
  
    // Confirm Password validation
    if (password !== confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
  
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
  
    // Make API call
    axios.post('http://localhost:3000/signup', { email, password })
      .then((result) => {
        if (result.data.message) {
          alert(result.data.message);
        }
  
        // Reset the form if successful
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        navigate("/login");
      })
      .catch((err) => {
        if (err.response && err.response.status === 400) {
          // Handle specific server error
          setErrors({ email: err.response.data.message });
        } else {
          console.error(err);
        }
      });
  };

  const handleBackClick = () => {
    navigate('/');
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
          Create Account
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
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
            type={showPassword ? 'text' : 'password'}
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
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            variant="outlined"
            fullWidth
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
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
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          
        <Box
        sx={{
            display: 'inline-block',  // Makes it align horizontally
            ml: 2,  // Adds margin on the left to separate it from the "Password requirements" text
            textAlign: 'left',  // Ensures the list is aligned to the left
        }}
        >
        <Typography variant="body2" color="textSecondary">
            - At least 6 characters long
        </Typography>
        <Typography variant="body2" color="textSecondary">
            - Must contain at least one special character
        </Typography>
        </Box>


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
            Sign Up
          </Button>
        </form>

        <Typography
          variant="body2"
          color="textSecondary"
          align="center"
          sx={{ mt: 2 }}
        >
          Already have an account?{' '}
          <Button
            color="secondary"
            onClick={() => navigate('/login')}
            sx={{ textTransform: 'none' }}
          >
            Login
          </Button>
        </Typography>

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

export default SignUp;
