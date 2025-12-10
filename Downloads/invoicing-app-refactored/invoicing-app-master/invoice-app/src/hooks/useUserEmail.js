import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STORAGE_KEYS } from '../constants/config';

/**
 * Custom hook to manage user email from localStorage
 * @returns {string} User email or empty string
 */
export const useUserEmail = () => {
    const [userEmail, setUserEmail] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const email = localStorage.getItem(STORAGE_KEYS.USER_EMAIL);
        if (email) {
            setUserEmail(email);
        } else {
            navigate('/login');
        }
    }, [navigate]);

    return userEmail;
};

export default useUserEmail;
