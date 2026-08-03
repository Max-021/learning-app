'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { ShoppingBag, ArrowLeft, ShieldCheck, Truck, Loader2 } from 'lucide-react';

interface ProductOverviewProps {
    product?: Product;
    isLoading?: boolean;
    isError?: boolean;
    errorMessage?: string;
}

export default function ProductOverview({ product, isLoading, isError, errorMessage }: ProductOverviewProps) {
    const addItem = useCartStore((state) => state.addItem);

    // 1. Estado de Carga (Spinner)
    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto space-y-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al catálogo
                </Link>
                <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-gray-200">
                    <Loader2 className="w-8 h-8 animate-spin text-gray-700" />
                    <p className="text-sm font-medium text-gray-500">Cargando detalle del producto...</p>
                </div>
            </div>
        );
    }

    // 2. Estado de Error o Producto no encontrado
    if (isError || !product) {
        return (
            <div className="max-w-5xl mx-auto space-y-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al catálogo
                </Link>
                <div className="py-16 text-center bg-red-50 text-red-600 rounded-2xl border border-red-200 p-6">
                    <p className="font-semibold text-lg">No se pudo cargar el producto.</p>
                    <p className="text-sm mt-1">{errorMessage || 'El producto no existe o fue eliminado.'}</p>
                </div>
            </div>
        );
    }

    // URL de la imagen (o placeholder dinámico)
    const imageUrl = product.image || `https://placehold.co/600x600/f3f4f6/6b7280?text=${encodeURIComponent(product.name)}`;

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Botón Volver */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Volver al catálogo
            </Link>

            {/* Tarjeta Principal de Detalle */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">

                {/* Columna Izquierda: Imagen */}
                <div className="relative bg-gray-50 rounded-xl p-8 flex items-center justify-center min-h-[320px] md:min-h-[400px]">
                    <img
                        src={imageUrl}
                        alt={product.name}
                        className="max-h-[350px] max-w-full object-contain"
                    />
                    <span className="absolute top-4 left-4 bg-gray-900 text-white text-xs uppercase font-semibold px-2.5 py-1 rounded-md">
                        {product.category}
                    </span>
                </div>

                {/* Columna Derecha: Detalles del Producto */}
                <div className="flex flex-col justify-between space-y-6">
                    <div className="space-y-4">

                        {/* Título */}
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                            {product.name}
                        </h1>

                        {/* Precio y Stock */}
                        <div className="flex items-baseline gap-2 pt-2 border-t border-gray-100">
                            <span className="text-3xl font-extrabold text-gray-900">
                                ${product.price.toFixed(2)}
                            </span>
                            <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                                Stock: {product.stock} disponibles
                            </span>
                        </div>

                        {/* Descripción */}
                        <div className="pt-2">
                            <h3 className="text-xs uppercase font-bold text-gray-400 tracking-wider">
                                Descripción
                            </h3>
                            <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Beneficios estáticos */}
                        <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs text-gray-500">
                            <div className="flex items-center gap-2">
                                <Truck className="w-4 h-4 text-indigo-600" />
                                <span>Envío a todo el país</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                                <span>Garantía de 30 días</span>
                            </div>
                        </div>
                    </div>

                    {/* Botón Agregar al Carrito */}
                    <button
                        onClick={() => addItem(product)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-medium py-3.5 px-6 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        <span>Agregar al carrito</span>
                    </button>
                </div>

            </div>
        </div>
    );
}
