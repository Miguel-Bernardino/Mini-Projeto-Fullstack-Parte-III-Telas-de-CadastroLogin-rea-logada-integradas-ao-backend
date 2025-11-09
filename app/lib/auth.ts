/**
 * Authentication utility functions for managing JWT tokens
 */

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export interface User {
    user: any;
    status: number;
    token?: string;
}

/**
 * Save authentication token to localStorage
 */
export const saveToken = (token: string): void => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, token);
    }
};

/**
 * Get authentication token from localStorage
 */
export const getToken = (): string | null => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem(TOKEN_KEY);
    }
    return null;
};

/**
 * Remove authentication token from localStorage
 */
export const removeToken = (): void => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    }
};

/**
 * Save user data to localStorage
 */
export const saveUser = (user: User): void => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
};

/**
 * Get user data from localStorage
 */
export const getUser = (): User | null => {
    if (typeof window !== 'undefined') {
        const userData = localStorage.getItem(USER_KEY);
        if (userData) {
            try {
                return JSON.parse(userData);
            } catch {
                return null;
            }
        }
    }
    return null;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
    const token = getToken();
    return token !== null && token !== '';
};

/**
 * Login user - save token and user data
 */
export const login = (token: string, user?: User): void => {
    saveToken(token);
    if (user) {
        saveUser(user);
    }
};

/**
 * Logout user - clear all authentication data
 */
export const logout = (): void => {
    removeToken();
};

/**
 * Get authorization header for API requests
 */
export const getAuthHeader = (): { Authorization: string } | {} => {
    const token = getToken();
    if (token) {
        return { Authorization: `Bearer ${token}` };
    }
    return {};
};
