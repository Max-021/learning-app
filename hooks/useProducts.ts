import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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

// Mutación para Crear Producto (POST /products)
export const useCreateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newProduct: Omit<Product, 'id'>) => {
            const { data } = await api.post('/products', newProduct);
            return data;
        },
        onSuccess: () => {
            // Invalida el catálogo de productos para que se re-renderice con el nuevo ítem
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

// Mutación para Editar Producto (PATCH /products/:id)
export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }: { id: number; data: Partial<Product> }) => {
            const { data: response } = await api.patch(`/products/${id}`, data);
            return response;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
        },
    });
};

// Mutación para Eliminar Producto (DELETE /products/:id)
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            const { data } = await api.delete(`/products/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};
