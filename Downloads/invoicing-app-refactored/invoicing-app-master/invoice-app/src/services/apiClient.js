import axios from 'axios';
import { API_CONFIG } from '../constants/config';

const apiClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
});

/**
 * Generic fetch function with email parameter
 * @param {string} endpoint - API endpoint
 * @param {string} email - Client email
 * @param {string} responseDataKey - Key to extract from response
 * @returns {Promise} Result object with success status and data
 */
export const fetchWithEmail = async (endpoint, email, responseDataKey) => {
    try {
        const response = await apiClient.get(endpoint, {
            params: { clientEmail: email },
        });
        const data = responseDataKey ? response.data[responseDataKey] : response.data;
        return {
            success: true,
            data,
        };
    } catch (error) {
        console.error(`Error fetching from ${endpoint}:`, error);
        return {
            success: false,
            data: null,
            error: error.message,
        };
    }
};

/**
 * Dashboard API methods
 */
export const dashboardAPI = {
    getPartnerCount: (email) => fetchWithEmail(API_CONFIG.ENDPOINTS.PARTNER_COUNT, email, 'count'),
    getMonthlyRevenue: (email) => fetchWithEmail(API_CONFIG.ENDPOINTS.MONTHLY_REVENUE, email, 'revenue'),
    getPendingInvoices: (email) => fetchWithEmail(API_CONFIG.ENDPOINTS.PENDING_INVOICES, email, 'pendingInvoices'),
    getInvoices: (email) => fetchWithEmail(API_CONFIG.ENDPOINTS.INVOICES, email, null),
};

/**
 * Partner API methods
 */
export const partnerAPI = {
    getAll: (email) => fetchWithEmail(API_CONFIG.ENDPOINTS.PARTNERS, email, null),
    create: (partnerData) => apiClient.post(API_CONFIG.ENDPOINTS.PARTNERS, partnerData),
    update: (id, partnerData) => apiClient.put(`${API_CONFIG.ENDPOINTS.PARTNERS}/${id}`, partnerData),
    delete: (id) => apiClient.delete(`${API_CONFIG.ENDPOINTS.PARTNERS}/${id}`),
};

/**
 * Invoice API methods
 */
export const invoiceAPI = {
    create: (invoiceData) => apiClient.post(API_CONFIG.ENDPOINTS.INVOICES, invoiceData),
    update: (id, invoiceData) => apiClient.put(`${API_CONFIG.ENDPOINTS.INVOICES}/${id}`, invoiceData),
    delete: (id) => apiClient.delete(`${API_CONFIG.ENDPOINTS.INVOICES}/${id}`),
};

export default apiClient;
