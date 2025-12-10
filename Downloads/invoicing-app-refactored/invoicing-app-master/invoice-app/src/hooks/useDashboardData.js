import { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/apiClient';
import { useUserEmail } from './useUserEmail';
import { getRecentInvoices } from '../utils/invoiceUtils';
import { INVOICE_CONFIG } from '../constants/config';

/**
 * Custom hook to fetch all dashboard data
 * @returns {Object} Dashboard data with loading and error states
 */
export const useDashboardData = () => {
    const userEmail = useUserEmail();
    const [dashboardData, setDashboardData] = useState({
        clientCount: 0,
        monthlyRevenue: 0,
        pendingInvoices: 0,
        invoices: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userEmail) return;

        const fetchAllData = async () => {
            setLoading(true);
            setError(null);

            try {
                // Fetch all data in parallel
                const [partnerResult, revenueResult, pendingResult, invoicesResult] = 
                    await Promise.all([
                        dashboardAPI.getPartnerCount(userEmail),
                        dashboardAPI.getMonthlyRevenue(userEmail),
                        dashboardAPI.getPendingInvoices(userEmail),
                        dashboardAPI.getInvoices(userEmail),
                    ]);

                // Check for any failures
                const results = [partnerResult, revenueResult, pendingResult, invoicesResult];
                const hasError = results.some(r => !r.success);

                if (hasError) {
                    setError('Failed to load some dashboard data');
                }

                // Get recent invoices
                const recentInvoices = getRecentInvoices(
                    invoicesResult.data || [],
                    INVOICE_CONFIG.RECENT_INVOICES_LIMIT
                );

                setDashboardData({
                    clientCount: partnerResult.data || 0,
                    monthlyRevenue: revenueResult.data || 0,
                    pendingInvoices: pendingResult.data || 0,
                    invoices: recentInvoices,
                });
            } catch (err) {
                setError(err.message || 'Failed to fetch dashboard data');
                console.error('Dashboard data fetch error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, [userEmail]);

    return { ...dashboardData, loading, error };
};

export default useDashboardData;
