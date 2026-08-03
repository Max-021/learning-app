'use client';

import { use } from 'react';
import ProductForm from '@/components/products/ProductForm';
import { useProduct } from '@/hooks/useProducts';
import { Loader2 } from 'lucide-react';

interface EditProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default function EditProductPage({ params }: EditProductPageProps) {
    const { id } = use(params);
    const productId = Number(id);

    // Traemos el producto actual de la DB para pasarlo como datos iniciales al form
    const { data: product, isLoading } = useProduct(productId);

    if (isLoading) {
        return (
            <div className="py-20 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-gray-700" />
                <p className="text-sm font-medium text-gray-500">Cargando producto a editar...</p>
            </div>
        );
    }

    return <ProductForm initialData={product} />;
}
