import { useEffect } from 'react';
import { useAuth } from '~/lib/useAuth';
import Loader from '~/components/Loader/Loader';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * Component to protect routes that require authentication
 * Redirects to login if user is not authenticated
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { authenticated, loading } = useAuth();

    useEffect(() => {
        if (!loading && !authenticated) {
            // Redirect to login if not authenticated
            if (typeof window !== "undefined") {
                window.location.href = '/login';
            }
        }
    }, [authenticated, loading]);

    if (loading) {
        return <Loader />;
    }

    if (!authenticated) {
        return null;
    }

    return <>{children}</>;
};
