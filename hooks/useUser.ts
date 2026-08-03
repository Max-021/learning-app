import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface UpdateUserPayload {
    username?: string;
    email?: string;
    password?: string;
}

export const useUser = () => {
    const queryClient = useQueryClient();

    // 1. Obtener la info del usuario actual
    const userQuery = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const { data } = await api.get('/users/me');
                return data;
            } catch {
                return null;
            }
        },
        retry: false,
        staleTime: 1000 * 60 * 15,
    });

    // 2. Mutación para actualizar perfil (PATCH /users/me)
    const updateProfileMutation = useMutation({
        mutationFn: async (payload: UpdateUserPayload) => {
            const { data } = await api.patch('/users/me', payload);
            return data;
        },
        onSuccess: () => {
            // Invalida la query 'user' para refrescar el perfil y el Header
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    // 3. Mutación para eliminar cuenta (DELETE /users/me)
    const deleteAccountMutation = useMutation({
        mutationFn: async () => {
            const { data } = await api.delete('/users/me');
            return data;
        },
        onSuccess: () => {
            // Al eliminar cuenta, limpiamos la sesión de TanStack Query
            queryClient.clear();
        },
    });

    return {
        user: userQuery.data,
        isLoadingUser: userQuery.isLoading,
        userError: userQuery.error,

        updateProfile: updateProfileMutation.mutateAsync,
        isUpdatingProfile: updateProfileMutation.isPending,

        deleteAccount: deleteAccountMutation.mutateAsync,
        isDeletingAccount: deleteAccountMutation.isPending,
    };
};
