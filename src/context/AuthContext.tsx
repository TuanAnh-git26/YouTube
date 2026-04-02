import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Session } from '../types';
import { getSession, saveSession, clearSession } from '../utils/storage';

interface AuthContextType {
    user: Session | null;
    login: (session: Session) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: () => {},
    logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<Session | null>(() => getSession());

    const login = (session: Session) => {
        saveSession(session);
        setUser(session);
    };

    const logout = () => {
        clearSession();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};