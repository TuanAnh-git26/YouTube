import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ToastItem } from '../types';

interface ToastContextType {
    toast: (msg: string, type?: ToastItem['type']) => void;
}

const ToastContext = createContext<ToastContextType>({ toast: () => {} });

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const toast = useCallback((msg: string, type: ToastItem['type'] = 'info') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, msg, type }]);
        setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
    }, []);

    const icons = { success: '✓', error: '✕', info: 'ℹ' };

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="toast-wrap">
                {toasts.map((t) => (
                    <div key={t.id} className={`toast ${t.type}`}>
                        <span>{icons[t.type]}</span>
                        {t.msg}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};