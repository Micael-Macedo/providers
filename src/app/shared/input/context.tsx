'use client'
import { createContext, ReactNode, useContext, useState } from "react";

// Definir interface para o contexto
interface InputContextType {
    input: string;
    changeInput: (inputValue: string) => void;
}

// Criar o contexto com valores padrão
export const InputContext = createContext<InputContextType>({
    input: "",
    changeInput: (inputValue: string) => { }
});

// Interface para as props do Provider
interface InputProviderProps {
    children: ReactNode;
}

// Hook personalizado para usar o contexto
export const useInput = () => useContext(InputContext);

// Provider do contexto
export function InputProvider({ children }: InputProviderProps) {
    const [input, setInputChange] = useState("");

    const changeInput = (value: string) => {
        setInputChange(prev => value);
    };

    return (
        <InputContext.Provider value={{ input, changeInput }}>
            {children}
        </InputContext.Provider>
    );
}