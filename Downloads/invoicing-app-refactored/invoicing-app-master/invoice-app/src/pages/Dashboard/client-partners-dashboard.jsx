import React, { useState, useEffect } from 'react';
import ResponsiveAppBar from '../../components/Dashboard-Components/ResponsiveAppBar';
import Sidebar from '../../components/Dashboard-Components/Sidebar';
import axios from 'axios';
import moment from 'moment';
import { useTheme } from '@mui/material/styles';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    TableSortLabel,
    TablePagination,
    TextField,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    InputAdornment,
    Typography
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';

const descendingComparator = (a, b, orderBy, order) => {
    if (orderBy === 'createdAt') {
        // For dates, use moment.js to compare
        return order === 'desc'
            ? moment(a[orderBy]).isBefore(moment(b[orderBy])) ? 1 : -1
            : moment(a[orderBy]).isBefore(moment(b[orderBy])) ? -1 : 1;
    } else if (typeof a[orderBy] === 'string') {
        // For strings, use localeCompare for better internationalization support
        return order === 'desc'
            ? b[orderBy].localeCompare(a[orderBy])
            : a[orderBy].localeCompare(b[orderBy]);
    } else {
        // For numbers or other comparable values
        return order === 'desc'
            ? b[orderBy] - a[orderBy]
            : a[orderBy] - b[orderBy];
    }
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


const ClientPartnersDashboard = () => {
    const theme = useTheme();
    const [isWide, setIsWide] = useState(true);
    const [partners, setPartners] = useState([]); 
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('fullname');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [search, setSearch] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editingPartner, setEditingPartner] = useState(null);
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [partnerToDelete, setPartnerToDelete] = useState(null);
    const [userEmail, setUserEmail] = useState(null);
    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        companyName: '',
        phoneNb: ''
    });
    const [errors, setErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    
    useEffect(() => {
        const userEmail1 = localStorage.getItem('userEmail');
        console.log(userEmail1); 
        setUserEmail(userEmail1);
    }, []);  // This runs after the component mounts

    useEffect(() => {
        if (!userEmail) return;  // Ensure the second effect runs only after userEmail is set
    
        // Now that userEmail is set, fetch partners
        axios.get('http://localhost:3000/api/partners', { params: { clientEmail: userEmail } })
            .then(response => {
                if (Array.isArray(response.data)) {
                    setPartners(response.data);
                } else {
                    console.error('Error: Expected an array of partners');
                }
            })
            .catch(error => console.error('Error fetching partners:', error));
    }, [userEmail]);


    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc'); // Toggle order
        setOrderBy(property);            // Update orderBy to the clicked column
    };
    
    

    const handleSearchChange = (event) => {
        setSearch(event.target.value);
    };

    const handleAddPartner = () => {
        setEditingPartner(null);
        setFormData({ fullname: '', email: '', companyName: '', phoneNb: '' });
        setErrors({});
        setOpenDialog(true);
    };

    const handleEditPartner = (partner) => {
        setEditingPartner(partner);
        setFormData({ ...partner });
        setErrors({});
        setOpenDialog(true);
    };

    const handleDeletePartner = (partner) => {
        setPartnerToDelete(partner); 
        setOpenConfirmDialog(true);  // Open the confirmation dialog
    };

    const validateForm = () => {
        const validationErrors = {};

        // Full Name validation
        if (!formData.fullname) {
            validationErrors.fullname = 'Full name is required';
        }

        // Email validation
        if (!formData.email) {
            validationErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            validationErrors.email = 'Email is invalid';
        }

        // Company Name validation
        if (!formData.companyName) {
            validationErrors.companyName = 'Company name is required';
        }

        // Phone Number validation (at least 7 characters)
        if (!formData.phoneNb) {
            validationErrors.phoneNb = 'Phone number is required';
        } else if (formData.phoneNb.length < 7) {
            validationErrors.phoneNb = 'Phone number must be at least 7 characters';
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

        // If no errors, proceed with the API call
        if (editingPartner) {
            axios.put(`http://localhost:3000/api/partners/${editingPartner._id}`, formDataWithEmail)
                .then(response => {
                    setPartners(partners.map(partner => partner._id === editingPartner._id ? response.data : partner)); //either returns the edited partner or the partner as is if no changes have been made
                    setOpenDialog(false);
                })
                .catch(error => {
                    setErrorMessage("Error updating partner");
                    console.error('Error updating partner:', error);
                });
        } else {
            axios.post('http://localhost:3000/api/partners', formDataWithEmail)
                .then(response => {
                    setPartners([...partners, response.data]);
                    setOpenDialog(false);
                })
                .catch(error => {
                    setErrorMessage("Error adding partner");
                    console.error('Error adding partner:', error);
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
                <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
                    <Button
                        onClick={handleAddPartner}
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
                        Add Client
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
                                active={orderBy === 'fullname'}
                                direction={orderBy === 'fullname' ? order : 'asc'}
                                onClick={(event) => handleRequestSort(event, 'fullname')}
                            >
                                Full Name
                            </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={orderBy === 'email'}
                                direction={orderBy === 'email' ? order : 'asc'}
                                onClick={(event) => handleRequestSort(event, 'email')}
                            >
                                Email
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
                                active={orderBy === 'phoneNb'}
                                direction={orderBy === 'phoneNb' ? order : 'asc'}
                                onClick={(event) => handleRequestSort(event, 'phoneNb')}
                            >
                                Phone Number
                            </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={orderBy === 'createdAt'}
                                direction={orderBy === 'createdAt' ? order : 'asc'}
                                onClick={(event) => handleRequestSort(event, 'createdAt')}
                            >
                                Date Added
                            </TableSortLabel>
                            </TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                        </TableHead>
                        <TableBody>
                            {stableSort(
                                (partners || []).filter(partner =>
                                    (partner.fullname && partner.fullname.toLowerCase().includes(search.toLowerCase())) ||
                                    (partner.email && partner.email.toLowerCase().includes(search.toLowerCase())) ||
                                    (partner.companyName && partner.companyName.toLowerCase().includes(search.toLowerCase())) ||
                                    (partner.phoneNb && partner.phoneNb.toLowerCase().includes(search.toLowerCase())) ||
                                    (partner.createdAt && moment(partner.createdAt).format('DD/MM/YYYY').includes(search))
                                ),
                                (a, b) => descendingComparator(a, b, orderBy, order)
                            )
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((partner) => (
                                    <TableRow key={partner._id}>
                                        <TableCell>{partner.fullname}</TableCell>
                                        <TableCell>{partner.email}</TableCell>
                                        <TableCell>{partner.companyName}</TableCell>
                                        <TableCell>{partner.phoneNb}</TableCell>
                                        <TableCell>{moment(partner.createdAt).format('DD/MM/YYYY')}</TableCell>
                                        <TableCell>
                                            <IconButton onClick={() => handleEditPartner(partner)} sx={{color:theme.palette.secondary.main}}>
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton onClick={() => handleDeletePartner(partner)} sx={{color:theme.palette.secondary.main}}>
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
                    count={partners.length}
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
                        <Typography>Are you sure you want to delete this partner?</Typography>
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
                                if (partnerToDelete) {
                                    axios
                                        .delete(`http://localhost:3000/api/partners/${partnerToDelete._id}`)
                                        .then(() => {
                                            // Filter out the deleted partner
                                            setPartners(partners.filter((partner) => partner._id !== partnerToDelete._id));
                                            setOpenConfirmDialog(false); // Close the confirmation dialog
                                        })
                                        .catch((error) => console.error("Error deleting partner:", error));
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


                {/* Dialog for Adding/Editing Partner */}
                <Dialog open={openDialog} onClose={handleDialogClose}>
                    <DialogTitle>{editingPartner ? 'Edit Client' : 'Add Client'}</DialogTitle>
                    <DialogContent>
                        <form onSubmit={handleFormSubmit}>
                            <TextField
                                label="Full Name"
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                value={formData.fullname}
                                onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                                error={!!errors.fullname}
                                helperText={errors.fullname}
                            />
                            <TextField
                                label="Email"
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                error={!!errors.email}
                                helperText={errors.email}
                            />
                            <TextField
                                label="Company Name"
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                value={formData.companyName}
                                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                error={!!errors.companyName}
                                helperText={errors.companyName}
                            />
                            <TextField
                                label="Phone Number"
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                value={formData.phoneNb}
                                onChange={(e) => setFormData({ ...formData, phoneNb: e.target.value })}
                                error={!!errors.phoneNb}
                                helperText={errors.phoneNb}
                            />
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
                                    {editingPartner ? 'Update' : 'Add'} Client
                                </Button>
                            </DialogActions>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};

export default ClientPartnersDashboard;
