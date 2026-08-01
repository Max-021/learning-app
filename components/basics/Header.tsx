"use client";

import Link from "next/link";
import { useUIStore } from "@/store/useUIStore";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingCart, LayoutGrid, List, Search } from "lucide-react";

export default function Header() {
    const { searchQuery, setSearchQuery, viewMode, toggleViewMode } = useUIStore();
    const getTotalItems = useCartStore((state) => state.getTotalItems);
    const totalItems = getTotalItems();

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link href={"/"} className="text-xl font-bold text-gray-900 tracking-tight">
                    Mi<span className="text-indigo-600">Tienda</span>
                </Link>

                {/* Buscador */}
                <div className="flex-1 max-w-md relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900"
                    />
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleViewMode}
                        title={`Cambiar a vista de ${viewMode === 'grid' ? 'Lista' : 'Cuadrícula'}`}
                        className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                        {viewMode === 'grid' ? <List className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                    </button>
                    <Link
                        href="/carrito"
                        className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium relative"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        <span className="hidden sm:inline">Carrito</span>
                        {totalItems > 0 && (
                            <span className="bg-amber-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}