import React, { useState, useEffect } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TableSortLabel, TablePagination, IconButton, Dialog, DialogActions, 
  DialogContent, DialogTitle, TextField, Button, Typography, Paper, Box,
  InputAdornment, Select, MenuItem, FormControl, InputLabel
} from '@mui/material';

import ResponsiveAppBar from '../../components/Dashboard-Components/ResponsiveAppBar';
import Sidebar from '../../components/Dashboard-Components/Sidebar';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import moment from 'moment';
import axios from 'axios';
import { useTheme } from '@mui/material/styles';

const descendingComparator = (a, b, orderBy, order) => {
  let valueA = a[orderBy];
  let valueB = b[orderBy];


  if (orderBy === 'partnerName') {
    valueA = a.partnerId?.fullname || '';
    valueB = b.partnerId?.fullname || '';
  } else if (orderBy === 'companyName') {
    valueA = a.partnerId?.companyName || '';
    valueB = b.partnerId?.companyName || '';
  } else if (orderBy === 'createdAt' || orderBy === 'issuedOn' || orderBy === 'deadline') {
    // Using moment.js for date comparison
    return order === 'desc'
      ? moment(valueA).isBefore(moment(valueB)) ? 1 : -1
      : moment(valueA).isBefore(moment(valueB)) ? -1 : 1;
  }

  if (typeof valueA === 'string' && typeof valueB === 'string') {
    return order === 'desc'
      ? valueB.localeCompare(valueA)
      : valueA.localeCompare(valueB);
  }

  // For numbers or other comparable values
  return order === 'desc'
    ? valueB - valueA
    : valueA - valueB;
};

const stableSort = (array, comparator) => {
  const stabilizedArray = array.map((el, index) => [el, index]);
  stabilizedArray.sort((a, b) => {
      const order = comparator(a[0], b[0]);
      if (order !== 0) return order;
      return a[1] - b[1];
  });
  return stabilizedArray.map((el) => el[0]);
};

