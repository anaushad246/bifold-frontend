import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuthStatus = async () => {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const { data } = await api.get('/users/me'); // Assuming a /me route exists or use a check
            setUser(data.data);
        } catch (error) {
            console.error("Auth check failed", error);
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const { data } = await api.post('/users/login', { email, password });
        const { accessToken, refreshToken, user } = data.data;

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        setUser(user);
        return data; // Return full response for feedback if needed
    };

    const register = async (userData) => {
        const { data } = await api.post('/users/register', userData);
        return data;
    };

    const logout = async () => {
        try {
            await api.post('/users/logout');
        } catch (error) {
            console.error("Logout error", error);
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            setUser(null);
        }
    };

    useEffect(() => {
        // Run once on mount to restore session if cookie exists
        // Note: 'me' route needs to be implemented in backend or use local storage token if not using httpOnly cookies exclusively
        // current backend setup uses httpOnly cookies, so /me route is best.
        // Assuming /me endpoint was created or similar mechanism.
        // If not, we might need to rely on login response for now.
        // Let's assume we call a profile endpoint.

        // Actually, in the backend I created `getCurrentUser` at `/users/me`.
        checkAuthStatus();
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
