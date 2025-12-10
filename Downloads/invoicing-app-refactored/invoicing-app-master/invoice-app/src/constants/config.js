// API Configuration
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
    ENDPOINTS: {
        PARTNER_COUNT: '/api/partner-count',
        MONTHLY_REVENUE: '/api/monthly-revenue',
        PENDING_INVOICES: '/api/pending-invoices',
        INVOICES: '/api/invoices',
        PARTNERS: '/api/partners',
        SIGNUP: '/signup',
        LOGIN: '/login',
    },
    TIMEOUT: 10000,
};

// Storage Keys
export const STORAGE_KEYS = {
    USER_EMAIL: 'userEmail',
    USER_TOKEN: 'userToken',
    THEME_PREFERENCE: 'themePreference',
};

// Invoice Configuration
export const INVOICE_CONFIG = {
    RECENT_INVOICES_LIMIT: 7,
    ITEMS_PER_PAGE: 10,
    DEFAULT_STATUS: 'draft',
    STATUSES: {
        DRAFT: 'draft',
        PENDING: 'pending',
        PROCESSED: 'processed',
        DECLINED: 'declined',
        PAST_DUE: 'past due',
    },
};

// UI Configuration
export const UI_CONFIG = {
    SNACKBAR_DURATION: 2000,
    SIDEBAR_WIDTH: 29,
    SIDEBAR_WIDTH_COLLAPSED: 6,
};

// Validation Rules
export const VALIDATION = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PASSWORD_MIN_LENGTH: 8,
    INVOICE_AMOUNT_MAX: 999999,
};

// Chart Configuration
export const CHART_CONFIG = {
    MONTHS: [7, 8, 9, 10, 11, 12],
    SAMPLE_DATA: [10000, 22000, 18500, 11000, 8000],
    DEFAULT_EXPENSES: 1500,
};
