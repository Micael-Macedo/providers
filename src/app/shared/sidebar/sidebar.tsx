'use client'
import { useSidebar } from "./context";

// Componente Sidebar (agora consome o contexto)
export default function Sidebar() {
    const { isOpen, toggleSidebar } = useSidebar();

    return (
        <div className="sidebar">
            <p>Status bar {isOpen ? "Open" : "Closed"}</p>
            <button onClick={toggleSidebar} className="px-4 py-2 bg-blue-500 text-white rounded">
                Alterar sidebar
            </button>
        </div>
    );
}