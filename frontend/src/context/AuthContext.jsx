import { createContext, useContext, useState } from "react";
import { AuthService, LogoutService } from "../services/AuthService.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        return saved && token ? JSON.parse(saved) : null;
    });

    const [token, setToken] = useState(() => localStorage.getItem('token') || null);

    const login = async (email, password) => {
        const response = await AuthService(email, password);
        localStorage.setItem('user', JSON.stringify(response.data));
        if (response.token) {
            localStorage.setItem('token', response.token);
            setToken(response.token);
        }
        setUser(response.data);
        return response.data;
    };

    const logout = async () => {
        const currentToken = localStorage.getItem('token') || token;
        try {
            if (currentToken) {
                await LogoutService(currentToken);
            }
        } catch (err) {
            console.error('Error invalidating session:', err);
        } finally {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        }
    };

    const updateSessionUser = (updatedUser) => {
        const merged = { ...(user || {}), ...updatedUser };
        localStorage.setItem('user', JSON.stringify(merged));
        setUser(merged);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, updateSessionUser }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
