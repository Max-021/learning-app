"use client";

import { useUIStore } from "@/store/useUIStore";

const CATEGORIES = [
    { id: "all", label: "Todas" },
    { id: "men's clothing", label: "Ropa de Hombre" },
    { id: "women's clothing", label: "Ropa de Mujer" },
    { id: "jewelery", label: "Joyería" },
    { id: "electronics", label: "Electrónica" },
];

export default function Nav() {
    const { selectedCategory, setSelectedCategory } = useUIStore();

    return (
        <nav className="bg-gray-50 border-b border-gray-200 py-3">
            <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
                {CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat.id;

                    return (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${isActive ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}`}
                        >
                            {cat.label}
                        </button>
                    )
                })}
            </div>
        </nav>
    )
}