import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import InvoicesDashboard from './pages/Dashboard/invoices-dashboard';
import ClientPartnersDashboard from './pages/Dashboard/client-partners-dashboard';

import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';  // Import the custom theme

function App() {
  return (
    <ThemeProvider theme={theme}>  {/* Wrap your app with ThemeProvider */}
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/main-dashboard" element={<Dashboard/>} />
          <Route path="/invoices-dashboard" element={<InvoicesDashboard/>}/>
          <Route path="/client-partners-dashboard" element={<ClientPartnersDashboard/>}/>

          
          


          {/* Define other routes here */}
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
