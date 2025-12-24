'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'user' | 'rider';
export type User = {
    id: string;
    name: string;
    role: UserRole;
    phone: string;
    email?: string;
};

interface AuthContextType {
    user: User | null;
    login: (role: UserRole) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('nileeats_user');
        if (stored) setUser(JSON.parse(stored));
        setLoading(false);
    }, []);

    const login = (role: UserRole) => {
        const newUser: User = {
            id: Date.now().toString(),
            name: role === 'user' ? 'Student Alex' : 'Rider Mike',
            role,
            phone: '08012345678',
            email: role === 'user' ? 'alex@nileuniversity.edu.ng' : 'mike@rider.com'
        };
        setUser(newUser);
        localStorage.setItem('nileeats_user', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('nileeats_user');
    };

    if (loading) return null; // Or a spinner

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