function InvoicesDashboard() {
  const theme = useTheme();
  const [isWide, setIsWide] = useState(true);
  const [invoices, setInvoices] = useState([]); 
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('fullname');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [userEmail, setUserEmail] = useState(null);
  const [partners, setPartners] = useState([]);
  const [companies, setCompanies] = useState([]);



  const [formData, setFormData] = useState({
    invoiceNumber: '',
    partnerName: '',
    companyName: '',
    invoiceAmount: '',
    issuedOn:'',
    deadline: '',
    status: 'pending',
  });
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [invoiceToDelete, setInvoiceToDelete] = useState(null);


  useEffect(() => {
    const userEmail1 = localStorage.getItem('userEmail');
    console.log(userEmail1);  // Log userEmail1 to check it's value
    setUserEmail(userEmail1);
  }, []);

  useEffect(() => {
    if (!userEmail) return;  // Don't fetch invoices if userEmail is null

    // Now that userEmail is set, fetch invoices
    axios.get('http://localhost:3000/api/invoices', { params: { clientEmail: userEmail } })
      .then(response => {
        if (Array.isArray(response.data)) {
          console.log("Invoices received:");
          console.log(response.data);
          setInvoices(response.data);
        } else {
          console.error('Error: Expected an array of invoices');
          setErrorMessage('Failed to fetch invoices');
        }
      })
      .catch(error => {
        console.error('Error fetching invoices:', error);
        setErrorMessage('Error fetching invoices');
      });
  }, [userEmail]);

  

//fetching partners of the logged in user
  useEffect(() => {
    if (!userEmail) return; 

    axios.get('http://localhost:3000/api/partners', { params: { clientEmail: userEmail } })
        .then(response => {
            setPartners(response.data);
        })
        .catch(error => {
            console.error('Error fetching partners:', error);
            setErrorMessage('Error fetching partners');
        });
}, [userEmail]);



useEffect(() => {
  // Update companies based on the selected partner
  if (formData.partnerName) {
      const selectedPartner = partners.find(partner => partner.fullname === formData.partnerName);
      if (selectedPartner) {
          setCompanies([selectedPartner.companyName]);  // FIX THIS FOR MULTIPLE COMPANIES PER PARTNER
          setFormData({ ...formData, companyName: selectedPartner.companyName });  // Set the default companyName
      }
  }
}, [formData.partnerName, partners]);

useEffect(() => {
  // Only update the status if the deadline is set and the status isn't already "past due"
  if (formData.deadline) {
      const currentDate = new Date();
      const deadlineDate = new Date(formData.deadline);

      // Check if the current date is past the deadline
      if (currentDate > deadlineDate && formData.status !== "past due") {
          setFormData({ ...formData, status: "past due" });
      }
  }
}, [formData.deadline]);


  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc'); // Toggle order
    setOrderBy(property);            // Update orderBy to the clicked column
  };



  const handleSearchChange = (event) => {
      setSearch(event.target.value);
  };

  const handleAddInvoice = () => {
      setEditingInvoice(null);
      setFormData({ invoiceNumber: '',
        partnerName: '',
        companyName: '',
        invoiceAmount: '',
        issuedOn: '',
        deadline: '',
        status: 'pending'});

      setErrors({});
      setOpenDialog(true);
  };

  const handleEditInvoice = (invoice) => {
    setEditingInvoice(invoice);
    setFormData({
        invoiceNumber: invoice.invoiceNumber,
        partnerName: invoice.partnerId?.fullname, // Ensure partner name is being set
        companyName: invoice.partnerId?.companyName, // Ensure company name is being set
        invoiceAmount: invoice.invoiceAmount,
        issuedOn: moment(invoice.issuedOn).format('YYYY-MM-DD'), // Date format for input
        deadline: moment(invoice.deadline).format('YYYY-MM-DD'), // Date format for input
        status: invoice.status,
    });
    setErrors({}); // Reset errors when editing
    setOpenDialog(true);
};

  const handleDeleteInvoice = (invoice) => {
      setInvoiceToDelete(invoice); 
      setOpenConfirmDialog(true);  // Open the confirmation dialog
  };


  const statusOptions = ["Pending", "Processed", "Declined", "Past Due"];
  
  const getStatusColor = (status) => {
    switch (status) {
        case 'pending': return 'lightgreen';
        case 'processed': return '#4CAF50';
        case 'declined': return '#F44336';
        case 'past due': return theme.palette.secondary.main;
        default: return 'black'; 
    }
  };

const handleissuedOnChange = (e) => {
  const newissuedOn = e.target.value;
  const newErrors = { ...errors };

  // Check if issuedOn is after the deadline
  if (newissuedOn && formData.deadline && newissuedOn > formData.deadline) {
      newErrors.issuedOn = 'Date issued cannot be after the deadline';
  } else {
      delete newErrors.issuedOn;
  }

  setErrors(newErrors);
  setFormData({ ...formData, issuedOn: newissuedOn });
};


const validateForm = () => {
  const validationErrors = {};

  // Partner Name validation
  if (!formData.partnerName) {
    validationErrors.partnerName = 'Partner name is required';
  }

  // Company Name validation
  if (!formData.companyName) {
    validationErrors.companyName = 'Company name is required';
  }

  // Invoice Amount validation
  if (!formData.invoiceAmount) {
    validationErrors.invoiceAmount = 'Invoice amount is required';
  } else if (isNaN(formData.invoiceAmount) || formData.invoiceAmount <= 0) {
    validationErrors.invoiceAmount = 'Invoice amount must be a positive number';
  }

  // Deadline validation
  if (!formData.deadline){
    validationErrors.deadline = 'Deadline is required';
  } else if (!moment(formData.deadline, 'YYYY-MM-DD', true).isValid()) {
    validationErrors.deadline = 'Invalid date format for Deadline';
  }

  // Status validation (optional as it defaults to 'pending')
  if (!['pending', 'processed', 'declined', 'past due'].includes(formData.status)) {
    validationErrors.status = 'Invalid status selected';
  }

  return validationErrors;
};


