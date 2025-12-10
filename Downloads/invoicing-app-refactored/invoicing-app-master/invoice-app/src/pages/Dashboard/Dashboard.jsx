import React, { useState } from 'react';
import ResponsiveAppBar from '../../components/Dashboard-Components/ResponsiveAppBar';
import Sidebar from '../../components/Dashboard-Components/Sidebar';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Snackbar,
  Alert,
  Grid,
  Card,
  CardContent,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  CardActions,
  Button,
  CircularProgress,
} from '@mui/material';
import moment from 'moment';
import { useDashboardData } from '../../hooks/useDashboardData';
import { getStatusColor } from '../../utils/invoiceUtils';
import { UI_CONFIG, CHART_CONFIG } from '../../constants/config';

function Dashboard() {
  const theme = useTheme();
  const [isWide, setIsWide] = useState(true);
  const [openSnackbar, setOpenSnackbar] = useState(true);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  
  // Use custom hook to fetch all dashboard data
  const { clientCount, monthlyRevenue, pendingInvoices, invoices, loading, error } = useDashboardData();

  // Set welcome message after data loads
  React.useEffect(() => {
    if (!loading) {
      const email = localStorage.getItem('userEmail');
      setSnackbarMessage(`Welcome back, ${email}`);
    }
  }, [loading]);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  // Calculate balance sheet data
  const balanceSheet = [
    { year: 'September', revenue: 12000, expenses: 4000 },
    { year: 'October', revenue: 11000, expenses: 3000 },
    { year: 'November', revenue: 15000, expenses: 3500 },
    { year: 'December', revenue: monthlyRevenue, expenses: CHART_CONFIG.DEFAULT_EXPENSES },
  ];

  balanceSheet.forEach(item => {
    item.profit = item.revenue - item.expenses;
  });

  // Show loading state
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <div>
      <ResponsiveAppBar />
      <Sidebar setIsWide={setIsWide} />

      <Box
        sx={{
          display: 'flex',
          flexGrow: 1,
          marginLeft: isWide ? UI_CONFIG.SIDEBAR_WIDTH : UI_CONFIG.SIDEBAR_WIDTH_COLLAPSED,
          mt: 4,
          transition: 'margin-left 0.3s ease',
          paddingTop: '64px',
          padding: 3,
        }}
      >

        {/* Snackbar for welcome message */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={UI_CONFIG.SNACKBAR_DURATION}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
            {snackbarMessage}
          </Alert>
        </Snackbar>

        {/* Error notification */}
        {error && (
          <Snackbar open={true} autoHideDuration={UI_CONFIG.SNACKBAR_DURATION}>
            <Alert severity="error">{error}</Alert>
          </Snackbar>
        )}

        {/* Main Dashboard Content */}
        <Grid container spacing={3}>
          {/* Top Cards */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', color: theme.palette.secondary.main }}>
                  Monthly Revenue
                </Typography>
                <Typography variant="h6" sx={{ color: theme.palette.secondary.main }}>
                  ${monthlyRevenue}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" onClick={() => navigate('/invoices-dashboard')}>
                  Details
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" sx={{ color: theme.palette.secondary.main, fontWeight: 'bold' }}>
                  Number of Clients
                </Typography>
                <Typography variant="h6" sx={{ color: theme.palette.secondary.main }}>
                  {clientCount}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" onClick={() => navigate('/client-partners-dashboard')}>
                  View Clients
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', color: theme.palette.secondary.main }}>
                  Pending Invoices
                </Typography>
                <Typography variant="h6" sx={{ color: theme.palette.secondary.main }}>
                  ${pendingInvoices}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" onClick={() => navigate('/invoices-dashboard')}>
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', color: theme.palette.secondary.main }}>
                  Expenses
                </Typography>
                <Typography variant="h6" sx={{ color: theme.palette.secondary.main }}>
                  ${expenses}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" onClick={() => navigate('/invoices-dashboard')}>
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>

          {/* Line Chart Section */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ color: theme.palette.secondary.main, fontWeight: 'bold' }}>
                  Revenue Growth
                </Typography>
                <LineChart
                  xAxis={[{ data: CHART_CONFIG.MONTHS }]}
                  series={[
                    {
                      data: [...CHART_CONFIG.SAMPLE_DATA, monthlyRevenue],
                      color: theme.palette.secondary.main,
                      area: true,
                      label: 'revenue',
                    },
                  ]}
                  width={600}
                  height={300}
                  slotProps={{ legend: { hidden: true } }}
                  sx={{
                    "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
                      strokeWidth: "0.4",
                      fill: theme.palette.primary.main,
                    },
                    "& .MuiChartsAxis-tickContainer .MuiChartsAxis-tickLabel": {
                      fontFamily: "Roboto",
                    },
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
                      strokeWidth: "0.5",
                      fill: theme.palette.primary.main,
                    },
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-line": {
                      stroke: theme.palette.primary.main,
                      strokeWidth: 0.4,
                    },
                    "& .MuiChartsAxis-left .MuiChartsAxis-line": {
                      stroke: theme.palette.primary.main,
                      strokeWidth: 0.4,
                    },
                  }}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Expenses vs Revenue Bar Chart */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ color: theme.palette.secondary.main, fontWeight: 'bold' }}>
                  Expenses vs Revenue
                </Typography>
                <BarChart
                  dataset={dataset}
                  series={[
                    { dataKey: 'revenue', stack: 'revenue', label:'revenue' },
                    { dataKey: 'expenses', stack: 'expenses', label:'expenses' },
                    { dataKey: 'profit', stack: 'expenses', label: 'profit' },
                  ]}
                  xAxis={[{ scaleType: 'band', dataKey: 'year' }]}
                  slotProps={{ legend: { hidden: true } }}
                  width={600}
                  height={300}
                  sx={{
                    width: '100%',
                    maxWidth: 800,
                    margin: '0 auto',
                    "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
                      strokeWidth: "0.4",
                      fill: theme.palette.primary.main,
                    },
                    "& .MuiChartsAxis-tickContainer .MuiChartsAxis-tickLabel": {
                      fontFamily: "Roboto",
                    },
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
                      strokeWidth: "0.5",
                      fill: theme.palette.primary.main,
                    },
                    "& .MuiChartsAxis-bottom .MuiChartsAxis-line": {
                      stroke: theme.palette.primary.main,
                      strokeWidth: 0.4,
                    },
                    "& .MuiChartsAxis-left .MuiChartsAxis-line": {
                      stroke: theme.palette.primary.main,
                      strokeWidth: 0.4,
                    },
                    "& .MuiChartsBar-series": {
                      fill: theme.palette.secondary.main, // Adjust bar fill color
                    },
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ maxWidth: '100%', backgroundColor: 'black' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ color: theme.palette.secondary.main, fontWeight: 'bold' }}>
                  Latest Invoices
                </Typography>

                {/* Table to display invoices */}
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Invoice Number</TableCell>
                        <TableCell>Client Name</TableCell>
                        <TableCell>Company Name</TableCell>
                        <TableCell>Invoice Amount</TableCell>
                        <TableCell>Date Issued</TableCell>
                        <TableCell>Deadline</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {invoices.map((invoice) => (
                        <TableRow key={invoice._id}>
                          <TableCell>{invoice.invoiceNumber}</TableCell>
                          <TableCell>{invoice.partnerId.fullname}</TableCell>
                          <TableCell>{invoice.partnerId.companyName}</TableCell>
                          <TableCell>${invoice.invoiceAmount}</TableCell>
                          <TableCell>{moment(invoice.dateIssued).format('MM/DD/YYYY')}</TableCell>
                          <TableCell>{moment(invoice.deadline).format('MM/DD/YYYY')}</TableCell>
                          <TableCell>
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '5px 15px',
                                borderRadius: '20px',
                                backgroundColor: getStatusColor(invoice.status), // Assuming this function returns a color based on the status
                                color: theme.palette.primary.main, // Text color
                                fontWeight: 'bold',
                                textTransform: 'capitalize', // Capitalize first letter of each word
                              }}
                            >
                              {invoice.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>


        </Grid>
      </Box>
    </div>
  );
}

export default Dashboard;
