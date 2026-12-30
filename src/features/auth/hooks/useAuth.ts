import { useContext } from 'react';
import { AuthContext, type AuthContextType } from '../providers/AuthProvider';

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

export function useAuthInit() {
    const { isLoading, isAuthenticated } = useAuth();
    return { isLoading, isAuthenticated };
}