const handleFormSubmit = (event) => {
  event.preventDefault();
  const validationErrors = validateForm();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  const formDataWithEmail = { ...formData, clientEmail: userEmail };

  // Resolve partnerId from partnerName and companyName
  const selectedPartner = partners.find(partner => partner.fullname === formData.partnerName);
  if (selectedPartner) {
    formDataWithEmail.partnerId = selectedPartner._id;  // Adding partnerId to formData
    formDataWithEmail.companyName = selectedPartner.companyName;  // Setting the companyName
  }

  // If editing an invoice
  if (editingInvoice) {
    // When editing, we send the email to the backend to fetch clientId based on userEmail
    axios.put(`http://localhost:3000/api/invoices/${editingInvoice._id}`, formDataWithEmail)
      .then(response => {
        // Update the edited invoice in the invoices array, ensuring that the populated partner data is included
        setInvoices(invoices.map(invoice => 
          invoice._id === editingInvoice._id ? response.data : invoice
        ));
        setOpenDialog(false);  // Close the form dialog
      })
      .catch(error => {
        setErrorMessage("Error updating invoice");
        console.error('Error updating invoice:', error);
      });
  } else {
    // When creating a new invoice, resolve clientId and partnerId from backend
    axios.post('http://localhost:3000/api/invoices', formDataWithEmail)
      .then(response => {
        // The response from the backend should contain the populated partnerName and companyName
        const addedInvoice = response.data;

        // Add the new invoice to the table, including the populated partner details
        setInvoices([...invoices, addedInvoice]);
        setOpenDialog(false);  // Close the form dialog
      })
      .catch(error => {
        setErrorMessage("Error adding invoice");
        console.error('Error adding invoice:', error);
      });
  }
};


  const handleDialogClose = () => {
  setOpenDialog(false);
  setErrors({}); // Reset errors when closing the dialog
  };

  return (
    <div style={{ display: 'flex' }}>
      <ResponsiveAppBar />
      <Sidebar setIsWide={setIsWide} />
      <div
          style={{
              flex: 1,
              padding: '20px',
              marginLeft: isWide ? '240px' : '70px',
              marginTop: '64px',
              transition: 'margin-left 0.3s ease',
          }}
      >
          <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2, position:'sticky' }}>
            <Button
              onClick={handleAddInvoice}
              variant="contained"
              sx={{
                  marginRight: '10px',
                  backgroundColor: (theme) => theme.palette.secondary.main,
                  color: (theme) => theme.palette.primary.main,
                  fontWeight: 'bold',
                  height: '43px',
                  '&:hover': {
                      backgroundColor: (theme) => theme.palette.secondary.dark,
                  },
              }}
            >
              Add Invoice
            </Button>
            <TextField
              label="Search"
              variant="outlined"
              value={search}
              onChange={handleSearchChange}
              sx={{
                  width: '250px',
                  '& .MuiOutlinedInput-root': {
                      height: '45px',
                      '& fieldset': {
                          borderColor: 'white',
                      },
                      '&:hover fieldset': {
                          borderColor: 'white',
                      },
                      '&.Mui-focused fieldset': {
                          borderColor: theme.palette.secondary.main,
                      },
                      '& input': {
                          height: '100%',
                      },
                  },
                  '& .MuiInputLabel-root': {
                      color: 'white',
                  },
                  '& .MuiInputBase-input': {
                      color: 'white',
                  },
              }}
              InputProps={{
                  startAdornment: (
                      <InputAdornment position="start">
                          <SearchIcon sx={{ color: 'white' }} />
                      </InputAdornment>
                  ),
              }}
            />


            
          </Box>

          <TableContainer
  component={Paper}
  sx={{
    maxHeight: '80vh', // Limits the height of the table container
    overflowY: 'auto', // Enables vertical scrolling when content overflows
    '@media (max-width: 600px)': { // Add media query for smaller screens
      padding: 1, // Adds padding on smaller screens
    },
  }}
