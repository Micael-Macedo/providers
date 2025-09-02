'use client'
import { createContext, ReactNode, useContext, useState } from "react";

// Definir interface para o contexto
interface SidebarContextType {
    isOpen: boolean;
    toggleSidebar: () => void;
}

// Criar o contexto com valores padrão
export const SidebarContext = createContext<SidebarContextType>({
    isOpen: true,
    toggleSidebar: () => { }
});

// Interface para as props do Provider
interface SidebarProviderProps {
    children: ReactNode;
}

// Hook personalizado para usar o contexto
export const useSidebar = () => useContext(SidebarContext);

// Provider do contexto
export function SidebarProvider({ children }: SidebarProviderProps) {
    const [isOpen, setIsOpen] = useState(true);

    const toggleSidebar = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <SidebarContext.Provider value={{ isOpen, toggleSidebar }}>
            {children}
        </SidebarContext.Provider>
    );
}