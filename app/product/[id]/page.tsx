import ProductOverview from '@/components/products/ProductOverwiew';
import { useProduct } from '@/hooks/useProducts';
import { notFound } from 'next/navigation';

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const productId = Number(id);

    const { data: product, isLoading, isError, error } = useProduct(productId);

    return <ProductOverview product={product} isLoading={isLoading} isError={isError} errorMessage={error?.message} />
}