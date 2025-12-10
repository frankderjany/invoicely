// theme.js
import { createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FFFFFF',  // White for primary color
    },
    secondary: {
      main: '#C700FF',  // Violet for secondary color
    },
    background: {
      default: '#343434',  // Dark background
    },
  },
});

export default theme;
