'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CheckCircle2 } from 'lucide-react';

export default function CartPage() {
    const { cart, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore();
    const totalPrice = getTotalPrice();

    // 1. Estado Vacío del Carrito
    if (cart.length === 0) {
        return (
            <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Tu carrito está vacío</h1>
                <p className="text-gray-500 text-sm max-w-sm mx-auto">
                    Parece que aún no has agregado productos a tu carrito. ¡Explora nuestro catálogo y encuentra lo que necesitas!
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver a la tienda</span>
                </Link>
            </div>
        );
    }

    // 2. Estado con Productos en el Carrito
    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <h1 className="text-2xl font-bold text-gray-900">Carrito de Compras</h1>
                <button
                    onClick={clearCart}
                    className="text-xs text-red-600 hover:text-red-700 font-medium flex items-center gap-1 hover:underline cursor-pointer"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar carrito</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Columna Izquierda: Lista de Ítems */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-sm"
                        >
                            {/* Imagen */}
                            <div className="w-20 h-20 bg-gray-50 rounded-lg p-2 flex items-center justify-center flex-shrink-0">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    onError={(e) => {
                                        e.currentTarget.src = `https://placehold.co/200x200/f3f4f6/6b7280?text=Producto`;
                                    }}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>

                            {/* Título y Precio Unitario */}
                            <div className="flex-1 text-center sm:text-left">
                                <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">
                                    {item.title}
                                </h3>
                                <span className="text-xs text-gray-400 block mt-0.5">
                                    ${item.price.toFixed(2)} c/u
                                </span>
                            </div>

                            {/* Selector de Cantidad (+ / -) */}
                            <div className="flex items-center gap-2 border border-gray-200 rounded-lg p-1">
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                                    title="Disminuir cantidad"
                                >
                                    <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-xs font-bold text-gray-800 min-w-[20px] text-center">
                                    {item.quantity}
                                </span>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                                    title="Aumentar cantidad"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Subtotal del Producto */}
                            <div className="text-right min-w-[80px]">
                                <span className="text-sm font-bold text-gray-900 block">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>

                            {/* Botón Eliminar */}
                            <button
                                onClick={() => removeItem(item.id)}
                                className="p-2 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                                title="Eliminar producto"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Columna Derecha: Resumen de Compra */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 h-fit shadow-sm space-y-4">
                    <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                        Resumen de Compra
                    </h2>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Envío</span>
                            <span className="text-emerald-600 font-medium">Gratis</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline">
                        <span className="text-base font-bold text-gray-900">Total</span>
                        <span className="text-2xl font-extrabold text-indigo-600">
                            ${totalPrice.toFixed(2)}
                        </span>
                    </div>

                    <button
                        onClick={() => alert('¡Gracias por tu compra de prueba!')}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Finalizar Compra</span>
                    </button>
                </div>

            </div>
        </div>
    );
}
