import productsData from '@/data/productos.json';
import { Product } from '@/types';
import ProductOverview from '@/components/products/ProductOverwiew';
import { notFound } from 'next/navigation';

const products = productsData as Product[];

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;

    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        notFound();
    }

    return <ProductOverview product={product} />
}