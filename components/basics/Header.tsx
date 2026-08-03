'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, LayoutGrid, List, User, LogOut, UserCheck, PlusCircle } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { useAuth, useUser } from '@/hooks/useAuth';

export default function Header() {
    const { searchQuery, setSearchQuery, viewMode, toggleViewMode } = useUIStore();
    const totalItems = useCartStore((state) => state.getTotalItems());
    const { logout, isLoggingOut } = useAuth();
    const { data: user, isLoading } = useUser();

    // Estado para abrir/cerrar el menú desplegable de usuario
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            setIsMenuOpen(false);
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    };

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

                {/* Acciones del Header */}
                <div className="flex items-center gap-3">

                    {/* 1. Autenticación (Usuario logueado o Botones Login/Signup) */}
                    {isLoading ? (
                        <div className="w-8 h-8 rounded-lg bg-gray-100 animate-pulse" />
                    ) : user ? (
                        <div className="flex items-center gap-2">
                            {/* Botón Nuevo Producto */}
                            <Link
                                href="/product/new"
                                className="flex items-center gap-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium text-xs px-3 py-2 rounded-lg transition-colors"
                            >
                                <PlusCircle className="w-4 h-4" />
                                <span className="hidden sm:inline">Nuevo Producto</span>
                            </Link>

                            {/* Menú desplegable de Usuario */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
                                >
                                    <User className="w-5 h-5 text-indigo-600" />
                                    <span className="text-xs font-semibold hidden md:inline">{user.username}</span>
                                </button>

                                {isMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
                                        <Link
                                            href="/profile"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                                        >
                                            <UserCheck className="w-4 h-4 text-gray-500" />
                                            <span>Mi Perfil</span>
                                        </Link>
                                        <div className="border-t border-gray-100 my-1" />
                                        <button
                                            onClick={handleLogout}
                                            disabled={isLoggingOut}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span>{isLoggingOut ? 'Cerrando...' : 'Cerrar sesión'}</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        /* Botones cuando NO hay sesión */
                        <div className="flex items-center gap-2">
                            <Link href="/login" className="text-xs font-semibold text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-lg transition-colors">
                                Iniciar sesión
                            </Link>
                            <Link href="/signup" className="text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg transition-colors">
                                Registrarse
                            </Link>
                        </div>
                    )}


                    {/* 2. Alternar Vista Grid/Lista */}
                    <button
                        onClick={toggleViewMode}
                        title={`Cambiar a vista de ${viewMode === 'grid' ? 'Lista' : 'Cuadrícula'}`}
                        className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        {viewMode === 'grid' ? <List className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                    </button>

                    {/* 3. Botón Carrito */}
                    <Link
                        href="/cart"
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
