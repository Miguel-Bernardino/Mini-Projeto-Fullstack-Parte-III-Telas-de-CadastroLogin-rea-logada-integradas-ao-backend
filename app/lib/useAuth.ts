import { useState, useEffect } from 'react';
import { getToken, getUser, isAuthenticated, logout as logoutUser, type User } from './auth';

/**
 * Custom hook for authentication state management
 */
export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [authenticated, setAuthenticated] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        // Check authentication status on mount
        const checkAuth = () => {
            const currentToken = getToken();
            const currentUser = getUser();
            const isAuth = isAuthenticated();

            setToken(currentToken);
            setUser(currentUser);
            setAuthenticated(isAuth);
            setLoading(false);
        };

        checkAuth();

        // Listen to storage changes (for multi-tab support)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'auth_token' || e.key === 'user_data') {
                checkAuth();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const logout = () => {
        logoutUser();
        setToken(null);
        setUser(null);
        setAuthenticated(false);
    };

    return {
        user,
        token,
        authenticated,
        loading,
        logout
    };
};
