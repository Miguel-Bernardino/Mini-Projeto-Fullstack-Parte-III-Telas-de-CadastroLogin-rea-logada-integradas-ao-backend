import { getToken, logout } from './auth';
import { showError } from './notifications';

interface ApiRequestOptions extends RequestInit {
    requiresAuth?: boolean;
}

/**
 * Enhanced fetch function that automatically includes authentication token
 */
export const authenticatedFetch = async (
    url: string,
    options: ApiRequestOptions = {}
): Promise<Response> => {
    const { requiresAuth = true, headers, ...restOptions } = options;

    const requestHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    // Merge custom headers
    if (headers) {
        if (headers instanceof Headers) {
            headers.forEach((value, key) => {
                requestHeaders[key] = value;
            });
        } else if (Array.isArray(headers)) {
            headers.forEach(([key, value]) => {
                requestHeaders[key] = value;
            });
        } else {
            Object.entries(headers).forEach(([key, value]) => {
                requestHeaders[key] = value;
            });
        }
    }

    // Add authorization header if authentication is required
    if (requiresAuth) {
        const token = getToken();
        
        if (!token) {
            throw new Error('No authentication token found. Please login.');
        }

        requestHeaders['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, {
            ...restOptions,
            headers: requestHeaders,
        });

        // If unauthorized, logout and redirect to login
        if (response.status === 401) {
            logout();
            showError('Session expired. Please login again.');
            window.location.href = '/login';
            throw new Error('Session expired. Please login again.');
        }

        return response;
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
};

/**
 * Helper function for GET requests
 */
export const get = async (url: string, requiresAuth = true): Promise<any> => {
    const response = await authenticatedFetch(url, {
        method: 'GET',
        requiresAuth,
    });

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return await response.json();
    }
    
    return await response.text();
};

/**
 * Helper function for POST requests
 */
export const post = async (
    url: string,
    data: any,
    requiresAuth = true
): Promise<any> => {
    const response = await authenticatedFetch(url, {
        method: 'POST',
        body: JSON.stringify(data),
        requiresAuth,
    });

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return await response.json();
    }
    
    return await response.text();
};

/**
 * Helper function for PUT requests
 */
export const put = async (
    url: string,
    data: any,
    requiresAuth = true
): Promise<any> => {
    const response = await authenticatedFetch(url, {
        method: 'PUT',
        body: JSON.stringify(data),
        requiresAuth,
    });

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return await response.json();
    }
    
    return await response.text();
};

/**
 * Helper function for DELETE requests
 */
export const del = async (url: string, requiresAuth = true): Promise<any> => {
    const response = await authenticatedFetch(url, {
        method: 'DELETE',
        requiresAuth,
    });

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return await response.json();
    }
    
    return await response.text();
};
