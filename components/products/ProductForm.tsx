'use client';

import { useState, useEffect, SubmitEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { useCreateProduct, useUpdateProduct } from '@/hooks/useProducts';
import { Package, Save, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface ProductFormProps {
    initialData?: Product;
}

const CATEGORIES = [
    { value: "men's clothing", label: "Ropa de Hombre" },
    { value: "women's clothing", label: "Ropa de Mujer" },
    { value: "jewelery", label: "Joyería" },
    { value: "electronics", label: "Electrónica" },
];

export default function ProductForm({ initialData }: ProductFormProps) {
    const router = useRouter();
    const isEditMode = !!initialData;

    const { mutateAsync: createProduct, isPending: isCreating } = useCreateProduct();
    const { mutateAsync: updateProduct, isPending: isUpdating } = useUpdateProduct();

    const isSubmitting = isCreating || isUpdating;

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState("men's clothing");
    const [price, setPrice] = useState<number | string>('');
    const [stock, setStock] = useState<number | string>('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setDescription(initialData.description || '');
            setCategory(initialData.category || "men's clothing");
            setPrice(initialData.price || '');
            setStock(initialData.stock || 0);
        }
    }, [initialData]);

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setErrorMessage('');

        const numericPrice = Number(price);
        const numericStock = Number(stock);

        if (isNaN(numericPrice) || numericPrice <= 0) {
            setErrorMessage('Por favor ingresa un precio válido.');
            return;
        }

        try {
            if (isEditMode && initialData) {
                await updateProduct({
                    id: initialData.id,
                    data: {
                        name,
                        description,
                        category,
                        price: numericPrice,
                        stock: numericStock,
                    },
                });
            } else {
                await createProduct({
                    name,
                    description,
                    category,
                    price: numericPrice,
                    stock: numericStock,
                });
            }

            router.push('/');
        } catch (err) {
            console.error('Error al guardar el producto:', err);
            setErrorMessage('Ocurrió un error al guardar el producto. Intenta nuevamente.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto my-8 space-y-6">
            {/* Enlace Volver */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Volver al catálogo
            </Link>

            {/* Tarjeta del Formulario */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                        <Package className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {isEditMode ? 'Editar Producto' : 'Crear Nuevo Producto'}
                        </h1>
                        <p className="text-sm text-gray-500">
                            {isEditMode ? 'Modifica los datos de tu producto en la tienda' : 'Ingresa los detalles para publicar un producto'}
                        </p>
                    </div>
                </div>

                {errorMessage && (
                    <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg border border-red-200">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Nombre del Producto */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                            Nombre del Producto
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="ej. Auriculares Bluetooth Inalámbricos"
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
                        />
                    </div>

                    {/* Categoría */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                            Categoría
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900 bg-white"
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Precio y Stock en Grid de 2 columnas */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                Precio ($ USD)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="99.99"
                                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                                Stock Disponible
                            </label>
                            <input
                                type="number"
                                required
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                placeholder="10"
                                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
                            />
                        </div>
                    </div>

                    {/* Descripción */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                            Descripción
                        </label>
                        <textarea
                            rows={4}
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Escribe una breve descripción del producto..."
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
                        />
                    </div>

                    {/* Botón Submit */}
                    <div className="pt-4 border-t border-gray-100 flex justify-end">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-medium text-sm rounded-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Guardando...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    <span>{isEditMode ? 'Guardar Cambios' : 'Crear Producto'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
