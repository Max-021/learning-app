'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { useUser } from '@/hooks/useUser';
import { ShoppingBag, Eye, Pencil } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);
    const { user } = useUser();

    // Si product.image existe la usa, de lo contrario genera el placeholder con el nombre
    const imageUrl = product.image || `https://placehold.co/400x400/f3f4f6/6b7280?text=${encodeURIComponent(product.name)}`;

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group">

            {/* 1. Imagen del Producto */}
            <div className="relative w-full h-48 bg-gray-50 p-4 flex items-center justify-center overflow-hidden">
                <img
                    src={imageUrl}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />

                {/* Badge Categoría */}
                <span className="absolute top-2 left-2 bg-gray-900/80 backdrop-blur-sm text-white text-[10px] uppercase font-semibold px-2 py-0.5 rounded">
                    {product.category}
                </span>

                {/* Botón Editar Flotante (Solo visible si hay sesión) */}
                {user && (
                    <Link
                        href={`/product/edit/${product.id}`}
                        title="Editar producto"
                        className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm text-gray-700 hover:text-indigo-600 hover:bg-white rounded-lg shadow-sm border border-gray-200 transition-all opacity-0 group-hover:opacity-100 sm:opacity-100 cursor-pointer"
                    >
                        <Pencil className="w-4 h-4" />
                    </Link>
                )}
            </div>

            {/* 2. Información del Producto */}
            <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                    {/* Título / Nombre */}
                    <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 title-clamp" title={product.name}>
                        {product.name}
                    </h3>

                    {/* Descripción corta */}
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {product.description}
                    </p>

                    {/* Stock disponible */}
                    <p className="text-[11px] text-emerald-600 font-medium mt-2">
                        Stock: {product.stock} unidades
                    </p>
                </div>

                {/* Precio y Acciones */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div>
                        <span className="text-xs text-gray-400 block">Precio</span>
                        <span className="text-lg font-bold text-gray-900">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        {/* Botón Ver Detalle */}
                        <Link
                            href={`/product/${product.id}`}
                            className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Ver detalle del producto"
                        >
                            <Eye className="w-4 h-4" />
                        </Link>

                        {/* Botón Agregar al Carrito */}
                        <button
                            onClick={() => addItem(product)}
                            className="cursor-pointer flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            <span>Agregar</span>
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}
