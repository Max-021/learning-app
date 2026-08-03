import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Product } from "@/types";

export const useProducts = (category?: string, search?: string) => {
    return useQuery<Product[]>({
        queryKey: ['products', { category, search }],
        queryFn: async () => {
            const { data } = await api.get<Product[]>('/products', {
                params: { category, search },
            });
            return data;
        },
    });
};

export const useProduct = (id: number) => {
    return useQuery<Product>({
        queryKey: ['product', id],
        queryFn: async () => {
            const { data } = await api.get<Product>(`/products/${id}`);
            return data;
        },
        enabled: !!id && !isNaN(id),
    });
};