>
  <Table>
    <TableHead
      sx={{
        position: 'sticky',
        top: 0, // Keeps the header fixed at the top
        zIndex: 1, // Ensures the header stays above the table rows
        backgroundColor: theme.palette.secondary.main, // Sets the header background color
      }}
    >
      <TableRow>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'invoiceNumber'}
            direction={orderBy === 'invoiceNumber' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'invoiceNumber')}
          >
            Invoice Number
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'partnerName'}
            direction={orderBy === 'partnerName' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'partnerName')}
          >
            Client Name
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'companyName'}
            direction={orderBy === 'companyName' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'companyName')}
          >
            Company Name
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'invoiceAmount'}
            direction={orderBy === 'invoiceAmount' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'invoiceAmount')}
          >
            Invoice Amount
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'issuedOn'}
            direction={orderBy === 'issuedOn' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'issuedOn')}
          >
            Date Issued
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'deadline'}
            direction={orderBy === 'deadline' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'deadline')}
          >
            Deadline
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
          <TableSortLabel
            active={orderBy === 'status'}
            direction={orderBy === 'status' ? order : 'asc'}
            onClick={(event) => handleRequestSort(event, 'status')}
          >
            Status
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {stableSort(
        (invoices || []).filter((invoice) =>
          (invoice.invoiceNumber &&
            invoice.invoiceNumber.toString().includes(search.toLowerCase())) ||
          (invoice.partnerId &&
            invoice.partnerId.fullname.toLowerCase().includes(search.toLowerCase())) ||
          (invoice.partnerId &&
            invoice.partnerId.companyName.toLowerCase().includes(search.toLowerCase())) ||
          (invoice.invoiceAmount && invoice.invoiceAmount.toString().includes(search)) ||
          (invoice.issuedOn &&
            moment(invoice.issuedOn).format('DD/MM/YYYY').includes(search)) ||
          (invoice.deadline &&
            moment(invoice.deadline).format('DD/MM/YYYY').includes(search)) ||
          (invoice.status && invoice.status.toLowerCase().includes(search.toLowerCase()))
        ),
        (a, b) => descendingComparator(a, b, orderBy, order)
      )
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
        .map((invoice) => (
          <TableRow key={invoice._id}>
            <TableCell>{invoice.invoiceNumber}</TableCell>
            <TableCell>{invoice.partnerId?.fullname}</TableCell>
            <TableCell>{invoice.partnerId?.companyName}</TableCell>
            <TableCell>{invoice.invoiceAmount}</TableCell>
            <TableCell>{moment(invoice.issuedOn).format('DD/MM/YYYY')}</TableCell>
            <TableCell>{moment(invoice.deadline).format('DD/MM/YYYY')}</TableCell>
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

            <TableCell>
              <IconButton
                onClick={() => handleEditInvoice(invoice)}
                sx={{ color: theme.palette.secondary.main }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={() => handleDeleteInvoice(invoice)}
                sx={{ color: theme.palette.secondary.main }}
              >
                <DeleteIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
    </TableBody>
  </Table>
</TableContainer>

        <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={invoices.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={(event, newPage) => setPage(newPage)}
                    onRowsPerPageChange={(event) => setRowsPerPage(parseInt(event.target.value, 10))}
                    sx={{
                        color: theme.palette.primary.main,  // Sets text color for pagination controls
                        '& .MuiTablePagination-select': {
                            color: theme.palette.primary.main,  // Sets color of the rows per page selector
                        },
                        '& .MuiTablePagination-selectIcon': {
                            color: theme.palette.primary.main,  // Sets color of the dropdown icon
                        },
                        '& .MuiTablePagination-actions button': {
                            color: theme.palette.primary.main,  // Sets color for the page navigation buttons
                        },
                        '& .MuiTablePagination-toolbar': {
                            backgroundColor: theme.palette.background.default,  // Optional: adjust background color if needed
                        }
                    }}
          />

          <Dialog open={openConfirmDialog} onClose={() => setOpenConfirmDialog(false)}>
            <DialogTitle>Confirm Deletion?</DialogTitle>
            <DialogContent>
                <Typography>Are you sure you want to delete this invoice?</Typography>
            </DialogContent>
            <DialogActions>
                <Button
                    onClick={() => setOpenConfirmDialog(false)} 
                    sx={{ color: theme.palette.secondary.main }}
                >
                    Cancel
                </Button>

                <Button
                  onClick={() => {
                      if (invoiceToDelete) {
                          axios
                              .delete(`http://localhost:3000/api/invoices/${invoiceToDelete._id}`) // Adjust the URL to the correct API route
                              .then(() => {
                                  // Filter out the deleted invoice from the invoices state
                                  setInvoices(invoices.filter((invoice) => invoice._id !== invoiceToDelete._id));
                                  setOpenConfirmDialog(false); // Close the confirmation dialog
                              })
                              .catch((error) => console.error("Error deleting invoice:", error));
                      }
                  }}
                  variant="contained"
                  sx={{
                      backgroundColor: theme.palette.secondary.main,
                      color: theme.palette.primary.main,
                      fontWeight: "bold",
                      "&:hover": {
                          backgroundColor: theme.palette.secondary.dark,
                      },
                  }}
              >
                  Delete
              </Button>
            </DialogActions>
          </Dialog>

          <Dialog open={openDialog} onClose={handleDialogClose}>
            <DialogTitle>{editingInvoice ? 'Edit Invoice' : 'Add Invoice'}</DialogTitle>
            <DialogContent>
                <form onSubmit={handleFormSubmit}>
                    <TextField
                        label="Invoice Number"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={formData.invoiceNumber}
                        onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                        error={!!errors.invoiceNumber}
                        helperText={errors.invoiceNumber}
                    />
                     <TextField
                        select
                        label="Partner Name"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={formData.partnerName}
                        onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
                        error={!!errors.partnerName}
                        helperText={errors.partnerName}
                    >
                        {partners.map((partner) => (
                            <MenuItem key={partner._id} value={partner.fullname}>
                                {partner.fullname}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                      select
                      label="Company Name"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      error={!!errors.companyName}
                      helperText={errors.companyName}
                  >
                      {companies.map((company, index) => (
                          <MenuItem key={index} value={company}>
                              {company}
                          </MenuItem>
                      ))}
                  </TextField>

                    <TextField
                        label="Invoice Amount ($)"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        type="number"
                        value={formData.invoiceAmount}
                        onChange={(e) => setFormData({ ...formData, invoiceAmount: e.target.value })}
                        error={!!errors.invoiceAmount}
                        helperText={errors.invoiceAmount}
                    />
                    <TextField
                      label="Date Issued"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      type="date"
                      value={formData.issuedOn}
                      onChange={handleissuedOnChange}  // Use the handler here
                      error={!!errors.issuedOn}  // Display error if there's an error
                      helperText={errors.issuedOn}  // Display error message
                      InputLabelProps={{
                          shrink: true,
                      }}
                    />

                    <TextField
                      label="Deadline"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                      error={!!errors.deadline}
                      helperText={errors.deadline}
                      InputLabelProps={{
                          shrink: true,
                      }}
                    />
                     <TextField
                        select
                        label="Status"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        error={!!errors.status}
                        helperText={errors.status}
                    >
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="processed">Processed</MenuItem>
                        <MenuItem value="declined">Declined</MenuItem>
                        <MenuItem value="past due">Past Due</MenuItem>
                    </TextField>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                    <DialogActions sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Button
                            onClick={handleDialogClose}
                            sx={{ color: (theme) => theme.palette.secondary.main }} 
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            sx={{
                                backgroundColor: theme.palette.secondary.main,
                                color: theme.palette.primary.main,
                                fontWeight: 'bold', 
                                '&:hover': {
                                    backgroundColor: theme.palette.secondary.dark,
                                },
                            }}
                        >
                            {editingInvoice ? 'Update' : 'Add'} Invoice
                        </Button>
                    </DialogActions>
                </form>
            </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default InvoicesDashboard;