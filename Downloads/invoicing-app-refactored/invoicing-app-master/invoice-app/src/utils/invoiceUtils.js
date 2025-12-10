/**
 * Sorts invoices by date issued in descending order and limits results
 * @param {Array} invoices - Array of invoice objects
 * @param {number} limit - Maximum number of invoices to return
 * @returns {Array} Sorted and limited invoices
 */
export const getRecentInvoices = (invoices = [], limit = 7) => {
    if (!Array.isArray(invoices)) return [];
    return invoices
        .sort((a, b) => new Date(b.dateIssued || b.issuedOn) - new Date(a.dateIssued || a.issuedOn))
        .slice(0, limit);
};

/**
 * Groups invoices by status
 * @param {Array} invoices - Array of invoice objects
 * @returns {Object} Invoices grouped by status
 */
export const groupInvoicesByStatus = (invoices = []) => {
    if (!Array.isArray(invoices)) return {};
    return invoices.reduce((acc, invoice) => {
        const status = invoice.status || 'unknown';
        if (!acc[status]) acc[status] = [];
        acc[status].push(invoice);
        return acc;
    }, {});
};

/**
 * Calculates total amount from invoices
 * @param {Array} invoices - Array of invoice objects
 * @returns {number} Total amount
 */
export const calculateTotalAmount = (invoices = []) => {
    if (!Array.isArray(invoices)) return 0;
    return invoices.reduce((sum, invoice) => sum + (invoice.invoiceAmount || 0), 0);
};

/**
 * Gets status color for invoice
 * @param {string} status - Invoice status
 * @returns {string} Color value
 */
export const getStatusColor = (status) => {
    const statusColors = {
        pending: 'lightgreen',
        processed: '#4CAF50',
        declined: '#F44336',
        'past due': 'lightgrey',
    };
    return statusColors[status] || 'black';
};

/**
 * Formats invoice data for display
 * @param {Object} invoice - Invoice object
 * @returns {Object} Formatted invoice
 */
export const formatInvoiceForDisplay = (invoice) => {
    return {
        ...invoice,
        displayAmount: `$${invoice.invoiceAmount || 0}`,
        displayStatus: (invoice.status || '').toUpperCase(),
    };
};
